import type { Category, ProjectRecord } from "./types.ts";

interface Entry {
  id: string; slug?: string; title: string; category: Category; tags: string[];
  repo?: string; live?: { kind: "demo" | "landing"; url: string; enUrl?: string };
  summary: [string, string]; status: [string, string];
  detail: [string, string]; development: [string, string];
  runtimeEvidence?: ProjectRecord["evidence"];
  evidenceRef?: string;
  inspectedAt?: string;
  englishTitle?: string;
  sourceRef?: string;
  firstPublished?: NonNullable<ProjectRecord["firstPublished"]>;
}

const entries: Entry[] = [
  {
    id: "tazk", title: "Tazk", category: "app", tags: ["Flutter", "Dart", "Riverpod", "SQLite"],
    repo: "Tazk-Android-App", live: { kind: "landing", url: "https://tazk-manager-mfdu.vercel.app", enUrl: "https://tazk-manager-mfdu.vercel.app/en/" },
    evidenceRef: "6cfb758a06da7d206dc4b94bf828459d57ade273", inspectedAt: "2026-12-29",
    summary: ["Atur tugas, bangun kebiasaan, dan catat pengeluaran di Android tanpa koneksi internet.", "Plan tasks, build habits, and track spending offline on Android."],
    status: ["APK v2.7.1 tersedia", "v2.7.1 APK available"],
    detail: ["Tazk menyatukan agenda harian, timer Pomodoro, dan catatan keuangan dalam satu aplikasi Android tanpa akun.", "Tazk combines a daily planner, a Pomodoro timer, and a spending tracker in one Android app. No account required."],
    development: ["Gambar dari dokumentasi Tazk 2.7.1 memakai data contoh. Versi ini sudah melalui pengujian otomatis. Pengujian di HP untuk versi ini masih menunggu konfirmasi.", "The screenshots show sample data from the Tazk 2.7.1 documentation. Automated tests cover this release. Testing on a physical phone is still pending."],
  },
  {
    id: "gamein", title: "GameIn", category: "web", tags: ["Astro", "TypeScript", "Tailwind CSS"],
    repo: "gamein", live: { kind: "demo", url: "https://gamein-8cq.pages.dev/id/", enUrl: "https://gamein-8cq.pages.dev/en/" },
    firstPublished: { date: "2026-10-20", sourceUrl: "https://efb9405c.gamein-8cq.pages.dev" },
    evidenceRef: "e0fc4103f98c3d165edf457a9512b5aff7ac26e3", inspectedAt: "2026-12-29",
    summary: ["Jelajahi 1.496 game dari delapan dekade atau mainkan tiga mini-game langsung di browser.", "Explore 1,496 games across eight decades or play three mini-games in your browser."],
    status: ["Situs publik", "Public site"],
    detail: ["GameIn menghubungkan game dari berbagai era lewat koleksi dan rekomendasi dalam katalog dua bahasa.", "GameIn connects games across eras through collections and recommendations in a bilingual catalog."],
    development: ["Katalog publik memuat 1.496 game. Enam tulisan berbahasa Indonesia di bagian Baca masih berupa draf. Halaman detail mencantumkan sumber ringkasan jika tersedia.", "The public catalog lists 1,496 games. The six Indonesian articles in the Read section are still drafts. Game pages credit the sources of available summaries."],
  },
  {
    id: "stackcrate", title: "StackCrate", category: "web", tags: ["Next.js", "TypeScript", "Supabase", "Cloudflare R2"],
    repo: "StackCrate", live: { kind: "demo", url: "https://stack-crate.vercel.app" },
    firstPublished: { date: "2026-08-10", sourceUrl: "https://api.github.com/repos/MuhammadFaza-DU/StackCrate/deployments/5824684348/statuses" },
    summary: ["Katalog aset editing video dengan penjelajahan publik dan fitur berbasis akun.", "A video-editing asset catalog with public browsing and account-based features."],
    status: ["Situs publik", "Public site"],
    detail: ["StackCrate menyusun aset editing video dalam katalog publik. Unduhan, favorit, dan pengelolaan aset merupakan fitur berbasis akun menurut dokumentasi project.", "StackCrate organizes video-editing assets in a public catalog. Its documentation describes downloads, favorites, and asset management as account-based features."],
    development: ["Next.js, Supabase, dan integrasi S3 terlihat pada manifest; R2 disebut dalam dokumentasi. Alur login dan unduhan belum diuji ulang untuk portfolio.", "The manifest includes Next.js, Supabase, and S3 integration; the documentation identifies R2. Login and download flows have not been retested for the portfolio."],
  },
  {
    id: "capify", title: "Capify", category: "web", tags: [],
    live: { kind: "demo", url: "https://capify-v1-demo.vercel.app/" },
    firstPublished: { date: "2026-07-07", sourceUrl: "https://capify-v1-demo-afrqqk6l4-mfdu.vercel.app" },
    summary: ["Demo web untuk menyiapkan subtitle video dan mengatur gaya teks.", "A web demo for preparing video subtitles and styling text."],
    status: ["Demo; backend offline", "Demo; backend offline"],
    detail: ["Capify menyediakan demo antarmuka untuk menyiapkan subtitle dan gaya teks video. Repo source publiknya belum teridentifikasi.", "Capify provides a demo interface for preparing video subtitles and text styles. A public source repository has not been identified."],
    development: ["Studio melaporkan backend offline saat diperiksa. Proses unggah dan ekspor video belum terverifikasi. Framework dan arsitektur backend belum dapat dipastikan dari sumber yang tersedia.", "The studio reported an offline backend when inspected. Video upload and export remain unverified. The available sources do not establish its framework or backend architecture."],
  },
  {
    id: "esp32-laser-door-alarm", title: "Alarm Pintu ESP32", englishTitle: "ESP32 Laser Door Alarm", category: "hybrid", tags: ["ESP32", "Arduino", "KiCad", "Wokwi"],
    repo: "esp32-laser-door-alarm", evidenceRef: "1959aac1a6948d0e27f3730ee278b97663e105f2",
    summary: ["Saat berkas laser terhalang, buzzer berbunyi sampai tombol ditekan.", "Breaking the laser beam sounds a buzzer that stays on until the button is pressed."],
    status: ["Prototipe teruji di meja", "Bench-tested prototype"],
    detail: ["ESP32 membaca fotodioda untuk mendeteksi putusnya berkas laser.", "An ESP32 monitors a photodiode to detect an interrupted laser beam."],
    development: ["Catatan pengujian mencakup rangkaian di meja. Pemasangan di pintu belum diuji.", "The test notes cover the bench circuit. A doorway installation has not been tested."],
  },
  {
    id: "mariokan", title: "MarioKan", category: "hardware", tags: ["VHDL", "Basys 3", "Vivado"],
    repo: "MarioKan",
    evidenceRef: "0d448a79cbaf731fef1834708d9ff2ce17d8aebe",
    summary: ["Platformer tiga level yang dimainkan dengan lima tombol Basys 3 dan ditampilkan lewat VGA.", "A three-level platformer played with five buttons on a Basys 3 board and displayed over VGA."],
    status: ["Demo di Basys 3", "Basys 3 hardware demo"],
    detail: ["FPGA menjalankan logika permainan dan menggambar tiap piksel langsung ke monitor.", "The FPGA runs the game logic and draws each pixel directly to the monitor."],
    development: ["Rekaman tim memperlihatkan ketiga level dan akhir permainan di monitor fisik. Sebagian skenario uji pada board masih terbuka.", "The team's recording shows all three levels and the ending on a physical monitor. Some board test scenarios remain open."],
  },
  {
    id: "brawl-buddies", title: "Brawl Buddies: Chaos Kitchen", category: "web", tags: ["React", "TypeScript", "Phaser", "Vite"],
    repo: "game-chef-pixel", live: { kind: "demo", url: "https://game-chef-pixel.pages.dev/" },
    firstPublished: { date: "2026-06-27", sourceUrl: "https://8319eec2.game-chef-pixel.pages.dev" },
    summary: ["Prototype game browser dengan scaffold gameplay dan rencana pengembangan.", "A browser-game prototype with a gameplay scaffold and development plans."],
    status: ["Prototype", "Prototype"],
    detail: ["README menjelaskan Brawl Buddies sebagai prototype/scaffold game browser. Manifest frontend memuat React, Phaser, dan Vite.", "The README describes Brawl Buddies as a browser-game prototype/scaffold. Its frontend manifest includes React, Phaser, and Vite."],
    development: ["Mekanik lanjutan dan backend opsional masih berupa rencana, bukan gameplay yang sudah teruji. Artwork pihak ketiga bukan karya original saya.", "Advanced mechanics and the optional backend remain planned work rather than verified gameplay. Third-party artwork is not my original work."],
  },
  {
    id: "mini-notepad", slug: "mini-notepad-cpp", title: "Mini Notepad C++", category: "tools", tags: ["C++", "CLI"],
    repo: "mini-notepad-cpp",
    summary: ["Editor terminal C++ yang mengeksplorasi tab serta undo/redo.", "A C++ terminal editor exploring tabs and undo/redo."],
    status: ["Eksperimen CLI", "CLI experiment"],
    detail: ["Source dan README menunjukkan editor berbasis struktur linked dengan tab serta stack undo/redo.", "The source and README describe a linked-structure editor with tabs and undo/redo stacks."],
    development: ["Fitur save/load dan GUI belum diimplementasikan menurut README. Bukti yang tersedia menunjukkan editor terminal, bukan antarmuka grafis.", "The README lists save/load and a GUI as unimplemented. Available evidence shows a terminal editor, not a graphical interface."],
  },
  {
    id: "czip", title: "CZIP", category: "tools", tags: ["C", "CLI", "Compression"],
    repo: "CZIP-simple-compression-txt",
    summary: ["Tool kompresi CLI dalam C dengan jalur RLE, Huffman, dan CRC32.", "A C compression CLI with RLE, Huffman, and CRC32 paths."],
    status: ["Tool CLI", "CLI tool"],
    detail: ["README dan source memperlihatkan proses encode/decode, modul RLE/Huffman, CRC32, serta materi tes dan Makefile.", "The README and source show encode/decode operations, RLE/Huffman modules, CRC32, tests, and a Makefile."],
    development: ["Kompresi Huffman, verifikasi integritas, dan dekompresi telah dijalankan pada fixture teks 600 byte untuk capture portfolio; hasil roundtrip identik. Ini uji contoh terbatas, bukan benchmark performa atau bukti semua jalur algoritma.", "Huffman compression, integrity verification, and decompression were run on a 600-byte text fixture for the portfolio capture; the roundtrip was byte-identical. This limited fixture run is not a performance benchmark or proof of every algorithm path."],
    runtimeEvidence: [{sourceUrl:"https://github.com/MuhammadFaza-DU/CZIP-simple-compression-txt/tree/3e4144a3bee193c9d1a6be515a4a9f358f797567",checkedAt:"2026-11-15",kind:"runtime-checked",scope:"Original GCC C11 build; sample.txt 600-byte fixture, Huffman compression/verify/decompress and byte-identical roundtrip only. Raw stdout retained as local capture evidence."}],
  },
  {
    id: "codecraft", slug: "codecraft-optimizer", title: "CodeCraft Optimizer", category: "tools", tags: ["Markdown", "Agent skill"],
    repo: "codecraft-optimizer-ide",
    summary: ["Skill instruksi yang dapat digunakan ulang untuk agent dan IDE.", "A reusable instruction skill for agents and IDEs."],
    status: ["Skill instruksi", "Instruction skill"],
    detail: ["CodeCraft berisi instruksi, referensi, dan metadata untuk coding agent. Bentuk produknya adalah skill instruksi, bukan aplikasi editor C++.", "CodeCraft contains instructions, references, and coding-agent metadata. It is an instruction skill, not a C++ editor application."],
    development: ["Efektivitas terhadap kualitas kode atau performa agent belum dibenchmark secara independen. Source instruksi ditampilkan sebagai materi, bukan dijalankan oleh portfolio.", "Its impact on code quality or agent performance has not been independently benchmarked. Instruction sources are presented as material, not executed by the portfolio."],
  },
  {
    id: "optimizer-ai-web", title: "Optimizer AI Web", category: "tools", tags: ["Markdown", "AI instructions"],
    repo: "optimizer-ai-web",
    summary: ["Dokumen instruksi untuk dipakai bersama AI web atau chat.", "Instruction documents for use with web or chat AI."],
    status: ["Dokumen instruksi", "Instruction documents"],
    detail: ["Repo berisi instruksi paste-in/uploadable untuk AI web/chat. Ini bukan layanan chat yang di-host sebagai aplikasi tersendiri.", "The repository contains paste-in/uploadable instructions for web/chat AI. It is not a separately hosted chat application."],
    development: ["Efektivitas instruksi belum diukur melalui benchmark untuk portfolio ini. Materi arsip repo belum dibongkar atau dijalankan.", "The instructions' effectiveness has not been benchmarked for this portfolio. Archived repository material has not been unpacked or executed."],
  },
  {
    id: "portfolio", title: "Muhammad Faza Portfolio V2", category: "web", tags: ["Astro", "React", "TypeScript", "Three.js"],
    repo: "Muhammad-Faza", sourceRef: "37756bbf8d731ec5697b75f3068a0590b58b0408", live: { kind: "demo", url: "https://mfazaa.my.id/" },
    firstPublished: { date: "2026-11-25", sourceUrl: "https://13a95a26.mfazaa-portfolio.pages.dev" },
    summary: ["Portfolio dua bahasa dengan katalog karya yang bisa dicari, kartu identitas 3D, dan komentar per project.", "A bilingual portfolio with a searchable project catalog, a 3D ID card, and comments on each project."],
    status: ["V2 aktif", "V2 live"],
    detail: ["Saya membangun ulang portfolio dengan Astro agar setiap karya punya halaman penjelasan dalam bahasa Indonesia dan Inggris.", "I rebuilt the portfolio with Astro to give each project a dedicated page in Indonesian and English."],
    development: ["Situs aktif tersedia di mfazaa.my.id. Tautan kode membuka salah satu revisi publik V2, sedangkan situs menerima pembaruan setelah revisi itu.", "The live site runs at mfazaa.my.id. The source link opens a public V2 revision; the site has received updates since that revision."],
  },
  {
    id: "portfolio-v1", title: "Muhammad Faza Portfolio V1", category: "web", tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    repo: "Muhammad-Faza", sourceRef: "5de4f2efa50a8ec65d4c87be1c65f76b6614b09e", live: { kind: "demo", url: "https://muhammadfaza.vercel.app/" },
    firstPublished: { date: "2026-06-17", sourceUrl: "https://api.github.com/repos/MuhammadFaza-DU/Muhammad-Faza/deployments/5087842611/statuses" },
    summary: ["Versi pertama portfolio saya. Robot 3D membuka halaman perkenalan, dengan navigasi menuju project, skill, dan kontak.", "The first version of my portfolio. A 3D robot introduces the Home page, with links to projects, skills, and contact details."],
    status: ["Arsip V1", "V1 archive"],
    detail: ["Saya mempertahankan versi pertama di Vercel agar rancangan awalnya masih bisa dijelajahi.", "I keep the first version on Vercel so visitors can still explore the original design."],
    development: ["Demo membuka arsip Vercel. Tautan kode dikunci ke revisi Next.js sebelum repo beralih ke Astro.", "The demo opens the Vercel archive. The source link points to the Next.js revision before the repository switched to Astro."],
  },
];

