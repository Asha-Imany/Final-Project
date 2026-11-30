
const DESTINASI_AWAL = [
  {
    id: 1, nama: "Pura Uluwatu", daerah: "Bali", kategori: "Budaya",
    tagline: "Pura di tebing samudra",
    deskripsi: "Pura di atas tebing setinggi 70 meter. Datang sore hari untuk melihat matahari terbenam dan tari kecak.",
    harga: 50000, jam: "07.00 - 19.00", foto: "img/uluwatu.jpg", rating: 5,
    warna: "#0e5a6b, #f2a65a"
  },
  {
    id: 2, nama: "Tegalalang", daerah: "Bali", kategori: "Alam",
    tagline: "Sawah terasering di Ubud",
    deskripsi: "Hamparan sawah bertingkat di Ubud. Cocok untuk jalan santai, foto, dan ayunan di tengah hutan tropis.",
    harga: 15000, jam: "08.00 - 18.00", foto: "img/tegalalang.jpg", rating: 4,
    warna: "#1f5d3a, #b7d36b"
  },
  {
    id: 3, nama: "Labuan Bajo", daerah: "NTT", kategori: "Bahari",
    tagline: "Rumah sang naga purba",
    deskripsi: "Pintu gerbang Taman Nasional Komodo. Berlayar antar pulau, snorkeling, dan bertemu komodo di habitat aslinya.",
    harga: 150000, jam: "06.00 - 17.00", foto: "img/labuanbajo.jpg", rating: 5,
    warna: "#0b4f6c, #20bf9f"
  },
  {
    id: 4, nama: "Danau Kelimutu", daerah: "NTT", kategori: "Gunung",
    tagline: "Danau tiga warna di Flores",
    deskripsi: "Tiga danau kawah di puncak Gunung Kelimutu yang warnanya bisa berubah. Terbaik dinikmati saat matahari terbit.",
    harga: 10000, jam: "05.00 - 17.00", foto: "img/kelimutu.jpg", rating: 4,
    warna: "#2c3e50, #3fb8af"
  },
  {
    id: 5, nama: "Candi Prambanan", daerah: "Jogja", kategori: "Budaya",
    tagline: "Candi Hindu termegah di Nusantara",
    deskripsi: "Kompleks candi abad ke-9 dengan relief Ramayana. Pemandangan paling indah saat senja.",
    harga: 50000, jam: "06.30 - 17.00", foto: "img/prambanan.jpg", rating: 5,
    warna: "#4a2c2a, #e0a458"
  }
];

const DESTINASI_UNGGULAN = [
  {
    nama: "Pantai Uluwatu",
    daerah: "Bali",
    perwakilan: true,
    badge: "60+ Destinasi Pilihan",
    deskripsi: "Pantai dengan tebing megah, pasir putih, dan panorama laut biru yang menjadi daya tarik pesisir selatan Bali.",
    tag: ["Alam", "Petualangan"],
    foto: "img/pantaiuluwatu.jpg"
  },
  {
    nama: "Pantai Kelingking",
    daerah: "Bali",
    badge: "55+ Destinasi Pilihan",
    deskripsi: "Nikmati keindahan Pantai Kelingking dengan tebing berbentuk menyerupai kepala dinosaurus, pasir putih, dan air laut biru jernih.",
    tag: ["Alam", "Petualangan"],
    foto: "img/kelingking.jpg"
  },
  {
    nama: "Tanah Lot",
    daerah: "Bali",
    badge: "70+ Destinasi Pilihan",
    deskripsi: "Nikmati keindahan Pantai Kelingking dengan tebing berbentuk menyerupai kepala dinosaurus, pasir putih, dan air laut biru jernih.",
    tag: ["Alam", "Petualangan"],
    foto: "img/tanah.jpg"
  },
  {
    nama: "Ubud",
    daerah: "Bali",
    badge: "65+ Destinasi Pilihan",
    deskripsi: "Jelajahi pesona Ubud, tempat alam yang menenangkan, budaya yang kaya, dan keindahan Bali berpadu dalam suasana yang begitu memikat.",
    tag: ["Alam", "Petualangan"],
    foto: "img/ubud.jpg"
  },
  {
    nama: "Bedugul",
    daerah: "Bali",
    badge: "40+ Destinasi Pilihan",
    deskripsi: "Temukan pesona Bedugul melalui keindahan Danau Beratan, hamparan kebun yang hijau, dan suasana pegunungan yang membuat setiap perjalanan terasa istimewa.",
    tag: ["Alam", "Petualangan"],
    foto: "img/bedugul.jpg"
  },
  {
    nama: "Malioboro",
    daerah: "Yogyakarta",
    perwakilan: true,
    badge: "50+ Destinasi Pilihan",
    deskripsi: "Nikmati suasana khas Malioboro dengan deretan pertokoan, pedagang kaki lima, dan wisata kuliner yang ramai.",
    tag: ["Alam", "Petualangan"],
    foto: "img/malioboro.jpg"
  },
  {
    nama: "Candi Prambanan",
    daerah: "Yogyakarta",
    badge: "70+ Destinasi Pilihan",
    deskripsi: "Jelajahi kemegahan Candi Prambanan dengan arsitektur candi yang menjulang tinggi dan relief bersejarah yang penuh cerita.",
    tag: ["Alam", "Petualangan"],
    foto: "img/prambanan.jpg"
  },
  {
    nama: "Pantai Parangtritis",
    daerah: "Yogyakarta",
    badge: "100+ Destinasi Pilihan",
    deskripsi: "Nikmati keindahan Pantai Parangtritis dengan hamparan pasir hitam, deburan ombak, dan panorama matahari terbenam yang memukau.",
    tag: ["Alam", "Petualangan"],
    foto: "img/parangtritis.jpg"
  },
  {
    nama: "Candi Borobudur",
    daerah: "Yogyakarta",
    badge: "50+ Destinasi Pilihan",
    deskripsi: "Tempat yang menyuguhkan keindahan arsitektur bersejarah dengan ukiran penuh makna dan panorama alam yang indah, menjadikan Borobudur begitu istimewa.",
    tag: ["Alam", "Petualangan"],
    foto: "img/borobudur.jpg"
  },
  {
    nama: "Keraton",
    daerah: "Yogyakarta",
    badge: "65+ Destinasi Pilihan",
    deskripsi: "Jelajahi tempat penuh sejarah dan budaya Jawa yang memikat, dengan arsitektur khas keraton serta tradisi luhur yang masih terjaga hingga kini.",
    tag: ["Alam", "Petualangan"],
    foto: "img/keraton.jpg"
  },
  {
    nama: "Labuan Bajo",
    daerah: "NTT",
    perwakilan: true,
    badge: "60+ Destinasi Pilihan",
    deskripsi: "Jelajahi keindahan Labuan Bajo dengan perairan biru gugusan pulau yang eksotis, dan panorama alam yang memukau.",
    tag: ["Alam", "Petualangan"],
    foto: "img/labuanbajo.jpg"
  },
  {
    nama: "Pink Beach",
    daerah: "NTT",
    badge: "75+ DEstinasi Pilihan",
    deskripsi: "Nikmati keunikan Pink Beach dengan hamparan pasir berwarna merah muda, air laut yang jernih, dan keindahan bawah laut yang memikat.",
    tag: ["Alam", "Petualangan"],
    foto: "img/pinkbeach.jpg"
  },
  {
    nama: "Pulau Padar",
    daerah: "NTT",
    badge: "100+ Destinasi Pilihan",
    deskripsi: "Jelajahi Pulau Padar dengan perbukitan hijau yang bergelombang dan panorama laut biru yang membentang luas.",
    tag: ["Alam", "Petualangan"],
    foto: "img/padar.jpg"
  },
  {
    nama: "Danau Kelimutu",
    daerah: "NTT",
    badge: "40+ Destinasi Pilihan",
    deskripsi: "Nikmati pesona Danau Kelimutu dengan tiga danau kawah berwarna unik yang berpadu dengan panorama pegunungan yang begitu memikat.",
    tag: ["Alam", "Petualangan"],
    foto: "img/kelimutu.jpg"
  },
  {
    nama: "Desa Wae Rebo",
    daerah: "NTT",
    badge: "50+ Destinasi Pilihan",
    deskripsi: "Tempat yang menyimpan kehangatan budaya Manggarai melalui rumah adat Mbaru Niang, tradisi leluhur, dan kehidupan desa yang masih begitu kental.",
    tag: ["Alam", "Petualangan"],
    foto: "img/segi.jpg"
  },
  {
    nama: "Gili Trawangan",
    daerah: "Lombok",
    perwakilan: true,
    badge: "60+ Destinasi Pilihan",
    deskripsi: "Gili Trawangan adalah pulau wisata di Lombok yang terkenal dengan pantai pasir putih dan keindahan bawah lautnya.",
    tag: ["Alam", "Petualangan"],
    foto: "img/gili.jpg"
  },
  {
    nama: "Gunung Rinjani",
    daerah: "Lombok",
    badge: "35+ Destinasi Pilihan",
    deskripsi: "Terkenal dengan pemandangan alam yang menakjubkan, Danau Segara Anak, dan keindahan panorama pegunungannya.",
    tag: ["Alam", "Petualangan"],
    foto: "img/rinjani.jpg"
  },
  {
    nama: "Mandalika",
    daerah: "Lombok",
    badge: "100+ Destinasi Pilihan",
    deskripsi: "Kawasan wisata di Lombok yang terkenal dengan pantai-pantai indah, pasir putih, dan Sirkuit Internasional Mandalika.",
    tag: ["Alam", "Petualangan"],
    foto: "img/manda.jpg"
  },
  {
    nama: "Pantai Tanjung Aan",
    daerah: "Lombok",
    badge: "50+ Destinasi Pilihan",
    deskripsi: "Destinasi pantai yang menawarkan pasir putih, air laut jernih, dan angin sejuk dengan panorama alam Lombok yang memanjakan mata.",
    tag: ["Alam", "Petualangan"],
    foto: "img/tanjung.jpg"
  },
  {
    nama: "Bukit Merese",
    daerah: "Lombok",
    badge: "40+ Destinasi Pilihan",
    deskripsi: "Nikmati keindahan Bukit Merese, destinasi perbukitan dengan hamparan rumput hijau dan panorama laut lepas yang memukau, terutama saat matahari terbenam.",
    tag: ["Alam", "Petualangan"],
    foto: "img/bukit.jpg"
  },
  {
    nama: "Raja Ampat",
    daerah: "Papua",
    perwakilan: true,
    badge: "60+ Destinasi Pilihan",
    deskripsi: "Raja Ampat memanjakan mata dengan gugusan pulau karst yang ikonik dan terumbu karang yang kaya akan kehidupan.",
    tag: ["Alam", "Petualangan"],
    foto: "img/raja.jpg"
  },
  {
    nama: "Danau Sentani",
    daerah: "Papua",
    badge: "75+ Destiasi Pilihan",
    deskripsi: "Terletak di Papua, Danau Sentani menawarkan panorama perairan luas yang dikelilingi perbukitan hijau dan pulau-pulau kecil.",
    tag: ["Alam", "Petualangan"],
    foto: "img/sentani.jpg"
  },
  {
    nama: "Lembah Baliem",
    daerah: "Papua",
    badge: "100+ Destinasi",
    deskripsi: "Lembah Baliem menyuguhkan panorama pegunungan hijau yang memukau di jantung Papua.",
    tag: ["Alam", "Petualangan"],
    foto: "img/lembah.jpg"
  },
  {
    nama: "Pegunungan Arfak",
    daerah: "Papua",
    badge: "50+ Destinasi Pilihan",
    deskripsi: "Jelajahi Pegunungan Arfak, surga alam di Papua Barat dengan perbukitan hijau, danau yang memesona, serta udara sejuk yang menenangkan.",
    tag: ["Alam", "Petualangan"],
    foto: "img/arfak.jpg"
  },
  {
    nama: "Teluk Triton",
    daerah: "Papua",
    badge: "35+ Destinasi Pilihan",
    deskripsi: "Teluk Triton menawarkan pesona laut biru jernih, gugusan pulau karang, dan tebing alami yang menghadirkan panorama indah khas Papua Barat.",
    tag: ["Alam", "Petualangan"],
    foto: "img/teluk.jpg"
  },
]

