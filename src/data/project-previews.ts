import catalog from "../../docs/v2/assets/catalog-media.json";

export const projectPreviews = [
  {
    slug: "esp32-laser-door-alarm",
    title: "ESP32 Laser Door Alarm | Embedded Systems",
    description: "A security prototype that detects when someone crosses a laser beam and triggers an alarm until manually reset. Built with an ESP32, a photodiode, and a buzzer.",
  },
  {
    slug: "tazk",
    title: "Tazk | Offline Productivity App",
    description: "An Android app that brings task management, habit tracking, and focus sessions together in one place. Built with Flutter and designed to work entirely offline, without requiring an account.",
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
  return { ...preview, image, alt: media.alt.en };
});
