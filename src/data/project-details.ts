import type {Localized} from "./types.ts";

export interface DetailContent {
  deliverable: string;
  overview: string[];
  highlights: {title:string;body:string}[];
  implementation: string;
  mediaCaption: string;
  sources: {label:string;url:string}[];
}

type Pair<T> = [T,T];
interface DetailEntry {
  id:string;
  deliverable:Pair<string>;
  overview:Pair<string[]>;
  highlights:{title:Pair<string>;body:Pair<string>}[];
  implementation:Pair<string>;
  mediaCaption:Pair<string>;
  sources:{label:Pair<string>;url:string;enUrl?:string}[];
}
const readme=(repo:string,ref:string)=>`https://github.com/MuhammadFaza-DU/${repo}/blob/${ref}/README.md`;
const entries:DetailEntry[]=[
  {
    id:"tazk",deliverable:["Aplikasi Android","Android application"],
    overview:[
      ["Di Tazk, pengguna bisa melihat tugas hari ini, memilih kebiasaan seperti membaca buku, lalu memulai sesi fokus selama 25 menit. Kalender dan statistik menunjukkan kapan kebiasaan itu dijalankan dan berapa lama waktu yang dipakai untuk fokus.",
        "Setelah makan siang, pengguna bisa langsung mencatat pengeluaran dari widget di layar utama HP. Seluruh catatan tersimpan di perangkat dan bisa diakses tanpa akun atau koneksi internet."],
      ["Tazk opens with today’s tasks and habits. Pick a habit such as reading, start a 25-minute focus session, and review your progress in the calendar and statistics.",
        "After lunch, you can log the cost of your meal from a home screen widget. Your plans and financial records stay on your phone and work offline without an account."],
    ],
    highlights:[
      {title:["Tugas & kebiasaan","Tasks & habits"],body:["Tugas memiliki prioritas, jadwal, dan subtugas. Kebiasaan memakai jadwal serta catatan per tanggal agar tampilan hari ini dan kalender merujuk data yang sama.","Tasks have priorities, schedules, and subtasks. Habits use schedules and per-date logs so the today and calendar views refer to the same records."]},
      {title:["Fokus & progres","Focus & progress"],body:["Timer fokus dapat berjalan mandiri atau terhubung dengan kebiasaan. Statistik merangkum penyelesaian, waktu fokus, XP, dan pola kebiasaan.","The focus timer can run on its own or link to a habit. Statistics summarize completion, focus time, XP, and habit patterns."]},
      {title:["Catatan keuangan","Money"],body:["Catat pemasukan dan pengeluaran dalam rupiah, buat kategori sendiri, dan telusuri transaksi lintas bulan. Rekap bulanan dan grafik enam bulan membantu membandingkan pengeluaran.","Record income and expenses in rupiah, create categories, and search transactions across months. Compare spending with a monthly recap and a six-month chart."]},
      {title:["Cadangan data","Backups"],body:["Pengguna bisa mengekspor data ke berkas JSON dan memulihkannya saat pindah HP. Tazk memeriksa checksum saat mengimpor cadangan.","Export a JSON backup to move your records to another phone. Tazk checks the file’s checksum on import."]},
    ],
    implementation:["Flutter menampilkan antarmuka dalam bahasa Indonesia dan Inggris. Riverpod mengelola state, sedangkan Drift mengatur akses ke SQLite dan migrasi data saat aplikasi diperbarui. Widget Android menggunakan Kotlin dan RemoteViews.",
      "Flutter renders the interface in English and Indonesian. Riverpod manages application state, and Drift handles SQLite queries and data migrations between releases. The Android widgets use Kotlin and RemoteViews."],
    mediaCaption:["Layar Home, Pomodoro, dan Money dari dokumentasi Tazk 2.7.1 dengan data contoh.","Home, Pomodoro, and Money with sample data from the Tazk 2.7.1 documentation."],
    sources:[{label:["README aplikasi","Application README"],url:readme("Tazk-Android-App","main")},
      {label:["Rilis Tazk 2.7.1","Tazk 2.7.1 release"],url:"https://github.com/MuhammadFaza-DU/Tazk-Android-App/releases/tag/stable-2026-12-28-v4"}],
  },
  {
    id:"gamein",deliverable:["Katalog dua bahasa dan arcade","Bilingual catalog and arcade"],
    overview:[
      ["Seperti apa permainan tenis di layar osiloskop pada 1958? GameIn membuka penjelajahan lewat Tennis for Two. Pilih dekade lain untuk melihat game yang mewakili masa itu, lalu buka koleksi lengkapnya.",
        "Katalog tersedia dalam bahasa Indonesia dan Inggris. Pengunjung bisa menelusuri rekomendasi lintas era atau beralih ke bagian Main untuk mencoba Snake, Breakout, dan Memory Match tanpa akun."],
      ["What did it look like to play tennis on an oscilloscope in 1958? GameIn starts with Tennis for Two. Pick another decade to see a game from that era, then open the full collection.",
        "You can browse in English or Indonesian, follow recommendations across eras, or head to Play for a round of Snake, Breakout, or Memory Match without signing in."],
    ],
    highlights:[
      {title:["Dari dekade ke koleksi","From a decade to a collection"],body:["Pilih dekade 1990-an untuk melihat 227 game. Persempit hasil berdasarkan genre atau platform. Filter tetap aktif saat berganti bahasa.","Choose the 1990s to browse 227 games. Narrow the results by genre or platform and keep those filters when switching languages."]},
      {title:["Arcade di browser","Browser arcade"],body:["Mini-game menggunakan Canvas 2D dan Web Audio. Aturan permainan dipisahkan dari input serta rendering agar logikanya dapat diuji tanpa DOM.","The mini-games use Canvas 2D and Web Audio. Game rules are separated from input and rendering so their logic can be tested without the DOM."]},
      {title:["Mekanisme permainan","Game mechanics"],body:["Di Memory Match, dua kartu yang tidak cocok meninggalkan bayangan simbol yang memudar selama tujuh detik. Pemain bisa memanfaatkan petunjuk singkat itu untuk mencari pasangan berikutnya.","In Memory Match, a mismatched pair leaves a faint outline of each symbol for seven seconds. Players can use that brief clue to find the next pair."]},
    ],
    implementation:["Astro menghasilkan halaman statis untuk setiap game dalam dua bahasa. Cloudflare Pages menyajikan halaman tersebut. Pencarian, filter, dan permainan berjalan di browser dengan kode yang ditulis dalam TypeScript. Antarmuka menggunakan Tailwind CSS.",
      "Astro builds a static page for each game in both languages. Cloudflare Pages serves the site. Search, filters, and games run in the browser with code written in TypeScript. Tailwind CSS styles the interface."],
    mediaCaption:["Beranda GameIn menampilkan Tennis for Two pada dekade 1950-an. Hak atas gambar tetap milik pemiliknya.","The GameIn homepage showing Tennis for Two in the 1950s. Image rights remain with their owners."],
    sources:[{label:["README GameIn","GameIn README"],url:readme("gamein","master")},
      {label:["Metodologi katalog","Catalog methodology"],url:"https://gamein-8cq.pages.dev/id/tentang/#metodologi",enUrl:"https://gamein-8cq.pages.dev/en/tentang/#metodologi"}],
  },
  {
    id:"stackcrate",deliverable:["Katalog aset audio & video","Audio & video asset catalog"],
    overview:[
      ["StackCrate mengumpulkan aset untuk editing video dalam katalog yang dapat ditelusuri lewat kategori dan pencarian. Tujuannya memudahkan editor menemukan klip atau audio tanpa berpindah-pindah di antara banyak sumber.",
        "Penjelajahan publik dipisahkan dari fitur berbasis akun. Dokumentasi menjelaskan preview audio/video, favorit, dan unduhan, serta area administrasi untuk mengelola aset, kategori, dan status publikasinya."],
      ["StackCrate brings video-editing assets into a catalog that can be explored through categories and search. It is intended to help editors find clips or audio without moving between many separate sources.",
        "Public browsing is separated from account-based features. The documentation describes audio/video previews, favorites, and downloads, alongside an administration area for assets, categories, and publishing status."],
    ],
    highlights:[
      {title:["Pencarian & kategori","Search & categories"],body:["Kartu aset menampilkan thumbnail, judul, kategori, dan jenis media. Filter serta urutan hasil membantu mempersempit daftar.","Asset cards show a thumbnail, title, category, and media type. Filters and sorting help narrow the listing."]},
      {title:["Alur pengguna","User workflow"],body:["Katalog dapat dijelajahi tanpa login. Menurut dokumentasi, favorit tersimpan dan unduhan memakai autentikasi, terpisah dari penjelajahan publik.","The catalog is browsable without signing in. According to the documentation, saved favorites and downloads use authentication, separate from public browsing."]},
      {title:["Pengelolaan aset","Asset management"],body:["Rancangan admin mencakup unggah, metadata, kategori, draft/publikasi, dan aset unggulan. Alur admin tidak diuji dalam penyiapan portfolio.","The documented admin workflow covers uploads, metadata, categories, drafts/publishing, and featured assets. Admin flows were not tested while preparing this portfolio."]},
    ],
    implementation:["Next.js App Router menangani halaman dan API. Supabase menyediakan database serta autentikasi, sedangkan Cloudflare R2 menyimpan media melalui antarmuka kompatibel S3. Dokumentasi memisahkan API katalog, favorit, thumbnail, dan URL unduhan.",
      "Next.js App Router handles pages and APIs. Supabase provides the database and authentication, while Cloudflare R2 stores media through an S3-compatible interface. The documentation separates catalog, favorites, thumbnail, and download-URL APIs."],
    mediaCaption:["Capture asli grid aset publik StackCrate. Ini bukti tampilan penjelajahan, bukan verifikasi fitur login, unduhan, atau admin.","A genuine capture of StackCrate's public asset grid. It documents browsing, not verification of login, downloads, or administration."],
    sources:[{label:["README StackCrate","StackCrate README"],url:readme("StackCrate","6d8814c5d3d35ee25a5fa65dfb83371b40c7f174")}],
  },
  {
    id:"capify",deliverable:["Demo antarmuka subtitle","Subtitle interface demo"],
    overview:[
      ["Capify adalah demo web yang memperkenalkan alur penyiapan subtitle video dan pengaturan gaya teks. Halaman publiknya menjadi pintu masuk ke studio, tempat proses kerja video ditampilkan dalam antarmuka.",
        "Halaman publik dan studio dapat ditampilkan, tetapi studio melaporkan backend offline saat diperiksa. Proses unggah, pembuatan subtitle, dan ekspor belum terverifikasi."],
      ["Capify is a web demo presenting a video-subtitle preparation and text-styling workflow. Its public page leads into a studio interface for the video workflow.",
        "The public page and studio interface are available to view, but the studio reported an offline backend when inspected. Upload, subtitle generation, and export remain unverified."],
    ],
    highlights:[
      {title:["Alur subtitle video","Video-subtitle workflow"],body:["Fokus demo adalah antarmuka untuk menyiapkan subtitle dan gaya teks. Gambar yang ditampilkan berasal dari halaman publik asli.","The demo focuses on an interface for preparing subtitles and text styles. The displayed image comes from its genuine public page."]},
      {title:["Batas demo","Demo limitations"],body:["Demo memperlihatkan antarmuka, bukan proses pengolahan video yang sudah teruji. Backend perlu tersedia sebelum alur tersebut dapat diperiksa.","The demo shows the interface, not verified video processing. The backend needs to be available before that workflow can be checked."]},
    ],
    implementation:["Repo source publik Capify belum teridentifikasi. Framework, layanan AI, dan arsitektur backend belum dapat dipastikan dari sumber yang tersedia. Penjelasan teknis saat ini terbatas pada antarmuka demo yang dapat diperiksa.",
      "A public source repository for Capify has not been identified. The available sources do not establish its framework, AI service, or backend architecture. Technical information is currently limited to the demo interface that can be inspected."],
    mediaCaption:["Capture halaman publik Capify. Studio melaporkan backend offline; gambar ini bukan bukti unggah atau ekspor video berhasil.","A capture of Capify's public page. The studio reported an offline backend; this image is not proof of successful video upload or export."],
    sources:[{label:["Halaman publik Capify","Capify public page"],url:"https://capify-v1-demo.vercel.app/"}],
  },
  {
    id:"esp32-laser-door-alarm",deliverable:["Prototipe alarm laser","Laser alarm prototype"],
    overview:[
      ["Pemancar laser diarahkan ke fotodioda di breadboard. Saat ada benda yang menghalangi cahaya, ESP32 menyalakan buzzer. Bunyi tetap terdengar setelah benda lewat sehingga kejadian singkat pun bisa diketahui.",
       "Tombol fisik membisukan alarm. Jika berkas masih terhalang saat tombol ditekan, rangkaian menunggu cahaya kembali sebelum siap mendeteksi gangguan berikutnya."],
      ["A laser points at a photodiode on the breadboard. When an object blocks the light, the ESP32 sounds a buzzer. The buzzer stays on after the object passes, so a brief interruption is still noticeable.",
       "A physical button silences the alarm. If the beam is still blocked when the button is pressed, the circuit waits for the light to return before arming again."],
    ],
    highlights:[
      {title:["Pembacaan sensor","Sensor readings"],body:["Pada rangkaian uji, tegangan sensor turun dari 3171 mV menjadi 142 mV saat cahaya terhalang. Kedua bacaan ini menjadi dasar pemilihan ambang 1500 mV.","On the bench, blocking the light dropped the sensor reading from 3171 mV to 142 mV. These readings informed the 1500 mV threshold."]},
      {title:["Simulasi logika","Logic simulation"],body:["Di Wokwi, potensiometer menggantikan sensor dan LED menunjukkan kapan buzzer akan berbunyi. Rangkaian fisik dipakai untuk menguji respons terhadap cahaya.","In Wokwi, a potentiometer stands in for the sensor and an LED shows when the buzzer would sound. The physical circuit was used to test the response to light."]},
    ],
    implementation:["Firmware Arduino membaca tegangan fotodioda melalui masukan analog ESP32. Transistor mengendalikan arus buzzer, sementara tombol terhubung ke masukan terpisah. Skematik dan sketch tersedia bersama catatan pengujian.",
      "The Arduino sketch reads the photodiode voltage through an analog input on the ESP32. A transistor switches the buzzer current, and a separate input reads the button. The schematic and sketch are available alongside the bench notes."],
    mediaCaption:["Foto ESP32 dan breadboard dari pengujian di meja.","The ESP32 and breadboard used for bench testing."],
    sources:[
      {label:["Dokumentasi rangkaian","Circuit documentation"],url:readme("esp32-laser-door-alarm","1959aac1a6948d0e27f3730ee278b97663e105f2")},
      {label:["Hasil uji meja","Bench test results"],url:"https://github.com/MuhammadFaza-DU/esp32-laser-door-alarm/blob/1959aac1a6948d0e27f3730ee278b97663e105f2/docs/bench-tests.md"},
    ],
  },
  {
    id:"mariokan",deliverable:["Game platformer FPGA","FPGA platformer"],
    overview:[
      ["MarioKan adalah game platformer 2D untuk Digilent Basys 3. Pemain melintasi padang rumput dan ngarai batu pasir sebelum mencapai lereng gunung api. Di level terakhir, pijakan makin sempit dan celah di antaranya berisi lava.",
        "Tim mendokumentasikan permainan langsung dari monitor VGA. Galeri demo memperlihatkan board yang digunakan, ketiga level, dan kredit akhir yang menampilkan statistik permainan serta nama anggota tim."],
      ["MarioKan is a 2D platformer for the Digilent Basys 3. The course leads through grassland and a sandstone canyon before reaching a volcanic slope, where narrow platforms give way to gaps filled with lava.",
        "The team filmed the game on its VGA monitor. The demo gallery shows the board, all three levels, and the closing credits with run statistics and the team members' names."],
    ],
    highlights:[
      {title:["Lima tombol board","Five on-board buttons"],body:["Tombol kiri dan kanan menggerakkan Mario. Lama menahan tombol atas menentukan tinggi lompatan, dan tombol tengah membuka menu jeda.","The left and right buttons move Mario. Holding the up button longer makes him jump higher, and the center button opens the pause menu."]},
      {title:["Dari piksel ke VGA","From pixels to VGA"],body:["FPGA membaca tile dan sprite ketika tiap baris dipindai. Gambar dibentuk langsung untuk keluaran VGA 720p tanpa menyimpan satu frame penuh.","The FPGA reads tiles and sprites as each scan line is drawn. It generates the 720p VGA output without storing a full frame."]},
    ],
    implementation:["Logika VHDL pada FPGA Artix-7 menangani gerak pemain, tabrakan, musuh, dan keluaran video tanpa CPU tambahan. Tim menjalankan simulasi ketiga peta dan mencatat hasil sintesis serta timing di Vivado.",
      "VHDL logic on the Artix-7 FPGA handles movement, collisions, enemies, and video output without a soft CPU. The team simulated all three maps and recorded synthesis and timing results in Vivado."],
    mediaCaption:["Level 3 pada menit 06:02 dalam rekaman demo tim.","Level 3 at 06:02 in the team's demo recording."],
    sources:[
      {label:["Galeri gameplay dan board","Gameplay and board gallery"],url:"https://github.com/MuhammadFaza-DU/MarioKan/blob/0d448a79cbaf731fef1834708d9ff2ce17d8aebe/docs/P3_DEMO.md"},
      {label:["README MarioKan","MarioKan README"],url:readme("MarioKan","0d448a79cbaf731fef1834708d9ff2ce17d8aebe")},
    ],
  },
  {
    id:"brawl-buddies",deliverable:["Prototype game browser","Browser-game prototype"],
    overview:[
      ["Brawl Buddies: Chaos Kitchen mengeksplorasi game beat 'em up bertema memasak untuk browser. Konsepnya menghubungkan pertarungan, pengumpulan bahan, dan memasak power-up sebagai satu loop permainan.",
        "Versi ini masih berupa playable scaffold atau prototype menurut repo. Aset pixel-art final, mekanik combat lanjutan, dan sinkronisasi multiplayer masih termasuk rencana pengembangan."],
      ["Brawl Buddies: Chaos Kitchen explores a cooking-themed browser beat 'em up. Its concept connects combat, ingredient collection, and cooking power-ups into one gameplay loop.",
        "The repository describes this version as a playable scaffold or prototype. Final pixel-art assets, advanced combat mechanics, and multiplayer synchronization remain planned work."],
    ],
    highlights:[
      {title:["Combat bertemu memasak","Combat meets cooking"],body:["Desain permainan memakai bahan yang dikumpulkan selama pertarungan untuk memasak efek bantuan. Ini menjelaskan konsep project, bukan hasil uji gameplay menyeluruh.","The game design uses ingredients collected during combat to cook useful effects. This describes the project's concept, not a comprehensive gameplay test."]},
      {title:["Canvas & HUD","Canvas & HUD"],body:["Phaser menangani area game, React menyusun antarmuka HUD, dan Zustand mengelola state frontend.","Phaser handles the game area, React builds the HUD interface, and Zustand manages frontend state."]},
      {title:["Batas prototype","Prototype boundary"],body:["Backend jaringan bersifat opsional dalam dokumentasi. Co-op dan leaderboard tidak disajikan sebagai fitur yang sudah diverifikasi di portfolio.","The documentation treats the networking backend as optional. Co-op and leaderboards are not presented as verified portfolio features."]},
    ],
    implementation:["Frontend memakai React, TypeScript, Vite, dan Phaser. Backend jaringan bersifat opsional dan didokumentasikan terpisah. Tampilan canvas serta antarmuka menjadi fondasi prototype; fitur jaringan belum terverifikasi.",
      "The frontend uses React, TypeScript, Vite, and Phaser. The optional networking backend is documented separately. The canvas and interface form the prototype's foundation; network features remain unverified."],
    mediaCaption:["Capture asli tampilan prototype browser. Aset pihak ketiga tidak dinyatakan sebagai artwork original milik pembuat portfolio.","A genuine capture of the browser prototype. Third-party assets are not represented as original artwork by the portfolio owner."],
    sources:[{label:["README prototype","Prototype README"],url:readme("game-chef-pixel","45c7a7f00c4e63463634aea339812c0b14a30f78")}],
  },
  {
    id:"mini-notepad",deliverable:["Editor teks terminal","Terminal text editor"],
    overview:[
      ["Mini Notepad C++ menggunakan editor teks terminal sebagai latihan penerapan struktur data. Baris teks disimpan dalam linked list, sehingga operasi menambah dan menghapus baris berhubungan langsung dengan pengelolaan node serta memori.",
        "Undo dan redo memakai stack aksi dengan urutan LIFO. Project juga mengeksplorasi beberapa tab dan riwayat aktivitas, dengan fokus pada mekanisme editing, bukan antarmuka desktop grafis."],
      ["Mini Notepad C++ uses a terminal text editor to explore practical data structures. Text lines are stored in a linked list, directly connecting insertion and deletion to node and memory management.",
        "Undo and redo use action stacks with LIFO ordering. The project also explores multiple tabs and activity history, focusing on editing mechanics rather than a graphical desktop interface."],
    ],
    highlights:[
      {title:["Edit per baris","Line-based editing"],body:["Pengguna menambah baris pada posisi tertentu atau menghapusnya lewat menu terminal. Struktur linked list menyimpan isi secara dinamis.","Users insert lines at a chosen position or remove them through a terminal menu. A linked list stores the content dynamically."]},
      {title:["Undo, redo, & tab","Undo, redo, & tabs"],body:["Aksi insert/delete masuk ke stack undo dan berpindah ke redo saat dibatalkan. Multi-tab memperluas latihan pengelolaan state editor.","Insert/delete actions enter an undo stack and move to redo when reversed. Multiple tabs extend the exercise in managing editor state."]},
    ],
    implementation:["Source utama ditulis dalam satu file C++, dengan linked list untuk baris dan stack untuk histori aksi. README secara eksplisit menempatkan save/load file, pencarian teks, modularisasi, dan GUI sebagai pengembangan berikutnya.",
      "The main source is a single C++ file, using a linked list for lines and stacks for action history. The README explicitly lists file save/load, text search, modularization, and a GUI as future work."],
    mediaCaption:["Cuplikan stdout dari menjalankan editor CLI asli. Bukan mockup GUI; transcript lengkap disimpan sebagai bukti capture.","An excerpt of stdout from running the actual CLI editor. Not a GUI mockup; the complete transcript is retained as capture evidence."],
    sources:[{label:["README Mini Notepad","Mini Notepad README"],url:readme("mini-notepad-cpp","3fc0890809173c4a1d00a97ff9b95593973dc6a0")}],
  },
  {
    id:"czip",deliverable:["Utilitas kompresi CLI","CLI compression utility"],
    overview:[
      ["CZIP adalah utilitas kompresi file berbasis command line yang ditulis dalam C. Proses encode dan decode menerapkan manipulasi bit, manajemen memori, dan struktur tree/min-heap.",
        "Source menyediakan jalur Run-Length Encoding dan Huffman, disertai CRC32 untuk pemeriksaan integritas. README juga menjelaskan pemilihan algoritma otomatis dan pemrosesan beberapa file, tetapi angka kecepatan atau rasio kompresinya tidak dipakai sebagai hasil pengukuran portfolio."],
      ["CZIP is a command-line file-compression utility written in C. Its encoding and decoding operations use bit manipulation, memory management, and tree/min-heap structures.",
        "The source provides Run-Length Encoding and Huffman paths, with CRC32 for integrity checking. The README also describes automatic algorithm selection and multi-file processing, but its speed and compression-ratio figures are not treated as portfolio measurements."],
    ],
    highlights:[
      {title:["Dua jalur kompresi","Two compression paths"],body:["RLE mengolah rentetan nilai berulang, sedangkan Huffman membangun representasi berdasarkan frekuensi simbol. Keduanya tersedia sebagai modul source terpisah.","RLE handles runs of repeated values, while Huffman constructs a representation based on symbol frequencies. They are available as separate source modules."]},
      {title:["Encode, verifikasi, & decode","Encode, verify, & decode"],body:["Capture portfolio menjalankan jalur Huffman pada fixture teks, memeriksa integritas, lalu membandingkan hasil dekompresi dengan input asli.","The portfolio capture exercised Huffman on a text fixture, checked integrity, and compared the decompressed output with the original input."]},
    ],
    implementation:["Modul C memisahkan operasi CLI, algoritma RLE/Huffman, dan CRC32. Repo menyertakan Makefile serta materi tes. Roundtrip fixture yang tercatat menunjukkan satu jalur contoh bekerja, bukan benchmark atau bukti semua kombinasi input.",
      "The C modules separate CLI operations, RLE/Huffman algorithms, and CRC32. The repository includes a Makefile and test material. The recorded fixture roundtrip demonstrates one example path, not a benchmark or proof of every input combination."],
    mediaCaption:["Cuplikan output asli kompresi Huffman, verifikasi, dan dekompresi fixture. Roundtrip identik; bukan benchmark performa.","An excerpt of actual Huffman compression, verification, and fixture decompression output. The roundtrip was byte-identical; this is not a performance benchmark."],
    sources:[{label:["README CZIP","CZIP README"],url:readme("CZIP-simple-compression-txt","3e4144a3bee193c9d1a6be515a4a9f358f797567")}],
  },
  {
    id:"codecraft",deliverable:["Skill untuk agent & IDE","Agent & IDE skill"],
    overview:[
      ["CodeCraft Optimizer adalah kumpulan instruksi untuk coding assistant di lingkungan agent atau IDE. Panduan ini membantu assistant mengklarifikasi kebutuhan engineering saat menerima permintaan singkat, informal, atau ambigu.",
        "Materinya mengatur kapan assistant perlu bertanya, memeriksa konteks, atau menjawab langsung dengan mempertimbangkan risiko dan biaya. Ini merupakan produk instruksi yang dipakai oleh host agent, bukan aplikasi editor atau model AI baru."],
      ["CodeCraft Optimizer is an instruction set for coding assistants in agent or IDE environments. It guides assistants in clarifying engineering needs when a request is short, informal, or ambiguous.",
        "Its material defines when an assistant should ask, inspect context, or answer directly while considering risk and cost. It is an instruction product consumed by an agent host, not an editor application or a new AI model."],
    ],
    highlights:[
      {title:["Konteks sebelum perubahan","Context before changes"],body:["Instruksi mengasumsikan host memiliki akses file, perintah, dan edit. Panduan pendukung dipisahkan untuk dibaca sesuai kebutuhan.","The instructions assume the host has file, command, and editing access. Supporting guides are separated for use when needed."]},
      {title:["Pelaporan yang dapat diperiksa","Checkable reporting"],body:["Materi meminta assistant membedakan pekerjaan yang benar-benar dijalankan dari saran atau langkah manual, terutama pada perubahan berisiko tinggi.","The material asks assistants to distinguish work actually performed from suggestions or manual steps, particularly for high-risk changes."]},
    ],
    implementation:["Deliverable terdiri dari SKILL.md, direktori references, dan metadata agent. Pemakaian bergantung pada host yang mendukung skill. Materi ini ditampilkan sebagai source project, tidak dijalankan sebagai instruksi oleh halaman portfolio.",
      "The deliverable consists of SKILL.md, a references directory, and agent metadata. Usage depends on a skill-compatible host. This material is shown as project source, not executed as instructions by the portfolio page."],
    mediaCaption:["Cuplikan dokumen instruksi asli dari repo. Bukan screenshot aplikasi IDE atau bukti benchmark kualitas jawaban.","An excerpt of the repository's actual instruction document. Not an IDE application screenshot or evidence of an answer-quality benchmark."],
    sources:[{label:["README CodeCraft","CodeCraft README"],url:readme("codecraft-optimizer-ide","6e8e21b62d8ec3b218211620299b76af3a9d47ca")}],
  },
  {
    id:"optimizer-ai-web",deliverable:["Instruksi untuk AI web/chat","Web/chat AI instructions"],
    overview:[
      ["Optimizer AI Web membawa konsep panduan coding assistant ke antarmuka AI berbasis web atau chat. Materinya dapat ditempel ke percakapan, custom instructions, atau digunakan sebagai file skill pada layanan yang mendukungnya.",
        "Berbeda dari versi agent/IDE, panduan ini mengasumsikan AI tidak memiliki akses langsung ke file atau terminal. Konteks harus diberikan pengguna, dan saran verifikasi perlu dibedakan dari tes yang benar-benar dijalankan."],
      ["Optimizer AI Web brings coding-assistant guidance to web or chat AI interfaces. Its material can be pasted into a conversation or custom instructions, or used as a skill file on services that support it.",
        "Unlike the agent/IDE version, this guidance assumes the AI has no direct file or terminal access. The user must supply context, and proposed verification steps must be distinguished from tests actually performed."],
    ],
    highlights:[
      {title:["Dipakai di percakapan","Used within a conversation"],body:["Produk utamanya adalah blok instruksi yang dapat ditempel atau diunggah, bukan layanan chat yang di-host secara terpisah.","The main product is an instruction block that can be pasted or uploaded, not a separately hosted chat service."]},
      {title:["Batas akses yang eksplisit","Explicit access limits"],body:["Materi mengatur klarifikasi, kebutuhan artefak minimum, dan langkah verifikasi manual sesuai konteks yang diberikan pengguna.","The material defines clarification, minimum required artifacts, and manual verification steps based on the context the user provides."]},
    ],
    implementation:["Repo menyediakan dokumen paste-in dan SKILL.md sebagai bentuk distribusi. Cara memasangnya bergantung pada fitur custom/project instructions atau unggahan file milik layanan AI tujuan; repo ini tidak menyediakan backend inference sendiri.",
      "The repository distributes a paste-in document and SKILL.md. Installation depends on the target AI service's custom/project instructions or file-upload features; this repository does not provide its own inference backend."],
    mediaCaption:["Cuplikan dokumen produk asli. Tidak menyimulasikan percakapan AI, aplikasi chat, atau hasil efektivitas yang belum diukur.","An excerpt of the actual product document. It does not simulate an AI conversation, chat application, or unmeasured effectiveness result."],
    sources:[{label:["README Optimizer AI Web","Optimizer AI Web README"],url:readme("optimizer-ai-web","5dbe2451522417546eaa61e00e0347a90ff035b4")}],
  },
  {
    id:"portfolio",deliverable:["Website portfolio V2","V2 portfolio website"],
    overview:[
      ["Saya membangun ulang portfolio ini dengan Astro. Setiap project kini memiliki halaman dalam bahasa Indonesia dan Inggris, lengkap dengan gambar, catatan implementasi, dan tautan ke karya aslinya.",
        "Di Home, Anda dapat mengenal saya melalui kartu 3D, tools dan skill, serta karya unggulan. Katalog menyediakan pencarian, filter kategori, dan penjelasan tiap project. Pilihan penjelajahan tetap tersimpan saat Anda kembali dari halaman Detail."],
      ["I rebuilt this portfolio with Astro. Each project now has a page in Indonesian and English with images, implementation notes, and links to the original work.",
        "On Home, you can get to know me through a 3D card, tools and skills, and featured projects. The catalog provides search, category filters, and a page for each project. Your browsing choices remain in place when you return from a Detail page."],
    ],
    highlights:[
      {title:["Konten dua bahasa","Bilingual content"],body:["Navigasi, ringkasan, dan Detail tersedia dalam Indonesia dan English, dengan preferensi bahasa serta tema yang dapat dipilih pengunjung.","Navigation, summaries, and Detail pages are available in Indonesian and English, with visitor-selectable language and theme preferences."]},
      {title:["Karya sebagai bukti","Projects as evidence"],body:["Thumbnail berasal dari antarmuka, dokumen, diagram, atau output program asli. Status dan keterbatasan tiap karya tetap dibedakan.","Thumbnails come from real interfaces, documents, diagrams, or program output. Each project's status and limitations remain distinct."]},
      {title:["Komentar per project","Project comments"],body:["Pembaca dapat meninggalkan komentar pada karya yang sedang dibuka. Halaman Indonesia dan Inggris untuk karya yang sama menampilkan percakapan yang sama.","Readers can leave a comment on the project they are viewing. Its Indonesian and English pages share the same conversation."]},
    ],
    implementation:["Astro mengatur route dan konten statis, React menangani komponen interaktif, dan Three.js dipakai pada kartu 3D. Source V1 dipisahkan sebagai arsip, bukan diimpor menjadi bagian runtime V2 atau disajikan melalui folder publik.",
      "Astro handles routes and static content, React powers interactive components, and Three.js is used for the 3D card. V1 source is kept in an archive, not imported into the V2 runtime or served through the public directory."],
    mediaCaption:["Home Portfolio V2 di mfazaa.my.id dengan kartu identitas 3D.","The live V2 Home page at mfazaa.my.id with its 3D ID card."],
    sources:[{label:["README Portfolio V2","Portfolio V2 README"],url:readme("Muhammad-Faza","37756bbf8d731ec5697b75f3068a0590b58b0408")}],
  },
  {
    id:"portfolio-v1",deliverable:["Website portfolio V1","V1 portfolio website"],
    overview:[
      ["Ini versi pertama website yang saya gunakan untuk memperkenalkan diri dan menampilkan karya saya. Halaman Home memasangkan perkenalan singkat dengan robot 3D di atas latar gelap.",
        "Pengunjung bisa mengunduh resume atau membuka Project dari halaman depan. Menu Skill dan Contact menyediakan jalur tersendiri untuk melihat teknologi yang saya gunakan dan menghubungi saya."],
      ["This was the first version of the website I used to introduce myself and share my work. Its Home page pairs a short introduction with a 3D robot against a dark background.",
        "Visitors can download my resume or open Projects from the front page. Separate Skills and Contact pages list the technologies I use and ways to reach me."],
    ],
    highlights:[
      {title:["Robot di halaman depan","Home page robot"],body:["Robot 3D dan latar partikel menjadi ciri tampilan awal portfolio saya. Panel di bawah robot merangkum fokus saya pada hardware dan software.","The 3D robot and particle background distinguish the original design. Panels below the robot summarize my focus on hardware and software."]},
      {title:["Arsip yang bisa dijelajahi","A browsable archive"],body:["Alamat Vercel tetap membuka navigasi dan konten versi pertama. Resume dan informasi di sana merupakan bagian dari arsip.","The Vercel address still opens the first version’s navigation and content. The resume and information there belong to that archive."]},
    ],
    implementation:["Versi ini menggunakan Next.js App Router dan TypeScript, dengan Tailwind CSS untuk tampilan. Source yang ditautkan menyimpan struktur halaman dan aset versi pertama sebelum migrasi ke Astro.",
      "This version uses the Next.js App Router and TypeScript, with Tailwind CSS for styling. The linked source preserves the first version’s pages and assets before the migration to Astro."],
    mediaCaption:["Home Portfolio V1 di Vercel dengan robot 3D dan latar partikel.","The archived V1 Home page on Vercel with its 3D robot and particle background."],
    sources:[{label:["README publik V1","Public V1 README"],url:readme("Muhammad-Faza","5de4f2efa50a8ec65d4c87be1c65f76b6614b09e")}],
  },
];