const daerah = {
  "labuan-bajo": {
    nama: "Labuan Bajo, NTT",
    foto: "img/labuanbajo.jpg",
    deskripsi: "Jelajahi keindahan Labuan Bajo dengan perairan biru, gugusan pulau yang eksotis, dan panorama alam yang memukau.",
    tentang: "Terletak di ujung barat Pulau Flores, Nusa Tenggara Timur. Labuan Bajo menjadi salah satu destinasi wisata paling menakjubkan di Indonesia. Dulu dikenal sebagai kawasan nelayan sederhana, kini Labuan Bajo menjelma menjadi destinasi wisata kelas dunia.",
    fakta: "Labuan Bajo memiliki Pink Beach, pantai unik dengan pasir berwarna merah muda yang terbentuk dari perpaduan pasir putih dan pecahan organisme laut kecil bernama Foraminifera yang memiliki pigmen merah.",
    aktivitas: [
      { judul: "Trekking di Pulau Padar", teks: "Menjelajahi jalur perbukitan untuk menikmati panorama pulau dan lautan biru dari ketinggian.", foto: "img/padar.jpg" },
      { judul: "Melihat komodo", teks: "Bertemu langsung dengan komodo, reptil purba khas Indonesia yang hidup bebas di habitat aslinya.", foto: "img/komodo.jpg" },
      { judul: "Snorkeling di Pink Beach", teks: "Menyelami keindahan bawah laut dengan air jernih, terumbu karang, dan ikan-ikan tropis yang memukau.", foto: "img/pinkbeach.jpg" }
    ],
    penginapan: "Pilihan menginap ada di pusat kota Labuan Bajo dan kawasan Pantai Waecicu.", penginapanFoto: "img/nginap.jpg",
    kuliner: "Beragam pilihan kuliner tradisional khas Manggarai dan Flores, mulai dari ikan kuah asam hingga camilan lokal seperti kompiang dan roti khas daerah", kulinerFoto: "img/roti.jpg",
    lainnya: [
      { nama: "Danau Kelimutu", daerah: "Ende, NTT", foto: "img/kelimutu.jpg", link: "daerah.html?id=danau-kelimutu" },
      { nama: "Desa Wae Rebo", daerah: "Manggarai, NTT", foto: "img/segi.jpg", link: "daerah.html?id=desa-wae-rebo" }
    ],
    maps: "https://www.google.com/maps/search/?api=1&query=Labuan+Bajo"
  },

  "danau-kelimutu": {
    nama: "Danau Kelimutu, NTT",
    foto: "img/kelimutu.jpg",
    deskripsi: "Nikmati pesona Danau Kelimutu dengan tiga danau kawah berwarna unik yang berpadu dengan panorama pegunungan yang begitu memikat.",
    tentang: "Danau Kelimutu merupakan destinasi wisata unik di Flores, NTT, yang terletak di puncak Gunung Kelimutu pada ketinggian sekitar 1.690 mdpl. Daya tarik utamanya adalah tiga danau kawah dengan warna air berbeda, dikelilingi panorama pegunungan, udara sejuk, dan keindahan matahari terbit.",
    fakta: "Taman Nasional Kelimutu menjadi habitat burung Garugiwa yang dikenal memiliki suara kicauan merdu.",
    aktivitas: [
      { judul: "Mengenal budaya Suku Lio", teks: "Menyaksikan kekayaan tradisi, pakaian adat, serta kehidupan masyarakat Suku Lio yang masih menjaga warisan budaya leluhur.", foto: "img/lio.jpg" },
      { judul: "Trekking ringan", teks: "Menjelajahi jalur wisata Kelimutu sambil menikmati udara pegunungan yang sejuk.", foto: "img/trek.jpg" },
      { judul: "Fotografi alam", teks: "Mengabadikan keindahan tiga danau kawah dengan warna unik dan suasana matahari terbit yang menawan.", foto: "img/foto.jpg" }
    ],
    penginapan: "Beragam pilihan penginapan tersedia di kawasan Desa Moni dengan suasana alam yang sejuk dan nyaman untuk beristirahat sebelum menjelajahi Danau Kelimutu.", penginapanFoto: "img/keli.jpg",
    kuliner: "Nikmati aneka kuliner tradisional khas Ende dan Flores, mulai dari jagung titi, makanan berbahan hasil bumi lokal, hingga hidangan khas masyarakat Suku Lio.", kulinerFoto: "img/ende.jpg",
    lainnya: [
      { nama: "Labuan Bajo", foto: "img/labuanbajo.jpg", link: "daerah.html?id=labuan-bajo" },
      { nama: "Pulau Padar", foto: "img/padar.jpg", link: "daerah.html?id=pulau-padar" }
    ],
    maps: "https://www.google.com/maps/search/?api=1&query=Danau+Kelimutu"
  }, 

  "desa-wae-rebo": {
    nama: "Desa Wae Rebo, NTT",
    foto: "img/segi.jpg",
    deskripsi: "Tempat yang menyimpan kehangatan budaya Manggarai melalui rumah adat Mbaru Niang, tradisi leluhur, dan kehidupan desa yang masih begitu kental.",
    tentang: "Desa Wae Rebo di Flores, NTT, dikenal sebagai Negeri di Atas Awan karena letaknya di tengah pegunungan dengan udara sejuk dan panorama alam yang memesona. Daya tariknya adalah rumah adat Mbaru Niang berbentuk kerucut yang menjadi simbol kehidupan dan warisan budaya masyarakat Manggarai.",
    fakta: "Pada tahun 2012, Wae Rebo memperoleh Award of Excellence dari UNESCO Asia-Pacific Awards for Cultural Heritage Conservation.",
    aktivitas: [
      { judul: "Menikmati kopi Flores", teks: "Mencicipi kopi lokal khas Flores sambil menikmati suasana desa yang tenang.", foto: "img/flores.jpg" },
      { judul: "Mengenal Tradisi Leluhur", teks: "Mendengarkan penjelasan tetua adat mengenai nilai-nilai yang terkandung dalam tradisi Teing Hang Empo.", foto: "img/teing.jpg" },
      { judul: "Menikmati Sunrise", teks: "Menyaksikan keindahan matahari terbit dari balik pegunungan Wae Rebo.", foto: "img/sunrise.webp" }
    ],
    penginapan: "Wisatawan dapat merasakan pengalaman menginap langsung di rumah adat Mbaru Niang di Desa Wae Rebo.", penginapanFoto: "img/hotel.jpg",
    kuliner: "Nikmati hidangan tradisional khas masyarakat Manggarai, seperti nasi jagung, sayur lokal, dan kopi Flores yang hangat.", kulinerFoto: "img/nasi.webp",
    lainnya: [
      { nama: "Pink Beach", foto: "img/pinkbeach.jpg", link: "daerah.html?id=pink-beach" },
      { nama: "Danau Kelimutu", foto: "img/kelimutu.jpg", link: "daerah.html?id=danau-kelimutu" }
    ],
    maps: "https://maps.app.goo.gl/dXe9GLG8zWhR9SeA6"
  },

  "pink-beach": {
    nama: "Pink Beach, NTT",
    foto: "img/pinkbeach.jpg",
    deskripsi: "Nikmati keunikan Pink Beach dengan hamparan pasir berwarna merah muda, air laut yang jernih, dan keindahan bawah laut yang memikat.",
    tentang: "Pink Beach merupakan salah satu destinasi wisata paling ikonik di kawasan Taman Nasional Komodo, Nusa Tenggara Timur. Pantai ini terkenal karena memiliki pasir berwarna merah muda yang berpadu dengan air laut biru jernih dan pemandangan alam yang indah.",
    fakta: "Warna pink berasal dari campuran pasir putih dengan serpihan karang kemerahan dan organisme laut mikroskopis bernama Foraminifera.",
    aktivitas: [
      { judul: "Snorkeling", teks: "Menjelajahi keindahan bawah laut Pink Beach dengan terumbu karang yang cantik dan beragam ikan tropis.", foto: "img/ikan.webp" },
      { judul: "Menikmati Sunset", teks: "Bersantai di tepi pantai sambil menikmati langit senja yang indah.", foto: "img/sunset.jpg" },
      { judul: "Bermain Pasir Pink", teks: "Menikmati keunikan pasir berwarna merah muda yang berpadu dengan air laut biru jernih, sekaligus mengabadikan momen indah di pantai ikonik ini.", foto: "img/pasir.png" }
    ],
    penginapan: "Tersedia berbagai pilihan penginapan di Labuan Bajo, mulai dari hotel, resort, hingga homestay dengan pemandangan laut yang indah.", penginapanFoto: "img/resort.avif",
    kuliner: "Nikmati aneka kuliner khas Flores seperti ikan bakar, cumi bakar, udang bakar, serta jagung bose dengan cita rasa tradisional yang menggugah selera.", kulinerFoto: "img/nyam.jpg",
    lainnya: [
      { nama: "Pulau Padar", foto: "img/padar.jpg", link: "daerah.html?id=pulau-padar" },
      { nama: "Labuan Bajo", foto: "img/labuanbajo.jpg", link: "daerah.html?id=labuan-bajo" }
    ],
    maps: "https://maps.app.goo.gl/ZB4Cu91Mw5gsHB9V8"
  },

 "pulau-padar": {
    nama: "Pulau Padar, NTT",
    foto: "img/padar.jpg",
    deskripsi: "Jelajahi Pulau Padar dengan perbukitan hijau yang bergelombang dan panorama laut biru yang membentang luas.",
    tentang: "Pulau ini memiliki pemandangan perbukitan savana yang indah, dikelilingi laut biru dan teluk-teluk dengan garis pantai melengkung. Dari puncak bukit, wisatawan dapat menikmati panorama alam yang sangat memukau.",
    fakta: "Pulau Padar memiliki empat teluk dengan bentuk garis pantai melengkung seperti bulan sabit.",
    aktivitas: [
      { judul: "Menikmati Panorama Empat Teluk", teks: "Melihat keindahan empat teluk dengan garis pantai melengkung dan air laut biru dari puncak bukit Pulau Padar.", foto: "img/pp.avif" },
      { judul: "Menjelajahi Pantai", teks: "Menikmati keindahan pantai berpasir putih dengan air laut jernih yang dikelilingi perbukitan hijau.", foto: "img/papa.avif" },
      { judul: "Menikmati Hamparan Savana", teks: "Menyusuri perbukitan savana dengan hamparan rumput luas dan panorama alam yang memukau.", foto: "img/savana.jpg" }
    ],
    penginapan: "Nikmati berbagai pilihan penginapan di Labuan Bajo, mulai dari hotel tepi laut hingga resort dengan pemandangan pulau-pulau yang menawan.", penginapanFoto: "img/pengi.webp",
    kuliner: "Cicipi kelezatan ikan kuah asam, ikan bakar, dan aneka seafood segar yang menjadi sajian favorit di Labuan Bajo.", kulinerFoto: "img/nyam.jpg",
    lainnya: [
      { nama: "Desa Wae Rebo", foto: "img/segi.jpg", link: "daerah.html?id=desa-wae-rebo" },
      { nama: "Pink Beach", foto: "img/pinkbeach.jpg", link: "daerah.html?id=pink-beach" }
    ],
    maps: "https://maps.app.goo.gl/ZjtnJjzETrXthsc1A"
  },

  "pantai-uluwatu": {
    nama: "Pantai Uluwatu, Bali",
    foto: "img/pantaiuluwatu.jpg",
    deskripsi: "Pantai dengan tebing megah, pasir putih, dan panorama laut biru yang menjadi daya tarik pesisir selatan Bali.",
    tentang: "antai ini memiliki tebing batu kapur yang menjulang tinggi, gua alami, pasir pantai, serta ombak Samudra Hindia yang menjadi daya tarik wisatawan.",
    fakta: "Pulau Padar memiliki empat teluk dengan bentuk garis pantai melengkung seperti bulan sabit.",
    aktivitas: [
      { judul: "Surfing", teks: "Menantang ombak Samudra Hindia yang terkenal besar dan menjadi favorit peselancar dari berbagai negara.", foto: "img/surf.webp" },
      { judul: "Menjelajahi Gua Pantai", teks: "Menyusuri gua alami dan celah bebatuan yang menjadi jalur menuju pantai dengan pemandangan unik.", foto: "img/gua.webp" },
      { judul: "Menonton Tari Kecak", teks: "Menikmati pertunjukan Tari Kecak yang menceritakan kisah Ramayana dengan latar matahari terbenam.", foto: "img/tari.webp" }
    ],
    penginapan: "Tersedia berbagai pilihan penginapan di kawasan Pecatu, mulai dari hotel, vila, hingga resort dengan pemandangan laut yang menawan.", penginapanFoto: "img/pape.jpg",
    kuliner: "Nikmati kuliner khas Bali seperti ayam betutu, sate lilit, nasi campur Bali, dan aneka hidangan seafood segar.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Tanah Lot", foto: "img/tanah.jpg", link: "daerah.html?id=tanah-lot" },
      { nama: "Bedugul", foto: "img/bedugul.jpg", link: "daerah.html?id=bedugul" }
    ],
    maps: "https://maps.app.goo.gl/aJPv7mdiC6imhTkt8"
  },
