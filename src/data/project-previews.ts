import catalog from "../../docs/v2/assets/catalog-media.json";
import featured from "../../docs/v2/assets/featured-media.json";

export const projectPreviews = [
  {
    slug: "esp32-laser-door-alarm",
    title: "ESP32 Laser Door Alarm | Embedded Systems",
    description: "A security prototype that detects when someone crosses a laser beam and triggers an alarm until manually reset. Built with an ESP32, a photodiode, and a buzzer.",
  },
  {
    slug: "tazk",
    title: "Tazk | Offline Android Planner & Expense Tracker",
    description: "Plan your day, track habits, and log expenses in rupiah. Tazk works offline, keeps your records on your Android phone, and requires no account.",
  },
  {
    slug: "mariokan",
    title: "MarioKan | FPGA-Based Platformer Game",
    description: "A three-level platformer built with VHDL on a Basys 3 FPGA. The hardware handles everything from player movement and game logic to rendering graphics directly on a VGA monitor.",
  },
].map(preview => {
  const media = catalog.find(item => item.id === preview.slug);
  const image = media?.outputs.find(output => output.width === 960);
  if (!media || !image) throw new Error(`Missing preview image for ${preview.slug}`);
  if (preview.slug === "tazk") {
    const wide = featured.find(item => item.id === preview.slug);
    if (!wide) throw new Error("Missing wide Tazk screenshot");
    return { ...preview, image: { path: wide.outputs[0].path, width: 1200, height: 627, background: wide.background }, alt: media.alt.en };
  }
  return { ...preview, image, alt: media.alt.en };
});
