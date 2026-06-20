export interface Project {
  id: string;
  name: string;
  category: 'gudang' | 'pabrik' | 'st_baja' | 'renovasi';
  location: string;
  area: string;
  year: string;
  value: string;
  duration: string;
  scope: string[];
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: 'gudang' | 'pabrik' | 'st_baja' | 'renovasi';
  features: string[];
  subServices: { title: string; desc: string }[];
}

export interface TechnicalSpec {
  item: string;
  standardSpec: string;
  materialGrade: string;
  benefits: string;
}

export interface WorkProcess {
  step: number;
  title: string;
  desc: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  text: string;
  project: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// 12 Real-World Industrial Projects for KaryaMandiri
export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Pembangunan Gudang Logistik Multi-User',
    category: 'gudang',
    location: 'Bekasi, Jawa Barat',
    area: '12.500 m²',
    year: '2024',
    value: 'Rp 38,5 Miliar',
    duration: '120 Hari Kerja',
    scope: ['Pondasi Pancang Spun Pile', 'Erection Baja WF-500', 'Superflat Floor FM2', 'Zincalume Roofing'],
    description: 'Pembangunan pusat distribusi logistik skala nasional dengan standar superflat floor kelas dunia guna mendukung operasional forklift high-reach.',
    image: '/assets/images/portfolio_warehouse_1781960598980.jpg'
  },
  {
    id: 'proj-2',
    name: 'Pabrik Manufaktur Otomotif & Perakitan',
    category: 'pabrik',
    location: 'Karawang, Jawa Barat',
    area: '8.200 m²',
    year: '2023',
    value: 'Rp 45,2 Miliar',
    duration: '150 Hari Kerja',
    scope: ['Heavy H-Beam Column', 'Sandwich Panel Wall EPS', 'Epoxy Floor 3000 Micron', 'Overhead Crane Rails'],
    description: 'Fasilitas manufaktur modern dengan kebutuhan overhead crane berkapasitas 20 ton. Menggunakan dinding panel modular kedap suara dan berinsulasi thermal.',
    image: '/assets/images/portfolio_factory_1781960613780.jpg'
  },
  {
    id: 'proj-3',
    name: 'Konstruksi Heavy Duty Baja Portal Frame',
    category: 'st_baja',
    location: 'Cilegon, Banten',
    area: '4.500 m²',
    year: '2024',
    value: 'Rp 16,8 Miliar',
    duration: '90 Hari Kerja',
    scope: ['Hot-Rolled Steel H-Beam', 'Anti-Corrosion Shore Paint', 'Sagrod & Wind Bracing', 'Gutter Plate 4mm'],
    description: 'Rekayasa struktural portal frame bentang lebar 45 meter tanpa tiang tengah, menjamin fleksibilitas layout area kerja industri berat.',
    image: '/assets/images/steel_structure_1781960629051.jpg'
  },
  {
    id: 'proj-4',
    name: 'Gudang Cold Storage Logistik Makanan',
    category: 'gudang',
    location: 'Sidoarjo, Jawa Timur',
    area: '3.800 m²',
    year: '2024',
    value: 'Rp 19,5 Miliar',
    duration: '95 Hari Kerja',
    scope: ['Pondasi Anti-Heaving', 'Polyurethane Panel 100mm', 'Hermetic Doors', 'Double-Slab Insulation'],
    description: 'Gudang pendingin dengan isolasi lantai berlapis dan pondasi berventilasi udara bawah tanah guna mencegah pembekuan tanah (frost heave) pada suhu -25°C.',
    image: '/assets/images/portfolio_warehouse_1781960598980.jpg'
  },
  {
    id: 'proj-5',
    name: 'Pabrik Pengolahan Makanan Higienis',
    category: 'pabrik',
    location: 'Semarang, Jawa Tengah',
    area: '6.400 m²',
    year: '2023',
    value: 'Rp 31,2 Miliar',
    duration: '130 Hari Kerja',
    scope: ['Stainless Steel Drainage', 'Wall PU Coating Food-Grade', 'HVAC HEPA System', 'Cleanroom Partition'],
    description: 'Pabrik pengolahan higienis yang memenuhi standar ketat BPOM dan HACCP. Menampilkan sudut dinding lengkung (coving) dan sistem drainase anti-sumbat.',
    image: '/assets/images/portfolio_factory_1781960613780.jpg'
  },
  {
    id: 'proj-6',
    name: 'Renovasi Peningkatan Kapasitas Struktur Pabrik',
    category: 'renovasi',
    location: 'Tangerang, Banten',
    area: '5.000 m²',
    year: '2024',
    value: 'Rp 11,8 Miliar',
    duration: '75 Hari Kerja',
    scope: ['Structural Retrofitting', 'Carbon Fiber Reinforcement', 'Roof Sheet Replacement', 'Pavement Grouting'],
    description: 'Proyek renovasi struktural di mana pabrik tetap beroperasi penuh. Penguatan kolom beton eksisting menggunakan carbon fiber wrapping dan perkuatan baja.',
    image: '/assets/images/project_docs_1781960660464.jpg'
  },
  {
    id: 'proj-7',
    name: 'Pembangunan Hanggar Workshop & Maintenance',
    category: 'st_baja',
    location: 'Maros, Sulawesi Selatan',
    area: '7.200 m²',
    year: '2023',
    value: 'Rp 34,5 Miliar',
    duration: '140 Hari Kerja',
    scope: ['Space Frame Structural Roof', 'Heavy Pavement K-500', 'Automatic Megadoor Rails', 'Explosion-proof M&E'],
    description: 'Konstruksi bengkel perawatan pesawat dengan struktur atap Space Frame bentang ultra-lebar dan instalasi kelistrikan berstandar safety tinggi.',
    image: '/assets/images/steel_structure_1781960629051.jpg'
  },
  {
    id: 'proj-8',
    name: 'Fasilitas Pabrik Kimia & Warehouse Bahan Berbahaya',
    category: 'pabrik',
    location: 'Gresik, Jawa Timur',
    area: '5.200 m²',
    year: '2022',
    value: 'Rp 29,8 Miliar',
    duration: '120 Hari Kerja',
    scope: ['Acid-Resistant Epoxy Coating', 'Ex-Proof Electrical Layout', 'Fire Deluge Hydrant', 'Containment Bunding Wall'],
    description: 'Konstruksi terintegrasi pabrik kimia dengan tank yard bunding, kolam penampung tumpahan bahan kimia, dan proteksi kebakaran tingkat tinggi (FOC).',
    image: '/assets/images/portfolio_factory_1781960613780.jpg'
  },
  {
    id: 'proj-9',
    name: 'Gudang Distribusi Logistik Berukuran Raksasa',
    category: 'gudang',
    location: 'Cikarang, Jawa Barat',
    area: '24.000 m²',
    year: '2024',
    value: 'Rp 72,0 Miliar',
    duration: '180 Hari Kerja',
    scope: ['Superflat Floor K-400 Floor Hardener', 'Pneumatic Dock Levelers', 'Fire Sprinkler ESFR', 'LED Auto Induction'],
    description: 'Mega proyek kompleks pergudangan logistik modern yang mencakup 24 loading docks, sistem pemadam otomatis ESFR, dan lantai beton bebas retak.',
    image: '/assets/images/portfolio_warehouse_1781960598980.jpg'
  },
  {
    id: 'proj-10',
    name: 'Pabrik Perakitan Komponen Elektronik Presisi',
    category: 'pabrik',
    location: 'Batam, Kepulauan Riau',
    area: '9.600 m²',
    year: '2023',
    value: 'Rp 48,0 Miliar',
    duration: '160 Hari Kerja',
    scope: ['ESD Anti-Static Flooring', 'AHU Temperature-Controlled', 'Dustless Gyp Ceiling', 'Sound Isolation Double Wall'],
    description: 'Pembangunan pabrik suku cadang elektronik presisi dengan kontrol kelembaban (RH) di bawah 50%, teknologi anti debu, dan perlindungan muatan elektrostatik.',
    image: '/assets/images/portfolio_factory_1781960613780.jpg'
  },
  {
    id: 'proj-11',
    name: 'Pembangunan Canopy Industri & Loading Dock Baru',
    category: 'st_baja',
    location: 'Surabaya, Jawa Timur',
    area: '3.200 m²',
    year: '2024',
    value: 'Rp 7,9 Miliar',
    duration: '50 Hari Kerja',
    scope: ['Cantilever Steel Column', 'Zincalume Roofing with Sky Light', 'Drainage Runoff Box', 'Heavy Duty Concrete Ramp'],
    description: 'Penambahan kanopi baja raksasa tipe kantilever untuk proteksi proses muat barang dari cuaca ekstrem, lengkap dengan apron beton bertulang mikro.',
    image: '/assets/images/steel_structure_1781960629051.jpg'
  },
  {
    id: 'proj-12',
    name: 'Retrofitting & Perluasan Pabrik Kertas Industri',
    category: 'renovasi',
    location: 'Purwakarta, Jawa Barat',
    area: '6.800 m²',
    year: '2023',
    value: 'Rp 22,4 Miliar',
    duration: '100 Hari Kerja',
    scope: ['Heavy Column Underpinning', 'H-Beam Truss Roof Extension', 'Concrete Slab Leveling', 'High Bay LED Lighting'],
    description: 'Pekerjaan sipil rumit mencakup pemindahan sistem pondasi eksisting untuk peletakan mesin baru berbobot 300 ton tanpa mengganggu proses kontinyu mesin utama.',
    image: '/assets/images/project_docs_1781960660464.jpg'
  }
];