// belum ada image
  "pantai-kelingking": {
    nama: "Pantai Kelingking, Bali",
    foto: "img/kelingking.jpg",
    deskripsi: "Nikmati keindahan Pantai Kelingking dengan tebing berbentuk menyerupai kepala dinosaurus, pasir putih, dan air laut biru jernih.",
    tentang: "Pantai Kelingking memiliki tebing tinggi yang bentuknya menyerupai dinosaurus T-Rex, pasir putih, dan air laut biru kehijauan yang menciptakan panorama alam sangat menakjubkan.",
    fakta: "Pantai Kelingking memiliki tebing unik yang menyerupai bentuk dinosaurus T-Rex jika dilihat dari atas.",
    aktivitas: [
      { judul: "Trekking Menuju Pantai", teks: "Menuruni jalur tebing yang menantang untuk mencapai pantai berpasir putih di bawahnya.", foto: "img/rute.jpeg" },
      { judul: "Menikmati Sunrise", teks: "Menikmati perubahan warna langit dan cahaya matahari yang menyinari tebing serta lautan.", foto: "img/sunking.jpg" },
      { judul: "Menikmati Panorama dari Tebing", teks: "Menyaksikan keindahan tebing berbentuk T-Rex dengan hamparan laut biru dari atas ketinggian.", foto: "img/pano.jpeg" }
    ],
    penginapan: "Tersedia penginapan di sekitar Kelingking Beach, mulai dari hotel hingga vila dengan suasana alam yang tenang.", penginapanFoto: "img/vila.jpg",
    kuliner: "Nikmati aneka kuliner Bali dan Nusa Penida seperti nasi campur, ikan bakar, seafood segar, serta hidangan tradisional dengan cita rasa khas lokal.", kulinerFoto: "img/sate.jpeg",
    lainnya: [
      { nama: "Ubud", foto: "img/ubud.jpg", link: "daerah.html?id=ubud" },
      { nama: "Pantai Uluwatu", foto: "img/uluwatu.jpg", link: "daerah.html?id=pantai-uluwatu" }
    ],
    maps: "https://maps.app.goo.gl/XoxWQL2WjQ4ts6ht5"
  },

  "ubud": {
    nama: "Ubud, Bali",
    foto: "img/ubud.jpg",
    deskripsi: "Jelajahi pesona Ubud, tempat alam yang menenangkan, budaya yang kaya, dan keindahan Bali berpadu dalam suasana yang begitu memikat.",
    tentang: "Ubud merupakan destinasi wisata populer di Kabupaten Gianyar, Bali, yang terkenal dengan keindahan alam, persawahan hijau, seni, dan budaya tradisional. Suasananya yang sejuk dan asri menjadikan Ubud tempat favorit untuk menikmati ketenangan sekaligus mengenal budaya Bali.",
    fakta: "Memiliki Sacred Monkey Forest yang menjadi habitat ratusan monyet ekor panjang.",
    aktivitas: [
      { judul: "Mengunjungi Istana Ubud", teks: "Mengenal sejarah kerajaan Bali melalui bangunan istana tradisional dengan arsitektur khas yang penuh ukiran.", foto: "img/isbud.webp" },
      { judul: "Mengunjungi Monkey Forest", teks: "Menjelajahi hutan tropis yang dihuni monyet ekor panjang sambil melihat pura-pura kuno di tengah pepohonan rindang.", foto: "img/monkey.jpg" },
      { judul: "Trekking Campuhan Ridge Walk", teks: "Menyusuri jalur perbukitan hijau sambil menikmati udara segar dan panorama alam Ubud.", foto: "img/trek.webp" }
    ],
    penginapan: "Tersedia berbagai pilihan penginapan di Ubud, mulai dari hotel, vila, hingga resort mewah dengan pemandangan hutan tropis dan persawahan hijau.", penginapanFoto: "img/tel.jpg",
    kuliner: "Nikmati aneka kuliner khas Bali seperti ayam betutu, babi guling, sate lilit, dan nasi campur Bali dengan cita rasa rempah yang khas.", kulinerFoto: "img/rests.jpg",
    lainnya: [
      { nama: "Pantai Kelingking", foto: "img/kelingking.jpg", link: "daerah.html?id=kelingking" },
      { nama: "Tanah Lot", foto: "img/tanah.jpg", link: "daerah.html?id=tanah-lot" }
    ],
    maps: "https://maps.app.goo.gl/usVSBh13MzoQ54WQ6"
  },

  "tanah-lot": {
    nama: "Tanah Lot, Bali",
    foto: "img/tanah.jpg",
    deskripsi: "Rasakan pesona Tanah Lot dengan pura megah di atas batu karang, deburan ombak Samudra Hindia, serta panorama matahari terbenam yang menciptakan suasana begitu memukau.",
    tentang: "Tempat ini terkenal dengan Pura Luhur Tanah Lot yang berdiri di atas batu karang di tepi laut. Pemandangan pura yang dikelilingi ombak dan keindahan matahari terbenam menjadi daya tarik utama wisatawan.",
    fakta: "Pujawali atau hari perayaan pura mengikuti kalender tradisional Bali setiap 210 hari.",
    aktivitas: [
      { judul: "Menjelajahi Pantai Saat Air Surut", teks: "Berjalan menikmati kawasan sekitar batu karang saat air laut surut dengan tetap memperhatikan batas aman.", foto: "img/surut.webp" },
      { judul: "Menikmati Sunset", teks: "Menyaksikan matahari terbenam dengan siluet Pura Tanah Lot dan deburan ombak yang menciptakan pemandangan memukau.", foto: "img/tansu.jpeg" },
      { judul: "Mengunjungi Pura Batu Bolong", teks: "Melihat pura yang berdiri di atas tebing batu dengan lubang alami yang menghadap langsung ke laut.", foto: "img/long.jpg" }
    ],
    penginapan: "Nikmati pengalaman beristirahat di berbagai hotel dan vila sekitar Tanah Lot dengan suasana pedesaan Bali yang asri dan nyaman.", penginapanFoto: "img/pur.webp",
    kuliner: "Manjakan lidah dengan aneka hidangan khas Bali, mulai dari ayam betutu, bebek goreng berbumbu rempah, hingga seafood segar.", kulinerFoto: "img/puya.jpg",
    lainnya: [
      { nama: "Pantai Kelingking", foto: "img/kelingking.jpg", link: "daerah.html?id=pantai-kelingking" },
      { nama: "Pantai Uluwatu", foto: "img/pantaiuluwatu.jpg", link: "daerah.html?id=pantai-uluwatu" }
    ],
    maps: "https://maps.app.goo.gl/mgFhwwJzsVwsaLvH9"
  },

  "bedugul": {
    nama: "Bedugul, Bali",
    foto: "img/bedugul.jpg",
    deskripsi: "Temukan pesona Bedugul melalui keindahan Danau Beratan, hamparan kebun yang hijau, dan suasana pegunungan yang membuat setiap perjalanan terasa istimewa.",
    tentang: "Bedugul terkenal dengan udara sejuk, danau alami, serta pemandangan perbukitan hijau. Salah satu ikon wisatanya adalah Pura Ulun Danu Beratan yang berdiri indah di tepi danau.",
    fakta: "Bedugul dikenal memiliki tiga danau indah, yaitu Danau Beratan, Danau Buyan, dan Danau Tamblingan. Ketiganya dikelilingi perbukitan hijau dan hutan yang asri.",
    aktivitas: [
      { judul: "Berkeliling Danau Beratan", teks: "Berjalan menikmati kawasan sekitar batu karang saat air laut surut dengan tetap memperhatikan batas aman.", foto: "img/kel.png" },
      { judul: "Memetik Buah Stroberi", teks: "Menyaksikan matahari terbenam dengan siluet Pura Tanah Lot dan deburan ombak yang menciptakan pemandangan memukau.", foto: "img/stro.webp" },
      { judul: "Berfoto di Handara Gate", teks: "Melihat pura yang berdiri di atas tebing batu dengan lubang alami yang menghadap langsung ke laut.", foto: "img/handa.avif" }
    ],
    penginapan: "Nikmati pengalaman menginap di kawasan pegunungan Bedugul dengan pilihan kabin dan resort yang menawarkan pemandangan danau dan perbukitan.", penginapanFoto: "img/ake.jpg",
    kuliner: "Nikmati aneka kuliner khas Bali dan hasil perkebunan Bedugul, seperti jagung rebus, stroberi segar, sate lilit, serta sayuran lokal dengan bumbu tradisional", kulinerFoto: "img/kaf.jpg",
    lainnya: [
      { nama: "Ubud", foto: "img/ubud.jpg", link: "daerah.html?id=ubud" },
      { nama: "Pantai Uluwatu", foto: "img/pantaiuluwatu.jpg", link: "daerah.html?id=pantai-uluwatu" }
    ],
    maps: "https://maps.app.goo.gl/TmkD9Cmz2vk1W8sw7"
  },

  "malioboro": {
    nama: "Malioboro, Yogyakarta",
    foto: "img/malio.jpg",
    deskripsi: "Nikmati suasana khas Malioboro dengan deretan pertokoan, pedagang kaki lima, dan wisata kuliner yang ramai.",
    tentang: "Di sepanjang Jalan Malioboro, wisatawan dapat menemukan berbagai toko batik, pakaian, kerajinan tangan, serta oleh-oleh khas Jogja. Suasananya semakin ramai pada sore hingga malam hari dengan kehadiran pedagang kaki lima, musisi jalanan, becak, dan andong.",
    fakta: "Nama Malioboro berasal dari nama seorang pejabat Inggris, Marlborough.",
    aktivitas: [
      { judul: "Berbelanja Oleh-Oleh Khas Jogja", teks: "Berjalan menikmati kawasan sekitar batu karang saat air laut surut dengan tetap memperhatikan batas aman.", foto: "img/oleh.jpeg" },
      { judul: "Naik Andong atau Becak", teks: "Menyaksikan matahari terbenam dengan siluet Pura Tanah Lot dan deburan ombak yang menciptakan pemandangan memukau.", foto: "img/del.jpg" },
      { judul: "Mengunjungi Benteng Vredeburg", teks: "Melihat pura yang berdiri di atas tebing batu dengan lubang alami yang menghadap langsung ke laut.", foto: "img/muse.jpg" }
    ],
    penginapan: "Beragam pilihan penginapan tersedia di sekitar Malioboro, mulai dari hotel modern hingga akomodasi nyaman untuk keluarga.", penginapanFoto: "img/home.jpg",
    kuliner: "Kawasan Malioboro menjadi surga bagi pencinta kuliner karena menyuguhkan beragam hidangan tradisional dengan cita rasa khas Yogyakarta.", kulinerFoto: "img/getuk.jpeg",
    lainnya: [
      { nama: "Keraton", foto: "img/keraton.jpg", link: "daerah.html?id=keraton" },
      { nama: "Candi Prambanan", foto: "img/prambanan.jpg", link: "daerah.html?id=candi-prambanan" }
    ],
    maps: "https://maps.app.goo.gl/7hpz4xch1pErtXjQ8"
  },

  "keraton": {
    nama: "Keraton, Yogyakarta",
    foto: "img/keraton.jpg",
    deskripsi: "Jelajahi tempat penuh sejarah dan budaya Jawa yang memikat, dengan arsitektur khas keraton serta tradisi luhur yang masih terjaga hingga kini.",
    tentang: "Di dalam kawasan Keraton, wisatawan dapat melihat bangunan dengan arsitektur Jawa yang khas, halaman luas, benda-benda bersejarah, serta berbagai peninggalan budaya kerajaan. Tempat ini bukan hanya destinasi wisata, tetapi juga simbol penting yang menggambarkan tradisi, nilai kehidupan, dan identitas masyarakat Yogyakarta.",
    fakta: "Keraton Yogyakarta dibangun setelah Perjanjian Giyanti yang membagi Kerajaan Mataram Islam.",
    aktivitas: [
      { judul: "Menjelajahi Bangunan Keraton", teks: "Wisatawan dapat menyusuri area keraton yang memiliki ukiran, tiang-tiang kayu, serta halaman yang tertata indah.", foto: "img/isi.jpg" },
      { judul: "Bersantai di Alun-Alun Utara", teks: "Area terbuka ini cocok untuk menikmati suasana kota, melihat lingkungan bersejarah, dan mengambil foto.", foto: "img/alun.jpg" },
      { judul: "Mengunjungi Taman Sari", teks: "Bekas taman kerajaan yang terkenal dengan kolam pemandian, bangunan bersejarah, dan lorong-lorong unik.", foto: "img/sari.webp" }
    ],
    penginapan: "Wisatawan bisa memilih hotel, guest house, maupun homestay bernuansa tradisional Jawa yang nyaman untuk beristirahat.", penginapanFoto: "img/murah.jpg",
    kuliner: "Kawasan sekitarnya menawarkan kuliner legendaris, masakan rumahan Jawa, hingga sajian istimewa yang terinspirasi dari hidangan keluarga kerajaan.", kulinerFoto: "img/sasa.png",
    lainnya: [
      { nama: "Malioboro", foto: "img/malio.jpg", link: "daerah.html?id=malioboro" },
      { nama: "Pantai Parangtritis", foto: "img/parangtritis.jpg", link: "daerah.html?id=pantai-parangtritis" }
    ],
    maps: "https://maps.app.goo.gl/9mqFraFct42ddWYA7"
  },

  "candi-prambanan": {
    nama: "Candi Prambanan, Yogyakarta",
    foto: "img/prambanan.jpg",
    deskripsi: "Jelajahi kemegahan Candi Prambanan dengan arsitektur candi yang menjulang tinggi dan relief bersejarah yang penuh cerita.",
    tentang: "Candi ini dibangun sekitar abad ke-9 dan dipersembahkan untuk Trimurti, yaitu tiga dewa utama dalam agama Hindu: Dewa Brahma, Dewa Wisnu, dan Dewa Siwa.",
    fakta: "Candi Prambanan ditetapkan sebagai Situs Warisan Dunia UNESCO pada tahun 1991.",
    aktivitas: [
      { judul: "Menyaksikan Sendratari Ramayana", teks: "Gerakan para penari, kostum tradisional, serta iringan musik gamelan menciptakan pertunjukan budaya yang memukau dengan latar Candi Prambanan.", foto: "img/rama.jpg" },
      { judul: "Menjelajahi Kompleks Candi", teks: "Wisatawan dapat berjalan mengelilingi kawasan candi sambil menikmati kemegahan bangunan bersejarah, melihat susunan batu, serta mengagumi arsitektur khas Hindu.", foto: "img/komplek.webp" },
      { judul: "Mengunjungi Museum Prambanan", teks: "Wisatawan dapat mengenal lebih jauh sejarah pembangunan dan pemugaran candi melalui berbagai koleksi, informasi arkeologi, serta peninggalan bersejarah yang dipamerkan.", foto: "img/seum.webp" }
    ],
    penginapan: "Di sekitar Candi Prambanan tersedia beberapa pilihan akomodasi dengan suasana yang berbeda, mulai dari resort mewah di perbukitan hingga penginapan bernuansa alam.", penginapanFoto: "img/otel.jpg",
    kuliner: "Kawasan ini memiliki pilihan kuliner mulai dari masakan tradisional Jawa, hidangan rumahan, hingga tempat bersantap dengan pemandangan alam dan suasana khas pedesaan.", kulinerFoto: "img/bale.jpeg",
    lainnya: [
      { nama: "Malioboro", foto: "img/malio.jpg", link: "daerah.html?id=malioboro" },
      { nama: "Candi Borobudur", foto: "img/borobudur.jpg", link: "daerah.html?id=candi-borobudur" }
    ],
    maps: "https://maps.app.goo.gl/AnPXbR2niqZYhMFz6"
  },

  "candi-borobudur": {
    nama: "Candi Borobudur, Yogyakarta",
    foto: "img/borobudur.jpg",
    deskripsi: "Tempat yang menyuguhkan keindahan arsitektur bersejarah dengan ukiran penuh makna dan panorama alam yang indah, menjadikan Borobudur begitu istimewa.",
    tentang: "Candi ini dibangun pada abad ke-8 hingga ke-9 pada masa pemerintahan Dinasti Syailendra. Borobudur memiliki bentuk bangunan bertingkat dengan susunan stupa yang megah, dihiasi ribuan relief yang menceritakan ajaran Buddha dan perjalanan kehidupan manusia. Dikelilingi hamparan alam hijau serta perbukitan Menoreh, tempat ini menawarkan perpaduan keindahan arsitektur, sejarah, budaya, dan suasana alam yang menenangkan.",
    fakta: "Dinding candi memiliki sekitar 2.672 panel relief yang menggambarkan kisah kehidupan Buddha, ajaran moral, dan perjalanan spiritual.",
    aktivitas: [
      { judul: "Mengamati Relief Bersejarah", teks: "Keindahan pahatan tersebut menjadi bukti keterampilan seni masyarakat pada masa kerajaan dahulu.", foto: "img/relief.jpeg" },
      { judul: "Mengunjungi Museum Samudra Raksa", teks: "Museum ini memberikan wawasan tentang hubungan masyarakat Indonesia pada masa lampau dengan berbagai wilayah di dunia. dapat berjalan mengelilingi kawasan candi sambil menikmati kemegahan bangunan bersejarah, melihat susunan batu, serta mengagumi arsitektur khas Hindu.", foto: "img/kapel.jpeg" },
      { judul: "Mengunjungi Candi Mendut dan Candi Pawon", teks: "Wisatawan dapat melanjutkan perjalanan ke dua candi bersejarah yang masih memiliki hubungan budaya dan keagamaan dengan Borobudur.", foto: "img/pawon.jpg" }
    ],
    penginapan: "Kawasan Borobudur memiliki beragam pilihan penginapan, mulai dari hotel bernuansa tradisional hingga resort eksklusif dengan pemandangan alam.", penginapanFoto: "img/yote.jpg",
    kuliner: "Berbagai tempat makan di sekitar kawasan ini menawarkan hidangan tradisional dengan cita rasa rempah yang khas, sajian rumahan, hingga restoran dengan suasana pedesaan.", kulinerFoto: "img/bakwan.jpg",
    lainnya: [
      { nama: "Malioboro", foto: "img/malio.jpg", link: "daerah.html?id=malioboro" },
      { nama: "Keraton", foto: "img/keraton.jpg", link: "daerah.html?id=keraton" }
    ],
    maps: "https://maps.app.goo.gl/sn71mt6Pr2XRfHQF6"
  },

  "pantai-parangtritis": {
    nama: "Pantai Parangtritis, Yogyakarta",
    foto: "img/parangtritis.jpg",
    deskripsi: "Nikmati keindahan Pantai Parangtritis dengan hamparan pasir hitam, deburan ombak, dan panorama matahari terbenam yang memukau.",
    tentang: "Pantai ini menghadap langsung ke Samudra Hindia dan memiliki hamparan pasir berwarna hitam, ombak besar, serta pemandangan laut yang luas. Keindahan Pantai Parangtritis semakin memukau ketika sore hari, saat matahari perlahan tenggelam di cakrawala dan menciptakan panorama senja berwarna keemasan.",
    fakta: "Di kawasan sekitarnya terdapat Gumuk Pasir Parangkusumo, bentang alam berupa bukit-bukit pasir yang terbentuk melalui proses alam.",
    aktivitas: [
      { judul: "Menjelajahi Pantai dengan ATV", teks: "Pengunjung dapat mencoba mengendarai kendaraan ATV untuk menyusuri area pasir pantai yang telah ditentukan.", foto: "img/atv.jpg" },
      { judul: "Menunggang Kuda di Tepi Pantai", teks: "Wisatawan dapat menikmati suasana pantai dengan menaiki kuda yang dipandu oleh warga setempat.", foto: "img/uda.jpg" },
      { judul: "Menikmati Pemandangan dari Bukit Parangendog", teks: "Pengunjung dapat naik ke kawasan perbukitan untuk melihat panorama garis pantai dari ketinggian.", foto: "img/parang.jpg" }
    ],
    penginapan: "Kawasan Borobudur memiliki beragam pilihan penginapan, mulai dari hotel bernuansa tradisional hingga resort eksklusif dengan pemandangan alam.", penginapanFoto: "img/pohon.webp",
    kuliner: "Berbagai tempat makan di sekitar kawasan ini menawarkan hidangan tradisional dengan cita rasa rempah yang khas, sajian rumahan, hingga restoran dengan suasana pedesaan.", kulinerFoto: "img/siput.webp",
    lainnya: [
      { nama: "Candi Borobudur", foto: "img/borobudur.jpg", link: "daerah.html?id=candi-borobudur" },
      { nama: "Candi Prambanan", foto: "img/prambanan.jpg", link: "daerah.html?id=candi-prambanan" }
    ],
    maps: "https://maps.app.goo.gl/WMCucswu5svgst388"
  },

  "gunung-rinjani": {
    nama: "Gunung Rinjani, Lombok",
    foto: "img/rinjani.jpg",
    deskripsi: "Terkenal dengan pemandangan alam yang menakjubkan, Danau Segara Anak, dan keindahan panorama pegunungannya.",
    tentang: "Gunung berapi tertinggi kedua di Indonesia yang terletak di Pulau Lombok, Nusa Tenggara Barat, dengan ketinggian sekitar 3.726 meter di atas permukaan laut. Gunung ini menjadi bagian dari kawasan Taman Nasional Gunung Rinjani yang terkenal dengan panorama pegunungan, hutan tropis, padang savana, serta Danau Segara Anak yang berada di dalam kaldera.",
    fakta: "Di tengah Danau Segara Anak terdapat Gunung Barujari, sebuah gunung api kecil yang terbentuk dari aktivitas vulkanik Rinjani.",
    aktivitas: [
      { judul: "Mengunjungi Danau Segara Anak", teks: "Danau kawah berwarna biru kehijauan ini menjadi salah satu daya tarik utama Gunung Rinjani.", foto: "img/segar.webp" },
      { judul: "Menjelajahi Air Terjun Tiu Kelep", teks: "Air terjun yang memiliki aliran air deras dengan kolam alami di bawahnya ini menawarkan panorama yang memukau.", foto: "img/tiu.jpeg" },
      { judul: "Mendaki Menuju Puncak Rinjani", teks: "Pendaki dapat menaklukkan jalur menuju puncak untuk menikmati panorama alam Lombok dari ketinggian.", foto: "img/daki.jpeg" }
    ],
    penginapan: "Kawasan kaki Gunung Rinjani, khususnya Desa Senaru dan Sembalun, memiliki berbagai pilihan tempat menginap yang nyaman. Mulai dari homestay sederhana milik warga hingga cottage modern.", penginapanFoto: "img/lodge.jpg",
    kuliner: "Wilayah sekitar Gunung Rinjani menawarkan aneka hidangan khas Lombok yang kaya rempah dan menggugah selera.", kulinerFoto: "img/menyu.jpeg",
    lainnya: [
      { nama: "Gili Trawangan", foto: "img/gili.jpg", link: "daerah.html?id=gili-trawangan" },
      { nama: "Bukit Merese", foto: "img/bukit.jpg", link: "daerah.html?id=bukit-merese" }
    ],
    maps: "https://maps.app.goo.gl/6WqY39wQaZAVPjpe9"
  },

  "gili-trawangan": {
    nama: "Gili Trawangan, Lombok",
    foto: "img/gili.jpg",
    deskripsi: "Gili Trawangan adalah pulau wisata di Lombok yang terkenal dengan pantai pasir putih dan keindahan bawah lautnya.",
    tentang: "Pulau ini adalah yang terbesar dan paling ramai di antara tiga Kepulauan Gili, yaitu Gili Trawangan, Gili Meno, dan Gili Air. Gili Trawangan terkenal dengan pantai berpasir putih, air laut berwarna biru jernih, serta keindahan bawah laut yang dihuni berbagai jenis ikan tropis dan penyu.",
    fakta: "Perairan Gili Trawangan menjadi habitat penyu hijau yang dapat dijumpai saat snorkeling atau menyelam.",
    aktivitas: [
      { judul: "Island Hopping ke Gili Meno dan Gili Air", teks: "Wisatawan dapat mengikuti perjalanan menggunakan perahu untuk mengunjungi dua pulau tetangga.", foto: "img/island.jpeg" },
      { judul: "Berkeliling dengan Cidomo", teks: "Cidomo merupakan kereta kuda tradisional yang menjadi transportasi khas di Gili Trawangan. Wisatawan dapat menikmati perjalanan santai sambil melihat kehidupan masyarakat dan suasana pulau.", foto: "img/cido.webp" },
      { judul: "Snorkeling Bersama Penyu", teks: "Di beberapa titik, pengunjung berkesempatan melihat penyu, ikan warna-warni, dan terumbu karang.", foto: "img/nyu.jpg" }
    ],
    penginapan: "Wisatawan dapat memilih penginapan sesuai kebutuhan, mulai dari vila bernuansa tropis, hotel nyaman, hingga resort mewah dengan fasilitas lengkap dan pemandangan laut.", penginapanFoto: "img/coco.jpg",
    kuliner: "Gili Trawangan memiliki beragam pilihan kuliner yang menggugah selera, mulai dari seafood segar di tepi pantai, hidangan khas Lombok seperti Ayam Taliwang dan Plecing Kangkung, hingga aneka makanan internasional.", kulinerFoto: "img/lemon.jpg",
    lainnya: [
      { nama: "Gunung Rinjani", foto: "img/rinjani.jpg", link: "daerah.html?id=gunung-rinjani" },
      { nama: "Bukit Merese", foto: "img/bukit.jpg", link: "daerah.html?id=bukit-merese" }
    ],
    maps: "https://maps.app.goo.gl/6WqY39wQaZAVPjpe9"
  },

  "mandalika": {
    nama: "Mandalika, Lombok",
    foto: "img/manda.jpg",
    deskripsi: "Kawasan wisata di Lombok yang terkenal dengan pantai-pantai indah, pasir putih, dan Sirkuit Internasional Mandalika.",
    tentang: "Destinasi ini terkenal dengan keindahan pantai berpasir putih, air laut berwarna biru jernih, serta perbukitan hijau yang menghadap langsung ke Samudra Hindia. Selain menyuguhkan panorama alam yang memukau, Mandalika juga dikenal sebagai pusat wisata olahraga internasional berkat keberadaan Pertamina Mandalika International Circuit.",
    fakta: "Pertamina Mandalika International Circuit memiliki panjang sekitar 4,3 kilometer dan terdiri dari 17 tikungan. Sirkuit ini menjadi lokasi penyelenggaraan ajang MotoGP Indonesia.",
    aktivitas: [
      { judul: "Mengunjungi Sirkuit Mandalik", teks: "Wisatawan dapat melihat salah satu sirkuit balap kebanggaan Indonesia yang memiliki pemandangan laut dan perbukitan.", foto: "img/lika.jpeg" },
      { judul: "Mengenal Budaya di Desa Sade", teks: "Pengunjung dapat melihat rumah tradisional masyarakat Sasak, mengenal kehidupan sehari-hari penduduk, serta menyaksikan proses pembuatan kain tenun khas Lombok.", foto: "img/ade.png" },
      { judul: "Surfing di Pantai Gerupuk", teks: "Wisatawan dapat mencoba olahraga selancar dengan bantuan instruktur lokal sesuai kondisi ombak dan kemampuan.", foto: "img/geru.jpeg" }
    ],
    penginapan: "Kawasan Mandalika dan Kuta Lombok memiliki beragam akomodasi yang dapat dipilih wisatawan, mulai dari hotel modern, vila bernuansa tropis, hingga resort mewah di tepi pantai.", penginapanFoto: "img/lom.jpeg",
    kuliner: "Mandalika menawarkan aneka sajian khas Lombok yang kaya akan rempah dan cita rasa tradisional.", kulinerFoto: "img/ayam.jpeg",
    lainnya: [
      { nama: "Pantai Tanjung Aan", foto: "img/tanjung.jpg", link: "daerah.html?id=pantai-tanjung-aan" },
      { nama: "Gili Trawangan", foto: "img/gili.jpg", link: "daerah.html?id=gili-trawangan" }
    ],
    maps: "https://maps.app.goo.gl/iH2LwQryjPeNCGXi6"
  },

  "pantai-tanjung-aan": {
    nama: "Pantai Tanjung Aan, Lombok",
    foto: "img/tanjung.jpg",
    deskripsi: "Destinasi pantai yang menawarkan pasir putih, air laut jernih, dan angin sejuk dengan panorama alam Lombok yang memanjakan mata.",
    tentang: "Dikelilingi perbukitan hijau dan garis pantai yang indah, Tanjung Aan menjadi tempat favorit wisatawan untuk menikmati suasana tropis.",
    fakta: "Pantai ini memiliki dua karakter pasir, yaitu pasir sangat halus seperti tepung dan pasir bertekstur menyerupai butiran merica.",
    aktivitas: [
      { judul: "Berenang di Air Laut yang Jernih", teks: "Suasana teluk yang relatif tenang membuat aktivitas berenang semakin menyenangkan.", foto: "img/renang.jpeg" },
      { judul: "Snorkeling Menikmati Bawah Laut", teks: "Wisatawan dapat menjelajahi keindahan bawah laut dengan melihat ikan-ikan kecil dan terumbu karang di sekitar area yang sesuai untuk snorkeling.", foto: "img/snor.png" },
      { judul: "Berselancar di Pantai Tanjung Aan", teks: "Wisatawan dapat mencoba berselancar sesuai kondisi ombak dan kemampuan, dengan pendampingan instruktur jika diperlukan.", foto: "img/selan.jpg" }
    ],
    penginapan: "Kawasan sekitar Pantai Tanjung Aan menawarkan pilihan penginapan dengan suasana yang beragam, mulai dari bungalow bernuansa tropis hingga resort mewah yang dilengkapi fasilitas kolam renang dan restoran.", penginapanFoto: "img/nyaman.jpg",
    kuliner: "Wisata kuliner di sekitar Pantai Tanjung Aan menawarkan aneka hidangan seafood segar, masakan khas Lombok.", kulinerFoto: "img/bakar.jpg",
    lainnya: [
      { nama: "Bukit Merese", foto: "img/bukit.jpg", link: "daerah.html?id=bukit-merese" },
      { nama: "Mandalika", foto: "img/manda.jpg", link: "daerah.html?id=mandalika" }
    ],
    maps: "https://maps.app.goo.gl/XSLXyu61nQqhABUj7"
  },

  "bukit-merese": {
    nama: "Bukit Merese, Lombok",
    foto: "img/bukit.jpg",
    deskripsi: "Nikmati keindahan Bukit Merese, destinasi perbukitan dengan hamparan rumput hijau dan panorama laut lepas yang memukau, terutama saat matahari terbenam.",
    tentang: "Bukit ini terkenal dengan hamparan padang rumput hijau, perbukitan bergelombang, serta pemandangan Samudra Hindia yang membentang luas.",
    fakta: "Bukitnya ditutupi rerumputan yang berubah warna mengikuti musim. Saat musim hujan terlihat hijau, sedangkan saat kemarau cenderung kekuningan.",
    aktivitas: [
      { judul: "Trekking Menyusuri Perbukitan", teks: "Pengunjung dapat berjalan menyusuri jalur setapak menuju beberapa titik tertinggi bukit.", foto: "img/king.webp" },
      { judul: "Menikmati Panorama Pantai Tanjung Aan", teks: "Dari atas bukit, wisatawan dapat melihat lengkungan garis pantai Tanjung Aan dengan air laut berwarna biru kehijauan.", foto: "img/aan.jpeg" },
      { judul: "Menikmati Sunset", teks: "Wisatawan dapat duduk santai di atas bukit sambil menyaksikan matahari terbenam di balik Samudra Hindia.", foto: "img/ungu.jpeg" }
    ],
    penginapan: "Kawasan Bukit Merese menyediakan beragam akomodasi, mulai dari bungalow bernuansa alami hingga resort eksklusif dengan fasilitas modern.", penginapanFoto: "img/tidur.avif",
    kuliner: "Kawasan sekitar Bukit Merese memiliki berbagai pilihan kuliner yang dapat dinikmati setelah menjelajahi perbukitan.", kulinerFoto: "img/turtle.jpg",
    lainnya: [
      { nama: "Gunung Rinjani", foto: "img/rinjani.jpg", link: "daerah.html?id=gunung-rinjani" },
      { nama: "Mandalika", foto: "img/manda.jpg", link: "daerah.html?id=mandalika" }
    ],
    maps: "https://maps.app.goo.gl/UiXxGsuekXJ2nAD3A"
  },

  "raja-ampat": {
    nama: "Raja Ampat, Papua",
    foto: "img/raja.jpg",
    deskripsi: "Raja Ampat memanjakan mata dengan gugusan pulau karst yang ikonik dan terumbu karang yang kaya akan kehidupan.",
    tentang: "Kawasan ini terdiri dari gugusan pulau-pulau tropis yang terkenal dengan air laut sebening kristal, pantai berpasir putih, serta gugusan bukit karst yang menjulang di tengah lautan.",
    fakta: "Raja Ampat terdiri dari empat pulau utama, yaitu Waigeo, Batanta, Salawati, dan Misool, serta banyak pulau kecil di sekitarnya",
    aktivitas: [
      { judul: "Menjelajahi Kepulauan Wayag", teks: "Pengunjung dapat menikmati keindahan gugusan pulau karst dengan bentuk unik yang dikelilingi laguna biru jernih.", foto: "img/surf.webp" },
      { judul: "Diving Bersama Biota Laut", teks: "Jika beruntung, penyelam dapat melihat penyu, ikan pari manta, dan berbagai jenis ikan karang.", foto: "img/gua.webp" },
      { judul: "Mengunjungi Kampung Wisata Arborek", teks: "Pengunjung dapat mengenal kehidupan masyarakat pesisir Papua.", foto: "img/tari.webp" }
    ],
    penginapan: "Raja Ampat menawarkan pengalaman menginap yang beragam, mulai dari homestay sederhana milik masyarakat lokal di atas laut hingga resort eksklusif dengan bungalow menghadap panorama laut tropis.", penginapanFoto: "img/pape.jpg",
    kuliner: "Wisatawan dapat mencicipi ikan bakar, papeda dengan kuah kuning, udang, cumi-cumi, serta berbagai hidangan tradisional yang menawarkan cita rasa khas pesisir Papua.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Danau Sentani", foto: "img/sentani.jpg", link: "daerah.html?id=danau-sentani" },
      { nama: "Teluk Triton", foto: "img/teluk.jpg", link: "daerah.html?id=teluk-triton" }
    ],
    maps: "https://maps.app.goo.gl/5UDQUruMQ5cvGmeKA"
  },

  "danau-sentani": {
    nama: "Danau Sentani, Papua",
    foto: "img/sentani.jpg",
    deskripsi: "Terletak di Papua, Danau Sentani menawarkan panorama perairan luas yang dikelilingi perbukitan hijau dan pulau-pulau kecil.",
    tentang: "Danau ini berada di kaki Pegunungan Cycloop dan terkenal dengan hamparan air yang luas, perbukitan hijau, serta pulau-pulau kecil yang tersebar di tengah danau. Selain keindahan alamnya, Danau Sentani juga menyimpan kekayaan budaya masyarakat setempat.",
    fakta: "Danau Sentani memiliki luas sekitar 9.360 hektare dan menjadi salah satu danau terluas di Indonesia bagian timur.",
    aktivitas: [
      { judul: "Menyusuri Danau dengan Perahu", teks: "Wisatawan dapat berkeliling menggunakan perahu tradisional untuk menikmati hamparan danau, pulau-pulau kecil, serta pemandangan Pegunungan Cycloop.", foto: "img/surf.webp" },
      { judul: "Mengunjungi Pulau Asei", teks: "Pengunjung dapat mengenal budaya masyarakat Sentani melalui kerajinan lukisan kulit kayu atau khombouw.", foto: "img/gua.webp" },
      { judul: "Menyaksikan Festival Danau Sentani", teks: "Festival ini menampilkan pertunjukan tarian Isosolo di atas perahu, musik tradisional, kerajinan tangan, dan berbagai atraksi budaya.", foto: "img/tari.webp" }
    ],
    penginapan: "Kawasan Sentani dan sekitarnya menyediakan berbagai pilihan akomodasi, mulai dari hotel modern dengan fasilitas lengkap hingga homestay. Lokasinya juga cukup strategis untuk menjangkau Danau Sentani maupun Bandara Sentani.", penginapanFoto: "img/pape.jpg",
    kuliner: "Kuliner di sekitar Danau Sentani menawarkan aneka hidangan khas Papua dengan bahan dasar ikan air tawar dan sagu.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Raja Ampat", foto: "img/raja.jpg", link: "daerah.html?id=raja-ampat" },
      { nama: "Lembah Baliem", foto: "img/lembah.jpg", link: "daerah.html?id=lembah-baliem" }
    ],
    maps: "https://maps.app.goo.gl/PVLLtNXU79H7CeiK6"
  },

  "lembah-baliem": {
    nama: "Lembah Baliem, Papua",
    foto: "img/lembah.jpg",
    deskripsi: "Lembah Baliem menyuguhkan panorama pegunungan hijau yang memukau di jantung Papua.",
    tentang: "Lembah Baliem merupakan kawasan wisata alam dan budaya yang berada di ketinggian sekitar 1.600–1.700 meter di atas permukaan laut, lembah ini dikelilingi pegunungan hijau yang megah serta menjadi tempat tinggal masyarakat adat, terutama Suku Dani atau Hubula.",
    fakta: "Lembah Baliem pertama kali dikenal dunia setelah ditemukan oleh penjelajah Amerika, Richard Archbold, melalui pengamatan dari pesawat pada 23 Juni 1938.",
    aktivitas: [
      { judul: "Menjelajahi Perkampungan Adat", teks: "Wisatawan dapat mengunjungi kampung tradisional untuk melihat rumah Honai, kebun ubi jalar, serta mengenal kehidupan sehari-hari masyarakat adat.", foto: "img/surf.webp" },
      { judul: "Trekking Menyusuri Lembah", teks: "Menyusuri jalan setapak di antara perbukitan, lembah hijau, dan perkampungan.", foto: "img/gua.webp" },
      { judul: "Mengunjungi Pasir Putih Aikima", teks: "Tempat ini menjadi lokasi menarik untuk berfoto dan menikmati pemandangan alam yang berbeda dari biasanya.", foto: "img/tari.webp" }
    ],
    penginapan: "Kawasan Wamena dan sekitarnya menyediakan beberapa pilihan tempat menginap, mulai dari hotel di pusat kota hingga resort bernuansa alam yang menawarkan suasana pegunungan.", penginapanFoto: "img/pape.jpg",
    kuliner: "Cita rasa kuliner Lembah Baliem banyak dipengaruhi hasil bumi dataran tinggi Papua, terutama ubi jalar atau petatas, sayuran lokal, serta olahan daging.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Raja Ampat", foto: "img/raja.jpg", link: "daerah.html?id=raja-ampat" },
      { nama: "Pegunungan Arfak", foto: "img/arfak.jpg", link: "daerah.html?id=pegunungan-arfak" }
    ],
    maps: "https://maps.app.goo.gl/34brFP8WLNWab2HT6"
  },

  "pegunungan-arfak": {
    nama: "Pegunungan Arfak, Papua",
    foto: "img/arfak.jpg",
    deskripsi: "Jelajahi Pegunungan Arfak, surga alam di Papua Barat dengan perbukitan hijau, danau yang memesona, serta udara sejuk yang menenangkan.",
    tentang: "Wilayah ini terkenal dengan panorama pegunungan hijau, hutan hujan tropis, udara sejuk, serta keanekaragaman flora dan fauna. Kawasan ini juga menjadi tempat tinggal masyarakat adat Arfak yang terdiri dari empat kelompok besar, yaitu Suku Hatam, Meyakh, Sough, dan Moley.",
    fakta: "Pegunungan Arfak mempunyai dua danau yang dikenal sebagai Danau Anggi Giji atau Danau Laki-Laki dan Danau Anggi Gida atau Danau Perempuan.",
    aktivitas: [
      { judul: "Menikmati Keindahan Danau Anggi", teks: "Wisatawan dapat bersantai di tepi danau sambil menikmati pemandangan air yang luas, perbukitan hijau, dan udara pegunungan yang sejuk.", foto: "img/surf.webp" },
      { judul: "Mengamati Burung Cenderawasih", teks: "Pengunjung dapat mengikuti kegiatan pengamatan burung di kawasan hutan bersama pemandu lokal.", foto: "img/gua.webp" },
      { judul: "Mengunjungi Kampung Wisata Kwau", teks: "Kampung ini menawarkan pengalaman wisata berbasis masyarakat, mulai dari pengamatan burung, berjalan menyusuri hutan, hingga mengenal kehidupan penduduk lokal.", foto: "img/tari.webp" }
    ],
    penginapan: "Wisatawan dapat menemukan homestay dan penginapan lokal di sekitar kawasan Anggi maupun kampung-kampung wisata, sementara hotel dengan fasilitas lebih lengkap tersedia di Manokwari.", penginapanFoto: "img/pape.jpg",
    kuliner: "Kuliner khas Pegunungan Arfak banyak memanfaatkan hasil alam dan pertanian masyarakat setempat, seperti ubi jalar, sayuran lokal, serta ikan air tawar.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Raja Ampat", foto: "img/raja.jpg", link: "daerah.html?id=raja-ampat" },
      { nama: "Lembah Baliem", foto: "img/lembah.jpg", link: "daerah.html?id=lembah-baliem" }
    ],
    maps: "https://maps.app.goo.gl/vN2kRkT5EFfJjVuk6"
  },

  "teluk-triton": {
    nama: "Teluk Triton, Papua",
    foto: "img/teluk.jpg",
    deskripsi: "Teluk Triton menawarkan pesona laut biru jernih, gugusan pulau karang, dan tebing alami yang menghadirkan panorama indah khas Papua Barat.",
    tentang: "Kawasan ini terkenal dengan gugusan pulau karst yang menjulang dari laut, air laut sebening kristal, serta keindahan terumbu karang yang memukau. Keindahan alamnya membuat Teluk Triton dijuluki The Lost Paradise dan sering disebut sebagai salah satu surga tersembunyi di Papua Barat.",
    fakta: "Pada dinding tebing batu terdapat lukisan kuno berwarna merah yang menggambarkan bentuk manusia, telapak tangan, ikan, dan berbagai motif lainnya.",
    aktivitas: [
      { judul: "Island Hopping Menjelajahi Pulau Karst", teks: "Wisatawan dapat berkeliling menggunakan perahu untuk menikmati gugusan pulau karang dengan bentuk unik yang tersebar di tengah laut.", foto: "img/surf.webp" },
      { judul: "Melihat Lukisan Prasejarah di Tebing Karst", teks: "Wisatawan dapat mengunjungi tebing-tebing batu yang menyimpan lukisan kuno peninggalan masyarakat masa lampau.", foto: "img/gua.webp" },
      { judul: "Menikmati Pemandangan Sunset", teks: "Menjelang sore, wisatawan dapat menikmati perubahan warna langit di atas perairan Kaimana.", foto: "img/tari.webp" }
    ],
    penginapan: "Pilihan tempat menginap di kawasan Teluk Triton terdiri dari resort bernuansa alam dan penginapan lokal di sekitar teluk.", penginapanFoto: "img/pape.jpg",
    kuliner: "Wisata kuliner di sekitar Teluk Triton dan Kota Kaimana menawarkan aneka hidangan laut segar serta makanan khas Papua.", kulinerFoto: "img/kuner.png",
    lainnya: [
      { nama: "Danau Sentani", foto: "img/sentani.jpg", link: "daerah.html?id=danau-sentani" },
      { nama: "Lembah Baliem", foto: "img/lembah.jpg", link: "daerah.html?id=lembah-baliem" }
    ],
    maps: "https://maps.app.goo.gl/ZXnLv758fjaW7N2aA"
  },
};

const dataAwalReview = [
  {
    id: "rev-1",
    nama: "Guevara Tamtaka",
    rating: 5,
    pesan:
      "Superrr nice website!! so easy to use and the design is really pretty",
    waktu: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: "rev-2",
    nama: "Faqih Athalah",
    rating: 5,
    pesan:
      "Rekomendasi tempat wisatanya akurat, tampilannya juga rapi. Jadi tahu mau ke mana saja pas liburan kemarin",
    waktu: Date.now() - 24 * 60 * 60 * 1000,
  },
  {
    id: "rev-3",
    nama: "Marceyon",
    rating: 4,
    pesan:
      "Websitenya membantu banget buat nyusun itinerary liburan! Info destinasinya lengkap dan gampang dicari",
    waktu: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
];