export const projectDetails:Record<string,Localized<DetailContent>>=Object.fromEntries(entries.map(entry=>{
  const localize=(index:0|1):DetailContent=>({
    deliverable:entry.deliverable[index],overview:entry.overview[index],
    highlights:entry.highlights.map(item=>({title:item.title[index],body:item.body[index]})),
    implementation:entry.implementation[index],mediaCaption:entry.mediaCaption[index],
    sources:entry.sources.map(source=>({label:source.label[index],url:index===1 ? source.enUrl ?? source.url : source.url})),
  });
  return [entry.id,{id:localize(0),en:localize(1)}];
}));

export const detailCopy={
  id:{
    preview:"Pratinjau project",fullImage:"Buka gambar penuh",status:"Status",deliverable:"Bentuk project",
    features:"Fitur & cakupan",implementation:"Cara project disusun",materials:"Dokumentasi & catatan",
    sourceNote:"Dokumentasi dan catatan berikut menjelaskan sumber, status, dan batas pengujian project.",
    mediaError:"Gambar belum dapat dimuat. Penjelasan project dan tautan sumber tetap tersedia.",
  },
  en:{
    preview:"Project preview",fullImage:"Open full image",status:"Status",deliverable:"Project format",
    features:"Features & scope",implementation:"How the project is organized",materials:"Documentation & notes",
    sourceNote:"The documentation and notes below explain the project's sources, status, and testing limits.",
    mediaError:"The image could not load. The project description and source links are still available.",
  },
};
