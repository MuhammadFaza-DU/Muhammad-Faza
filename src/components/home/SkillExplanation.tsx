import {useLayoutEffect,useRef} from "react";
import type {Locale,SkillRecord} from "../../data/types";
import {placePopover} from "../../lib/popover-position";

export default function SkillExplanation({selected,locale,trigger,onClose,closeLabel,pointerMotion}:{
  selected:SkillRecord|null;locale:Locale;trigger:HTMLButtonElement|null;onClose:()=>void;closeLabel:string;pointerMotion:boolean;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const close=useRef(onClose);
  const requestDismiss=useRef<()=>void>(()=>{});
  close.current=onClose;
  useLayoutEffect(()=>{
    const element=dialog.current;
    if(!element || !selected)return;
    const mobile=matchMedia("(max-width: 47.99rem)");
    let disposed=false,animation:Animation|undefined;
    const position=()=>{
      if(mobile.matches) {element.style.removeProperty("left");element.style.removeProperty("top");return;}
      const anchor=trigger?.isConnected?trigger.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
      const header=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fixed-header-height"))||0;
      const viewport=window.visualViewport;
      const point=placePopover(anchor,{width:element.offsetWidth,height:element.offsetHeight},
        {left:viewport?.offsetLeft??0,top:Math.max(header,viewport?.offsetTop??0),
          width:viewport?.width??innerWidth,height:Math.max(1,(viewport?.height??innerHeight)-header)});
      element.style.left=`${point.left}px`;element.style.top=`${point.top}px`;
    };
    // Measure the resting dialog only after cancelling any transform on it.
    const folded=():Keyframe=>{
      if(!trigger?.isConnected)return {opacity:0};
      const badge=trigger.getBoundingClientRect(),panel=element.getBoundingClientRect();
      const dx=badge.left-panel.left+(badge.width-panel.width)/2;
      const dy=badge.top-panel.top+(badge.height-panel.height)/2;
      const scale=Math.min(1,badge.width/panel.width,badge.height/panel.height);
      return {opacity:0,transform:`translate(${dx}px,${dy}px) scale(${scale})`};
    };
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const open=()=>{
      if(disposed||element.hasAttribute("data-closing"))return;
      if(element.open)element.close();
      element.dataset.mode=mobile.matches?"modal":"anchored";
      if(mobile.matches)element.showModal();else element.show();
      position();
      animation?.cancel();
      if(pointerMotion){
        animation=element.animate([reduced.matches?{opacity:0}:folded(),{opacity:1,transform:"none"}],
          {duration:reduced.matches?140:420,easing:"cubic-bezier(.18,.84,.22,1)"});
      }
      element.querySelector<HTMLButtonElement>(".explanation-close")?.focus({preventScroll:true});
    };
    const dismiss=()=>{
      if(element.hasAttribute("data-closing"))return;
      if(!pointerMotion||reduced.matches){close.current();return;}
      const style=getComputedStyle(element);
      const current={opacity:style.opacity,transform:style.transform};
      animation?.cancel();
      element.dataset.closing="true";
      animation=element.animate([current,folded()],{
        duration:250,easing:"cubic-bezier(.4,0,.55,1)",fill:"forwards",
      });
      void animation.finished.then(()=>{if(!disposed)close.current();}).catch(()=>{});
    };
    requestDismiss.current=dismiss;
    const outside=(event:PointerEvent)=>{
      if(!mobile.matches && event.target instanceof Node && !element.contains(event.target) &&
        !(event.target instanceof Element && event.target.closest(".orbit-tool,.skill-item,.all-skill-buttons button")))dismiss();
    };
    const key=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();dismiss();}};
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",key);
    mobile.addEventListener("change",open);
    window.addEventListener("resize",position);
    window.addEventListener("scroll",position,{passive:true});
    window.visualViewport?.addEventListener("resize",position);
    const observer=new ResizeObserver(position);observer.observe(element);
    open();
    return ()=>{
      disposed=true;
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("keydown",key);
      mobile.removeEventListener("change",open);
      window.removeEventListener("resize",position);
      window.removeEventListener("scroll",position);
      window.visualViewport?.removeEventListener("resize",position);
      animation?.cancel();observer.disconnect();element.close();
      delete element.dataset.closing;
    };
  },[selected,trigger,pointerMotion]);
  return <dialog ref={dialog} id="skill-explanation" className="skill-explanation" aria-labelledby="skill-explanation-title"
    onKeyDown={event=>{
      if(event.key==="Tab"&&event.currentTarget.dataset.mode==="modal"){
        // This informational dialog has exactly one interactive control.
        event.preventDefault();
        event.currentTarget.querySelector<HTMLButtonElement>(".explanation-close")?.focus();
      }
    }}
    onCancel={event=>{event.preventDefault();requestDismiss.current();}} onClick={event=>{
      if(event.target===event.currentTarget){
        const box=event.currentTarget.getBoundingClientRect();
        if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)requestDismiss.current();
      }
    }}>
    <button type="button" className="explanation-close" aria-label={closeLabel} onClick={()=>requestDismiss.current()}>×</button>
    {selected&&<><h3 id="skill-explanation-title">{selected.name}</h3><p>{selected.description[locale]}</p></>}
  </dialog>;
}