// 4 Main Business Capabilities & Services
export const SERVICES: Service[] = [
  {
    id: 'srv-gudang',
    title: 'Konstruksi Gudang',
    category: 'gudang',
    description: 'Pembangunan pergudangan dengan layout efektif yang dioptimalkan untuk sirkulasi logistik cepat, kekuatan lantai tinggi, dan ketahanan jangka panjang.',
    features: ['Gudang Logistik Modern', 'Distribution Center & Gudang Transit', 'Cold Storage (Fasilitas Suhu Dingin)', 'Gudang Industri Manufaktur'],
    subServices: [
      { title: 'Superflat Floor Class FM2', desc: 'Lantai beton presisi tinggi anti retak dengan kapasitas beban hingga 8 ton/m² untuk sirkulasi optimal forklift.' },
      { title: 'Sistem Dermaga Muat (Loading Docks)', desc: 'Persiapan struktur dock leveler pneumatik, bumper karet pelindung, dan pintu gulung cepat (rapid doors).' }
    ]
  },
  {
    id: 'srv-pabrik',
    title: 'Konstruksi Pabrik',
    category: 'pabrik',
    description: 'Pembangunan gedung pabrik berspesifikasi teknis presisi untuk menunjang jalur produksi manufaktur dan lingkungan kerja berstandar K3.',
    features: ['Pabrik Manufaktur Berat/Ringan', 'Pabrik Makanan & Minuman Higienis', 'Pabrik Kimia & Farmasi khusus', 'Workshop Produksi & Assembly Line'],
    subServices: [
      { title: 'Sirkulasi AHU & Cleanroom', desc: 'Instalasi partisi modular higienis dengan pengaturan suhu, kelembaban, dan partikel debu sesuai GMP.' },
      { title: 'Instalasi Crane Runway', desc: 'Desain matang untuk balok perlintasan overhead crane berkemampuan angkut muatan berat hingga Puluhan Ton.' }
    ]
  },
  {
    id: 'srv-baja',
    title: 'Struktur Baja Besar',
    category: 'st_baja',
    description: 'Pabrikasi dan perakitan struktur baja portal rangka (portal frame) serta truss berskala besar dengan pengerjaan presisi millimeter.',
    features: ['Heavy Steel Structure Fabrications', 'Portal Frame Bentang Lebar', 'Kanopi Industri & Loading Bays', 'Lantai Mezzanine Struktur Baja'],
    subServices: [
      { title: 'Material WF & H-Beam Standar SNI', desc: 'Menggunakan baja bersertifikat resmi, pengerjaan las bersertifikasi WPS, dan proteksi cat anti karat tahan sulfat.' },
      { title: 'Perhitungan Engineering ETABS', desc: 'Seluruh struktur dihitung dengan software rekayasa sipil modern agar aman dari gempa bumi dan beban angin kencang.' }
    ]
  },
  {
    id: 'srv-renovasi',
    title: 'Renovasi & Perluasan Industri',
    category: 'renovasi',
    description: 'Layanan retrofit, penguatan struktur bangunan tua, dan pelebaran kapasitas pabrik tanpa menghentikan sirkulasi operasional aktif.',
    features: ['Renovasi Gudang & Atap Lama', 'Perluasan Bangunan Pabrik Berjalan', 'Retrofitting & Penguatan Kolom', 'Peningkatan Kapasitas Slab Lantai'],
    subServices: [
      { title: 'Pengerjaan Tanpa Henti Operasional', desc: 'Manajemen proyek ketat untuk menjamin area pabrik tetap bekerja steril sementara konstruksi berjalan di titik tertentu.' },
      { title: 'Penyelamatan Pondasi (Retrofit)', desc: 'Pengaplikasian serat karbon (FRP Wrapping) atau struktur jaket kolom beton bertulang untuk meningkatkan kapasitas beban.' }
    ]
  }
];

