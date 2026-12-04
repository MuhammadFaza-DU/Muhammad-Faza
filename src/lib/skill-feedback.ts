const feedback=new WeakMap<HTMLElement,Animation>();

export function skillFeedback(button:HTMLButtonElement,pointer:boolean):void {
  const badge=button.querySelector<HTMLElement>(".orbit-tool__face");
  const face=badge??button;
  feedback.get(face)?.cancel();
  if(!pointer)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease=getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim();
  const rebound:Keyframe[]=[
    {transform:"scale(1)",easing:"ease-out"},
    {transform:"scale(.94)",offset:.16,easing:"cubic-bezier(.2,0,.22,1)"},
    {transform:"scale(1.035)",offset:.55,easing:"ease-in-out"},
    {transform:"scale(1)"},
  ];
  const animation=face.animate(reduced?[{opacity:.65},{opacity:1}]:badge?rebound:[
    {transform:"scale(1)"},{transform:"scale(.94)",offset:.25},
    {transform:"scale(1.06)",offset:.65},{transform:"scale(1)"},
  ],{duration:reduced?140:badge?380:240,easing:badge?"linear":ease,composite:badge&&!reduced?"add":"replace"});
  feedback.set(face,animation);
  void animation.finished.catch(()=>{}).then(()=>{if(feedback.get(face)===animation)feedback.delete(face);});
}