export const projects: ProjectRecord[] = entries.map((entry) => {
  const source = entry.repo ? `https://github.com/MuhammadFaza-DU/${entry.repo}` : entry.live!.url;
  const sourceUrl = entry.sourceRef ? `${source}/tree/${entry.sourceRef}` : source;
  const content = (index: 0 | 1) => ({
    title: index === 1 && entry.englishTitle ? entry.englishTitle : entry.title, summary: entry.summary[index], status: entry.status[index],
    purpose: entry.detail[index], contribution: null,
    workingEvidence: [], development: [entry.development[index]],
  });
  return {
    id: entry.id, slug: entry.slug ?? entry.id, category: entry.category,
    tags: entry.tags, thumbnailId: entry.id, firstPublished: entry.firstPublished ?? null,
    links: [
      ...(entry.live ? [entry.live] : []),
      ...(entry.repo ? [{ kind: "source" as const, url: sourceUrl }] : []),
    ],
    evidence: [...(entry.runtimeEvidence??[]),{
      sourceUrl: entry.evidenceRef ? `${source}/tree/${entry.evidenceRef}` : sourceUrl, checkedAt: entry.inspectedAt ?? (entry.sourceRef ? "2026-12-04" : entry.evidenceRef ? "2026-11-30" : "2026-11-14"), kind: "source-inspected",
      scope: entry.repo ? "README/manifests/source inspected; not a complete runtime test." : "Public demo page/icon availability only; no repository or backend verification.",
    }],
    content: { id: content(0), en: content(1) },
  };
});