// Technical Capabilities Table Data
export const TECHNICAL_SPECS: TechnicalSpec[] = [
  {
    item: 'Struktur Baja Utama',
    standardSpec: 'WF-300 s/d WF-600 & H-Beam Import/Lokal',
    materialGrade: 'ASTM A36 / JIS G3101 SS400 (SNI)',
    benefits: 'Bentang lebar maksimum bebas tiang tengah, instalasi super cepat.'
  },
  {
    item: 'Girts & Purlin (Rangka Gording)',
    standardSpec: 'Zee & C-Channel (CNP) Galvanis Zincalume',
    materialGrade: 'High Tensile Steel G-450 s/d G-550',
    benefits: 'Rasio kekuatan-berat tinggi, ketahanan superior terhadap karat pesisir.'
  },
  {
    item: 'Slab Lantai Beton (Floor Slab)',
    standardSpec: 'Tebal 150-250mm, Double Mesh Wiremesh, Superflat Floor',
    materialGrade: 'Mutu Beton Ready Mix K-350 / K-400 (F’c 30-35 MPa)',
    benefits: 'Mampu menahan beban lalu lintas forklift muatan berat s/d 8 Ton/m².'
  },
  {
    item: 'Atap Industri (Roofing System)',
    standardSpec: 'Zincalume Klip-Lok / Boltless Profile Tebal 0.45mm - 0.50mm',
    materialGrade: 'Almunium-Zinc Coating AZ-150 Premium',
    benefits: 'Bebas resiko kebocoran lubang baut, memantulkan panas radiasi matahari.'
  },
  {
    item: 'Dinding Modular Sekat',
    standardSpec: 'Sandwich Panel Polyurethane (PU) atau EPS tebal 50mm - 100mm',
    materialGrade: 'Food Grade Non-Toxic Coating',
    benefits: 'Insulasi thermal prima (cocok untuk Cold Storage & ruang steril BPOM).'
  },
  {
    item: 'Pelapisan Lantai (Coating)',
    standardSpec: 'Epoxy Paint Self-Leveling Tebal 1000 - 3000 Micron / Floor Hardener',
    materialGrade: 'Solvent-Free Chemical Resistant Coating',
    benefits: 'Permukaan licin, mengkilap, tahan benturan, anti debu, mudah dibersihkan.'
  },
  {
    item: 'Proteksi Kebakaran',
    standardSpec: 'Sistem Hydrant Box, Sprinkle ESFR, Fire Suppression Gas FM200',
    materialGrade: 'Standar NFPA & Damkar Indonesia',
    benefits: 'Keamanan aset tingkat tinggi, menurunkan premi asuransi korporasi.'
  },
  {
    item: 'Sistem Kelistrikan (M&E)',
    standardSpec: 'Panel MDP/SDP, Kabel Supreme/Kabelmetal NyFGBY, Lampu Highbay LED',
    materialGrade: 'Standar PUIL & Sertifikasi SLO',
    benefits: 'Keamanan beban sirkuit besar, bebas resiko korsleting arus pendek industri.'
  }
];

// Project Execution Methodology (1 to 8 steps)
export const WORK_PROCESSES: WorkProcess[] = [
  {
    step: 1,
    title: 'Konsultasi Teknis Gratis',
    desc: 'Diskusi awal di kantor atau via virtual meeting untuk memetakan detail kebutuhan fungsional bangunan Anda, rencana anggaran tapak, dan kualifikasi spesifikasi material.'
  },
  {
    step: 2,
    title: 'Survey Lokasi & Topografi',
    desc: 'Tim engineer berbekal alat total station melakukan pengukuran koordinat, analisis kontur tanah, mengecek aksesibilitas logistik, serta tes kekerasan tanah (Sondir/SPT).'
  },
  {
    step: 3,
    title: 'Engineering Design (2D & 3D)',
    desc: 'Penyusunan gambar perencanaan denah tata letak, visualisasi rendering 3D sirkulasi, gambar struktur baja, detail M&E, serta model simulasi pembebanan struktur.'
  },
  {
    step: 4,
    title: 'Estimasi Biaya & RAB Transparan',
    desc: 'Penerbitan Rencana Anggaran Biaya (RAB) yang sangat detil item-per-item, volume riil, dan pilihan spesifikasi material tanpa adanya biaya siluman atau tersembunyi.'
  },
  {
    step: 5,
    title: 'Penandatanganan Kontrak Kerja',
    desc: 'Penyusunan draft SPK/Kontrak Kerja berlandaskan hukum yang mengatur hak, kewajiban, metode pembayaran bertahap, garansi konstruksi, dan garansi kebocoran.'
  },
  {
    step: 6,
    title: 'Pelaksanaan Konstruksi Sipil',
    desc: 'Mobilisasi alat berat, fabrikasi struktur baja di workshop kami, pengerjaan pondasi tanah, perakitan kolom baja, pengerjaan pelat lantai, hingga atap secara presisi.'
  },
  {
    step: 7,
    title: 'Quality Control & Uji Statis',
    desc: 'Inspeksi kualitas detail pada cor kelurusan kolom, ultrasonic test pada sambungan las baja, uji slump beton ready mix, uji air limpasan atap, serta inspeksi K3 harian.'
  },
  {
    step: 8,
    title: 'Serah Terima Pertama (ST-1) & Garansi',
    desc: 'Pengecekan akhir bersama klien, pembersihan lahan (cleaning up), serah terima kunci & sertifikat uji coba kelayakan sistem, dilanjutkan masa retensi garansi pemeliharaan.'
  }
];

// Testimonials details
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Bpk. Hendra Wijaya',
    position: 'Direktur Operasional',
    company: 'PT Global Logistics Center',
    text: 'Sangat puas dengan pengerjaan lantai Superflat FM2 oleh KaryaMandiri. Forklift berkecepatan tinggi kami dapat melaju dengan sangat stabil di racking 12 meter tanpa guncangan sama sekali.',
    project: 'Pembangunan Gudang Logistik Multi-User (12.500 m²)',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Ir. Rudy Hermawan',
    position: 'Project Director',
    company: 'PT Autoparts Manufacturing Indonesia',
    text: 'Komitmen K3 mandor dan seluruh teknisi KaryaMandiri sangat luar biasa. Proyek selesai 10 hari lebih cepat dari jadwal kontrak, zero-accident, dan hasil audit kekuatan struktur baja sangat memuaskan.',
    project: 'Pabrik Manufaktur Otomotif & Perakitan (8.200 m²)',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Ibu Listya Anggraini',
    position: 'VP Supply Chain',
    company: 'PT Segar Utama Foodindo',
    text: 'Pembangunan cold storage kami memiliki tantangan suhu ekstrim. Namun KaryaMandiri memberikan solusi isolasi pondasi double-slab yang hebat. Biaya listrik pendingin kami hemat 15% dari estimasi awal.',
    project: 'Cold Storage Warehouse Logistik Makanan (3.800 m²)',
    rating: 5
  },
  {
    id: 'test-4',
    name: 'H. Achmad Shodiq',
    position: 'Owner & Komisaris',
    company: 'CV Logam Perkasa Cikarang',
    text: 'Pondasi portal frame KaryaMandiri sangat rapi. Struktur baja fabrikasi dipasang dengan sangat presisi. Saya merekomendasikan KaryaMandiri untuk semua pengusaha metalurgi yang butuh workshop berat.',
    project: 'Konstruksi Heavy Duty Baja Portal Frame (4.500 m²)',
    rating: 5
  },
  {
    id: 'test-5',
    name: 'Mr. Kenji Takahashi',
    position: 'Technical Supervisor',
    company: 'PT Precision Optic Indonesia (Batam)',
    text: 'Standard cleanroom ISO Class 7 and ESD floor yang diaplikasikan KaryaMandiri melampaui ekspektasi engineering kami di Tokyo. Ruangan benar-benar bebas debu konduktif dan suhu terkontrol stabil.',
    project: 'Pabrik Perakitan Komponen Elektronik Presisi (9.600 m²)',
    rating: 5
  },
  {
    id: 'test-6',
    name: 'Bpk. Aris Munandar',
    position: 'Kepala Divisi Sarpras',
    company: 'PT Sumber Kimia Indonesia',
    text: 'Proses pelapisan lantai epoxy tahan asam dikerjakan dengan alat modern dan inspeksi tebal mikrometer yang transparan. Legalitas lengkap KaryaMandiri mempermudah proses audit AMDAL kami.',
    project: 'Fasilitas Pabrik Kimia & Gudang Kimia (5.200 m²)',
    rating: 5
  },
  {
    id: 'test-7',
    name: 'Ibu Maria Natalia',
    position: 'Estate Manager',
    company: 'Surabaya Industrial Zone (SIER)',
    text: 'Pengerjaan kanopi loading dock bentang cantilever diselesaikan KaryaMandiri tepat waktu tanpa pernah menghalangi truk pengirim yang tiap hari keluar masuk zona perimeter utama kami.',
    project: 'Canopy Industri & Loading Dock Baru (3.200 m²)',
    rating: 5
  },
  {
    id: 'test-8',
    name: 'Bpk. Taufik Hidayat',
    position: 'General Manager',
    company: 'PT Sentra Packindo Purwakarta',
    text: 'Melakukan penambahan kolom underpinning struktur beton berdekatan dengan mesin produksi yang bergetar ekstrim adalah tugas sulit. KaryaMandiri menyelesaikannya dengan kalkulasi detail dan aman.',
    project: 'Retrofitting & Perluasan Pabrik Kertas Industri (6.800 m²)',
    rating: 5
  }
];

// Rich technical FAQ answer list
export const FAQS: FAQItem[] = [
  {
    question: 'Berapa biaya rata-rata pembangunan gudang atau pabrik per m²?',
    answer: 'Biaya konstruksi bervariasi bergantung pada spesifikasi tanah awal, beban guna lantai, bentang struktur baja, dan pilihan finishing. Umumnya, biaya berkisaran antara Rp 3.500.000 hingga Rp 4.800.000 per m² untuk gudang standar baja WF (di luar pondasi khusus) dan Rp 4.500.000 hingga Rp 6.500.050 per m² untuk bangunan pabrik manufaktur lengkap finishing. Silakan konsultasi detail dengan kami untuk mendapatkan estimasi RAB yang akurat.'
  },
  {
    question: 'Berapa lama waktu pengerjaan konstruksi gudang standar berukuran 3.000 m²?',
    answer: 'Gudang bertipe baja WF standar ukuran 3.000 m² dengan kondisi tanah padat umumnya membutuhkan durasi pengerjaan 90 hingga 110 hari kerja. Pengerjaan tercepat berada pada tahap perakitan (erection) struktur baja utama yang memakan waktu sekitar 15-20 hari berkat sistem pre-fabricated baja di workshop modern kami.'
  },
  {
    question: 'Apakah KaryaMandiri melayani proyek konstruksi di seluruh Indonesia?',
    answer: 'Ya, kami melayani proyek pembangunan gudang, pabrik, dan instalasi struktur baja di seluruh kawasan Kepulauan Indonesia, terutama di koridor utama kawasan industri Jabodetabek, Jawa Barat, Jawa Tengah, Jawa Timur, Sumatera, Kalimantan, dan Sulawesi.'
  },
  {
    question: 'Apakah KaryaMandiri menyediakan gambar desain teknik (DED) lengkap dan perhitungan struktur sipil resmi?',
    answer: 'Tentu. Tim in-house Engineering kami menyiapkan Detailed Engineering Design (DED) yang komprehensif, meliputi analisis struktur 3D (ETABS/SAP2000), gambar kerja sipil arsitektur, gambar sambungan fabrikasi Shop-Drawing, detail mechanical/electrical/plumbing (MEP), serta cetakan model visual 3D presentasi.'
  },
  {
    question: 'Bagaimana status legalitas dan dokumen hukum PT KaryaMandiri?',
    answer: 'Hukum entitas kami sangat lengkap dan sah. Kami memiliki Akta Pendirian resmi, Surat Keputusan Kemenkumham, NIB (Nomor Induk Berusaha), NPWP Korporasi, Sertifikat Badan Usaha (SBU) klasifikasi Konstruksi Bangunan Gedung Industri, serta sertifikasi keselamatan kerja (K3) dan lisensi kepatuhan ISO 9001 (Kualitas), ISO 14001 (Lingkungan), dan ISO 45001 (Kesehatan Kerja).'
  },
  {
    question: 'Apakah KaryaMandiri memiliki program sertifikasi keselamatan kerja K3 sendiri di lapangan?',
    answer: 'Keselamatan adalah pilar mutlak kami. Setiap proyek KaryaMandiri dipimpin oleh Petugas Safety K3 bersertifikat Kemnaker RI. Kami melaksanakan Toolbox Meeting harian, wajib menggunakan Alat Pelindung Diri (APD) standar level baja, melengkapi lokasi kerja dengan Rambu Safety visual, serta memiliki catatan prestasi Zero Accident.'
  },
  {
    question: 'Apa jenis pondasi tanah yang biasa digunakan jika tanah di lokasi kami tergolong lunak?',
    answer: 'Sebelum mendesain pondasi, kami mensyaratkan soil-test (Sondir/Standard Penetration Test). Jika lapisan tanah keras berjarak cukup dalam, kami merekomendasikan pondasi tiang pancang beton bulat (Spun Pile) atau pondasi Bore Pile berdiameter 300mm - 600mm untuk mengunci beban sasis utama bangunan langsung ke batuan dasar.'
  },
  {
    question: 'Apakah material baja yang dipakai KaryaMandiri bersertifikat pabrik resmi (Mill Certificate)?',
    answer: 'Ya. Kami berkomitmen 100% menggunakan baja bersertifikat standar nasional (SNI) yang dilengkapi Mill Certificate pabrikan resmi (seperti Krakatau Steel, Gunung Garuda, dll). Kami sama sekali tidak menoleransi penggunaan baja non-homolog atau baja banci demi keselamatan aset bernilai tinggi Anda.'
  },
  {
    question: 'Bagaimana sistem pembayaran dan jaminan garansi proyek di KaryaMandiri?',
    answer: 'Kami menerapkan termin pembayaran berantai berbasis kemajuan fisik lapangan (Progress Milestone Payment) dengan uang muka ringan (Down Payment), disusul termin regular 30%, 60%, 90%, dan 5% retensi jaminan pemeliharaan penahanan. Garansi tertulis kami mencakup garansi kebocoran atap selama 1 tahun penuh, dan garansi integritas struktur utama hingga 10 tahun.'
  },
  {
    question: 'Bagaimana cara memulai konsultasi awal atau meminta penawaran harga (RFQ)?',
    answer: 'Cara paling cepat dan mudah adalah mengklik tombol "Konsultasi Proyek" atau "Minta Penawaran Harga" di website ini. Anda akan langsung tersambung via chat WhatsApp interaktif dengan Estimator Profesional kami (+62 858-4844-4419) untuk merinci rancang bangun yang diinginkan.'
  }
];
