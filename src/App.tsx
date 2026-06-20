import { useState, useEffect } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  HardHat, 
  Clock, 
  Coins, 
  Users, 
  Wrench, 
  Truck, 
  Warehouse, 
  Flame, 
  Zap, 
  Award, 
  Compass, 
  HelpCircle, 
  Phone, 
  ArrowRight, 
  Search, 
  Calculator, 
  Calendar, 
  Maximize2, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Menu, 
  X, 
  Briefcase,
  Layers,
  MapPin,
  Check,
  AlertTriangle,
  FlameKindling,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PROJECTS, 
  SERVICES, 
  TECHNICAL_SPECS, 
  WORK_PROCESSES, 
  TESTIMONIALS, 
  FAQS,
  Project,
  Service
} from './data';

export default function App() {
  const WHATSAPP_NUMBER = '+6285848444419';
  const WHATSAPP_LINK = 'https://wa.me/6285848444419';

  // Navigation and active states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'semua' | 'gudang' | 'pabrik' | 'st_baja' | 'renovasi'>('semua');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState<string>('srv-gudang');

  // Interactive RFQ / Cost Estimator Calculator State
  const [calcLength, setCalcLength] = useState<number>(50);
  const [calcWidth, setCalcWidth] = useState<number>(30);
  const [calcType, setCalcType] = useState<'gudang' | 'pabrik' | 'baja'>('gudang');
  const [calcQuality, setCalcQuality] = useState<'standar' | 'medium' | 'premium'>('medium');
  const [calcFloorLoad, setCalcFloorLoad] = useState<number>(5); // ton/m2
  const [calcResult, setCalcResult] = useState<{ min: number; max: number; perSqm: number }>({ min: 0, max: 0, perSqm: 0 });

  // Legalities Interactive State
  const [selectedLegalDoc, setSelectedLegalDoc] = useState<string | null>(null);

  // Schema list for legal docs
  const legalDocs = [
    { id: 'nib', code: 'NIB-912000458129', name: 'Nomor Induk Berusaha (NIB)', issuer: 'Kementerian Investasi / BKPM RI', year: '2021', scope: 'Klasifikasi Konstruksi Gedung Industri & Sipil Besertifikat', status: 'Aktif & Terverifikasi OSS RBA' },
    { id: 'npwp', code: 'NPWP-41.218.495.2-432.000', name: 'NPWP Korporasi Pajak', issuer: 'Direktorat Jenderal Pajak RI', year: '2020', scope: 'Wajib Pajak Badan Tertib Pelaporan & Bebas Tunggakan', status: 'Valid - Surat Keterangan Fiskal (SKF)' },
    { id: 'sbu', code: 'SBU-0145892/BG003/AL/2022', name: 'Sertifikat Badan Usaha (SBU)', issuer: 'Lembaga Pengembangan Jasa Konstruksi (LPJK)', year: '2022', scope: 'BG003 (Pembangunan Gedung Industri & Pabrik Bentang Lebar)', status: 'Registrasi Resmi Terdaftar KemenPUPR' },
    { id: 'akta', code: 'Akta No. 24, Notaris S. Amri, SH', name: 'Akta Pendirian Perusahaan', issuer: 'Notaris SK Kemenkumham RI No. AHU-001248.AH.01.01', year: '2020', scope: 'Pendirian Perseroan Terbatas Kontraktor Utama Sipil Baja', status: 'Pengesahan Lembaran Negara Lengkap' },
    { id: 'k3-cert', code: 'SIO-K3/8192/RE/MINISTR', name: 'Sertifikasi K3 Lapangan', issuer: 'Kementerian Ketenagakerjaan RI (Kemnaker)', year: '2023', scope: 'Ahli K3 Konstruksi Madya & Supervisor Utama Lapangan', status: 'Sertifikat Kompetensi Pemimpin Proyek K3' },
    { id: 'iso9001', code: 'ISO-9001:2015 QMS/1042', name: 'Sertifikat ISO 9001 (Kualitas)', issuer: 'URS International Certifications', year: '2022', scope: 'Sistem Manajemen Mutu Jasa Rancang Bangun EPC Pabrik', status: 'Sertifikasi Internasional Mutu Terjaga' },
    { id: 'iso14001', code: 'ISO-14001:2015 EMS/2011', name: 'Sertifikat ISO 14001 (Lingkungan)', issuer: 'URS International Certifications', year: '2022', scope: 'Manajemen Dampak Lingkungan, Limbah Industri, Limbah B3 Cair', status: 'Sertifikasi Internasional Hijau Ramah Lingkungan' },
    { id: 'iso45001', code: 'ISO-45001:2018 OHSMS/3394', name: 'Sertifikat ISO 45001 (Kesehatan Kerja)', issuer: 'URS International Certifications', year: '2022', scope: 'Kesehatan & Keselamatan Lapangan Konstruksi Baja WF', status: 'Sertifikasi Internasional Zero Accident Standard' },
  ];

  // Calculate costs automatically based on state change
  useEffect(() => {
    const area = calcLength * calcWidth;
    let basePricePerSqm = 3500000; // Base Gudang Standar

    if (calcType === 'pabrik') {
      basePricePerSqm = 4600000;
    } else if (calcType === 'baja') {
      basePricePerSqm = 3900000;
    }

    // Quality multiplier
    if (calcQuality === 'medium') {
      basePricePerSqm *= 1.15;
    } else if (calcQuality === 'premium') {
      basePricePerSqm *= 1.35;
    }

    // Add load factor
    if (calcFloorLoad > 5) {
      basePricePerSqm += (calcFloorLoad - 5) * 150000;
    } else if (calcFloorLoad < 5) {
      basePricePerSqm -= (5 - calcFloorLoad) * 80000;
    }

    const calculatedTotal = area * basePricePerSqm;
    // Standard deviations/estimates range +/- 8%
    const minEstimate = Math.round((calculatedTotal * 0.92) / 1000000) * 1000000;
    const maxEstimate = Math.round((calculatedTotal * 1.08) / 1000000) * 1000000;
    const avgPerSqm = Math.round((calculatedTotal / area) / 1000) * 1000;

    setCalcResult({
      min: minEstimate,
      max: maxEstimate,
      perSqm: avgPerSqm
    });
  }, [calcLength, calcWidth, calcType, calcQuality, calcFloorLoad]);

  // Trigger custom RFQ whatsapp link
  const handleRequestQuote = () => {
    const area = calcLength * calcWidth;
    const textMessage = `Halo Estimator KaryaMandiri, saya tertarik untuk membangun fasilitas industri dengan perhitungan awal estimasi kalkulator di website:\n\n- Tipe Bangunan: ${calcType.toUpperCase()}\n- Kualitas Spesifikasi: ${calcQuality.toUpperCase()}\n- Ukuran: L ${calcLength}m x W ${calcWidth}m (${area.toLocaleString()} m²)\n- Beban Guna Lantai: ${calcFloorLoad} Ton/m²\n- Perkiraan Kasar Budget: Rp ${calcResult.min.toLocaleString('id-ID')} s/d Rp ${calcResult.max.toLocaleString('id-ID')}\n\nMohon jadwalkan konsultasi proyek rincian RAB resmi dan survey lokasi. Terima kasih.`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(textMessage)}`, '_blank');
  };

  // Quick whatsapp trigger for specific dynamic messages
  const handleWhatsAppConsultation = (topic: string) => {
    const textMessage = `Halo KaryaMandiri, saya ingin berkonsultasi mengenai topik: "${topic}". Mohon informasi teknis, waktu pengerjaan dan estimasi biayanya.`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(textMessage)}`, '_blank');
  };

  // Quick general WhatsApp consultation
  const handleGeneralConsultation = () => {
    const textMessage = `Halo KaryaMandiri, saat ini kami sedang berencana membangun/merenovasi area industri dan ingin melakukan konsultasi proyek gratis. Mohon hubungi tim teknik kami kembali.`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(textMessage)}`, '_blank');
  };

  // Filter projects by active tab and search query
  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = activeTab === 'semua' || project.category === activeTab;
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.scope.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Toggle index function
  const toggleFaq = (index: number) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  return (
    <div className="font-sans antialiased min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-600 selection:text-white">
      
      {/* EXTREMELY POLISHED HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-[100] bg-brand-950 text-white shadow-xl border-b border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex items-center space-x-3">
              <div className="bg-brand-600 p-2.5 rounded-lg border border-brand-400/30 flex items-center justify-center shadow-md shadow-brand-500/20">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-2xl tracking-tight block text-white leading-none">KaryaMandiri</span>
                <span className="text-[10px] uppercase tracking-widest font-mono text-brand-300 font-semibold mt-1 block">Industrial Contractor & EPC</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              <a href="#tentang" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Tentang Kami</a>
              <a href="#layanan" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Layanan</a>
              <a href="#legalitas" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Sertifikasi & Legalitas</a>
              <a href="#kemampuan-teknis" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Spesifikasi Teknis</a>
              <a href="#portofolio" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Portofolio</a>
              <a href="#proses-kerja" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Proses Kerja</a>
              <a href="#k3-qc" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">Standar K3 & QC</a>
              <a href="#faq" className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-brand-900 transition-all">FAQ</a>
            </nav>

            {/* Header Right Action */}
            <div className="hidden lg:flex items-center space-x-3">
              <div className="text-right mr-2">
                <span className="text-[10px] block font-mono text-brand-300">HUBUNGI TIM TEKNIK</span>
                <span className="font-semibold text-sm text-emerald-400 block">+62 858-4844-4419</span>
              </div>
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-emerald-700/20 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
                id="cta-nav-whatsapp"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Konsultasi Proyek</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-brand-200 hover:text-white hover:bg-brand-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-brand-950 border-t border-brand-900"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
                <a href="#tentang" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Tentang Kami</a>
                <a href="#layanan" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Layanan</a>
                <a href="#legalitas" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Sertifikasi & Legalitas</a>
                <a href="#kemampuan-teknis" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Spesifikasi Teknis</a>
                <a href="#portofolio" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Portofolio</a>
                <a href="#proses-kerja" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Proses Kerja</a>
                <a href="#k3-qc" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">Standar K3 & QC</a>
                <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium rounded-md text-slate-200 hover:text-white hover:bg-brand-900">FAQ</a>
                <div className="pt-4 mt-4 border-t border-brand-900 flex flex-col space-y-3">
                  <div className="text-center">
                    <span className="text-[10px] block font-mono text-brand-300">HUBUNGI KAMI DI WHATSAPP</span>
                    <span className="font-semibold text-base text-emerald-400">+62 858-4844-4419</span>
                  </div>
                  <a 
                    href={WHATSAPP_LINK} 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg text-center font-bold flex items-center justify-center space-x-2 shadow"
                  >
                    <Phone className="w-5 h-5 fill-white" />
                    <span>Chat WhatsApp Sekarang</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1. HERO SECTION (HIGH CONFLICT & INDUSTRIAL MODERN STYLING) */}
      <section className="relative overflow-hidden bg-brand-950 text-white min-h-[90vh] flex items-center py-16 md:py-24">
        {/* Real Dynamic Background with Generated Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/images/hero_construction_1781960567694.jpg" 
            alt="Massive modern industrial warehouse under construction" 
            className="w-full h-full object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          {/* Custom overlays for tech look */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent"></div>
          <div className="absolute inset-y-0 right-0 w-1/3 bg-grid-slate-100/[0.03] hidden lg:block"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-brand-800/60 border border-brand-500/40 px-3.5 py-1.5 rounded-full text-brand-300 text-xs font-mono select-none">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span>General Contractor, Structural Steel & EPC Specialist</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-white tracking-tight leading-none">
              Konstruksi Gudang & Pabrik <span className="text-brand-400">Profesional</span> dengan Standar Industri
            </h1>
            
            <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
              KaryaMandiri melayani pembangunan gudang, pabrik, workshop, hanggar, dan bangunan industri dengan perencanaan matang, tenaga berpengalaman, dan spesifikasi konstruksi yang terukur.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={handleGeneralConsultation}
                className="bg-brand-500 hover:bg-brand-400 text-brand-950 font-bold px-8 py-4 rounded-lg shadow-lg shadow-brand-500/15 flex items-center space-x-3 transition-all transform hover:-translate-y-0.5 inline-block group"
              >
                <span>Konsultasi Proyek</span>
                <ArrowRight className="w-5 h-5 text-brand-950 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a 
                href="#portofolio"
                className="border border-slate-500/60 hover:border-white hover:bg-white/5 text-white font-semibold px-8 py-4 rounded-lg flex items-center justify-center space-x-2 transition-all"
              >
                <span>Lihat Portofolio (12)</span>
              </a>
            </div>

            {/* Key statistics row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 md:pt-12 border-t border-brand-800/60 max-w-3xl">
              <div className="p-3 bg-brand-900/30 border border-brand-800/40 rounded-lg">
                <span className="block font-display font-bold text-2xl lg:text-3xl text-brand-400">100+</span>
                <span className="text-xs text-slate-400 font-medium">Proyek Selesai</span>
              </div>
              <div className="p-3 bg-brand-900/30 border border-brand-800/40 rounded-lg">
                <span className="block font-display font-bold text-2xl lg:text-3xl text-brand-400">100%</span>
                <span className="text-xs text-slate-400 font-medium">Tim Berpengalaman</span>
              </div>
              <div className="p-3 bg-brand-900/30 border border-brand-800/40 rounded-lg">
                <span className="block font-display font-bold text-2xl lg:text-3xl text-brand-400">ON TIME</span>
                <span className="text-xs text-slate-400 font-medium">Pasti Tepat Waktu</span>
              </div>
              <div className="p-3 bg-brand-900/30 border border-brand-800/40 rounded-lg">
                <span className="block font-display font-bold text-2xl lg:text-3xl text-brand-400">K3 MADYA</span>
                <span className="text-xs text-slate-400 font-medium">Standar K3 Nasional</span>
              </div>
            </div>
          </div>

          {/* Interactive Cost Estimator (Highly Interactive Design to engage target market) */}
          <div className="lg:col-span-5 relative z-10 w-full" id="estimator">
            <div className="bg-brand-900/80 backdrop-blur-md rounded-2xl p-6 border border-brand-700/60 shadow-2xl">
              <div className="flex items-center space-x-2 mb-4 border-b border-brand-700/50 pb-3">
                <div className="bg-brand-500/20 p-2 rounded-lg">
                  <Calculator className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-white">Estimator Rencana Budget</h3>
                  <p className="text-[10px] text-slate-400">Kalkulasi kasaran material & struktur sipil</p>
                </div>
              </div>

              {/* Calculator Form */}
              <div className="space-y-4 text-left">
                {/* Building Type Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider font-mono">TIPE BANGUNAN</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => setCalcType('gudang')}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${calcType === 'gudang' ? 'bg-brand-500 text-brand-950 border-brand-500' : 'bg-brand-950/40 text-slate-300 border-brand-700/80 hover:bg-brand-800/50'}`}
                    >
                      Gudang WF
                    </button>
                    <button 
                      onClick={() => setCalcType('pabrik')}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${calcType === 'pabrik' ? 'bg-brand-500 text-brand-950 border-brand-500' : 'bg-brand-950/40 text-slate-300 border-brand-700/80 hover:bg-brand-800/50'}`}
                    >
                      Pabrik
                    </button>
                    <button 
                      onClick={() => setCalcType('baja')}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${calcType === 'baja' ? 'bg-brand-500 text-brand-950 border-brand-500' : 'bg-brand-950/40 text-slate-300 border-brand-700/80 hover:bg-brand-800/50'}`}
                    >
                      Rangka Baja
                    </button>
                  </div>
                </div>

                {/* Slider for dimensions */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-mono">
                      <span>PANJANG BANGUNAN</span>
                      <span className="font-bold text-brand-400">{calcLength} meter</span>
                    </div>
                    <input 
                      type="range" 
                      min="15" 
                      max="150" 
                      step="5"
                      value={calcLength} 
                      onChange={(e) => setCalcLength(parseInt(e.target.value))}
                      className="w-full accent-brand-500 h-1.5 bg-brand-950 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-mono">
                      <span>LEBAR BANGUNAN</span>
                      <span className="font-bold text-brand-400">{calcWidth} meter</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      step="5"
                      value={calcWidth} 
                      onChange={(e) => setCalcWidth(parseInt(e.target.value))}
                      className="w-full accent-brand-500 h-1.5 bg-brand-950 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Floor load slider */}
                <div>
                  <div className="flex justify-between text-xs text-slate-300 font-mono mb-1">
                    <span>BEBAN GUNA PLAN SLAB</span>
                    <span className="font-bold text-brand-400">{calcFloorLoad} Ton/m²</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="15" 
                    step="1"
                    value={calcFloorLoad} 
                    onChange={(e) => setCalcFloorLoad(parseInt(e.target.value))}
                    className="w-full accent-brand-500 h-1.5 bg-brand-950 rounded-lg cursor-pointer"
                  />
                  <span className="text-[10px] text-slate-400 block mt-1">Standar warehouse logistik umumnya 5 Ton/m².</span>
                </div>

                {/* Material Quality Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider font-mono">SPESIFIKASI MUTU MATERIAL</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => setCalcQuality('standar')}
                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${calcQuality === 'standar' ? 'bg-brand-500/10 text-brand-400 border-brand-500' : 'bg-brand-950/40 text-slate-400 border-brand-700/80 hover:bg-brand-800/40'}`}
                    >
                      Standar
                    </button>
                    <button 
                      onClick={() => setCalcQuality('medium')}
                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${calcQuality === 'medium' ? 'bg-brand-500/10 text-brand-400 border-brand-500' : 'bg-brand-950/40 text-slate-400 border-brand-700/80 hover:bg-brand-800/40'}`}
                    >
                      Karya Medium
                    </button>
                    <button 
                      onClick={() => setCalcQuality('premium')}
                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-all ${calcQuality === 'premium' ? 'bg-brand-500/10 text-brand-400 border-brand-500' : 'bg-brand-950/40 text-slate-400 border-brand-700/80 hover:bg-brand-800/40'}`}
                    >
                      High-End EPC
                    </button>
                  </div>
                </div>

                {/* Calculation Output Panel */}
                <div className="bg-brand-950/60 p-4 rounded-xl border border-brand-800/80 text-center space-y-2 mt-4">
                  <div className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">ESTIMASI RENTANG INVESTASI BIAYA</div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-yellow-400">
                    Rp {Math.floor(calcResult.min / 1000000000) === 0 ? `${(calcResult.min / 1000000).toLocaleString('id-ID')} Juta` : `${(calcResult.min / 1000000000).toFixed(1)}M`}
                    <span className="text-slate-400 leading-none text-xs font-medium mx-1.5">s/d</span>
                    Rp {Math.floor(calcResult.max / 1000000000) === 0 ? `${(calcResult.max / 1000000).toLocaleString('id-ID')} Juta` : `${(calcResult.max / 1000000000).toFixed(1)}M`}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-brand-800/60 pt-2 font-mono">
                    <span>LUAS BANGUNAN: {(calcLength * calcWidth).toLocaleString()} m²</span>
                    <span>~Rp {(calcResult.perSqm / 1000000).toFixed(2)} Juta/m²</span>
                  </div>
                </div>

                {/* CTA Action */}
                <button 
                  onClick={handleRequestQuote}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-emerald-950/30 transition-all flex items-center justify-center space-x-2 group-hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>Ajukan Penawaran Harga (RFQ) Resmi</span>
                </button>
                <span className="text-[9px] text-slate-444 text-center block text-slate-400/80">
                  *Kalkulasi di atas bersifat estimasi awal belum mencakup survey soil test (sondir).
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TENTANG PERUSAHAAN SECTION */}
      <section id="tentang" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* About text panel */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono">PROFIL PERUSAHAAN</div>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 tracking-tight leading-none">
                Membangun Infrastruktur Industri Dengan Komitmen Tanpa Syarat
              </h2>
              
              <div className="w-16 h-1 bg-brand-600 rounded"></div>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                KaryaMandiri adalah perusahaan kontraktor umum bertaraf nasional dengan spesialisasi utama rekayasabaja struktural bentang lebar dan EPC bangunan industri pabrik maupun gudang terintegrasi. Kami didirikan atas dasar integritas tinggi, komitmen pengiriman tepat waktu, serta pemenuhan standar rekayasa struktural bersertifikat.
              </p>

              {/* Grid bullet points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-brand-50 p-1.5 rounded text-brand-600 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Transparansi Biaya</h4>
                    <p className="text-xs text-slate-500">Estimasi RAB item-per-item sangat rinci, dijamin tanpa biaya tambahan tak terduga.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-brand-50 p-1.5 rounded text-brand-600 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Fokus Keselamatan Kerja</h4>
                    <p className="text-xs text-slate-500">Penerapan ketat kebijakan K3, pemantauan berkala dan tim safety bersertifikat harian.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-brand-50 p-1.5 rounded text-brand-600 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Komitmen Kualitas SNI</h4>
                    <p className="text-xs text-slate-500">Penggunaan material bersertifikasi resmi pabrikan (Mill Certificate asli).</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-brand-50 p-1.5 rounded text-brand-600 mt-0.5">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Manajemen Profesional</h4>
                    <p className="text-xs text-slate-500">Akses real-time update dokumentasi progress fisik berkala langsung ke WA Anda.</p>
                  </div>
                </div>
              </div>

              {/* Call to action within center */}
              <div className="pt-4 flex items-center space-x-4">
                <button 
                  onClick={() => handleWhatsAppConsultation('Profil KaryaMandiri dan Penjadwalan Meeting')}
                  className="bg-brand-950 hover:bg-brand-900 text-white font-bold px-6 py-3 rounded-lg text-sm transition-all"
                >
                  Hubungi Account Manager
                </button>
                <a href="#proses-kerja" className="text-brand-600 hover:text-brand-700 font-bold text-sm flex items-center space-x-1.5 group">
                  <span>Lihat Alur Kerja Kami</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Timeline of Company Milestones (Prestigious block) */}
            <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h3 className="font-display font-bold text-lg text-slate-900 mb-6 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-brand-600" />
                <span>Ringkasan Jejak Langkah & Struktur Pertumbuhan</span>
              </h3>

              <div className="relative border-l-2 border-brand-200 ml-4 pl-6 space-y-6 text-left">
                {/* Milestone 1 */}
                <div className="relative">
                  <div className="absolute -left-[32px] top-1.5 bg-brand-600 w-4.5 h-4.5 rounded-full border-4 border-white shadow-sm"></div>
                  <div>
                    <span className="inline-block bg-brand-100 text-brand-800 text-xs font-bold px-2 py-0.5 rounded font-mono mb-1.5">2020</span>
                    <h4 className="font-bold text-slate-900 text-sm">Pendirian Resmi PT KaryaMandiri</h4>
                    <p className="text-xs text-slate-500 mt-1">Beroperasi sebagai kontraktor spesialis pabrikasi baja WF ringan untuk gudang perorangan di wilayah Bekasi Barat.</p>
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="relative">
                  <div className="absolute -left-[32px] top-1.5 bg-brand-600 w-4.5 h-4.5 rounded-full border-4 border-white shadow-sm"></div>
                  <div>
                    <span className="inline-block bg-brand-100 text-brand-800 text-xs font-bold px-2 py-0.5 rounded font-mono mb-1.5">2021</span>
                    <h4 className="font-bold text-slate-900 text-sm">Akreditasi Klasifikasi Konstruksi Industri</h4>
                    <p className="text-xs text-slate-500 mt-1">Meraih Sertifikat Badan Usaha (SBU) BG003 resmi KemenPUPR, memungkinkannya menggarap gudang ekspor logistik besar hingga 5.000 m².</p>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="relative">
                  <div className="absolute -left-[32px] top-1.5 bg-brand-600 w-4.5 h-4.5 rounded-full border-4 border-white shadow-sm"></div>
                  <div>
                    <span className="inline-block bg-brand-100 text-brand-800 text-xs font-bold px-2 py-0.5 rounded font-mono mb-1.5">2022</span>
                    <h4 className="font-bold text-slate-900 text-sm">Ekspansi Internasional & ISO Compliant</h4>
                    <p className="text-xs text-slate-500 mt-1">Berhasil merampungkan sertifikasi ISO 9001 (Mutu), ISO 14001 (Lingkungan), dan ISO 45001 (Keselamatan K3). Memulai proyek pertamanya di Kawasan Industri Batam.</p>
                  </div>
                </div>

                {/* Milestone 4 */}
                <div className="relative">
                  <div className="absolute -left-[32px] top-1.5 bg-brand-600 w-4.5 h-4.5 rounded-full border-4 border-white shadow-sm"></div>
                  <div>
                    <span className="inline-block bg-brand-100 text-brand-800 text-xs font-bold px-2 py-0.5 rounded font-mono mb-1.5">2024</span>
                    <h4 className="font-bold text-slate-900 text-sm">Pencapaian 100+ Proyek Nasional</h4>
                    <p className="text-xs text-slate-500 mt-1">Sukses menyelesaikan proyek mega logistik multi-user 24.000 m² di Cikarang serta meluncurkan divisi EPC terpadu untuk pabrik kimia & cold storage.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. LEGALITAS & DOKUMEN PERUSAHAAN (SANGAT MENONJOL SECTION) */}
      <section id="legalitas" className="py-20 bg-brand-950 text-white relative overflow-hidden">
        {/* Background deco */}
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="/assets/images/legal_documents_1781960584036.jpg" 
            alt="Corporate legal documents certificates background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-400 font-mono mb-2">INTEGRITAS & KEPATUHAN HUKUM</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Legalitas & Dokumen Resmi Perusahaan
          </h2>
          <p className="text-slate-300 text-base max-w-3xl mx-auto mt-3">
            Sebelum menaruh miliaran rupiah investasi bangunan Anda, verifikasi keandalan izin hukum kami. Seluruh dokumen di bawah ini valid, aktif, dan dapat diaudit demi keamanan asuransi dan kepastian hukum proyek Anda.
          </p>

          <div className="w-24 h-1 bg-brand-500 mx-auto mt-6 mb-12 rounded"></div>

          {/* Grid Layout containing executive certificates image and legal details interactive grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
            
            {/* Visual credential banner (Generated image display card) */}
            <div className="lg:col-span-5 bg-brand-900/60 rounded-2xl p-6 border border-brand-700/60 flex flex-col justify-between shadow-2xl relative">
              <div className="space-y-4">
                <div className="h-48 md:h-64 rounded-lg overflow-hidden border border-brand-700/50">
                  <img 
                    src="/assets/images/legal_documents_1781960584036.jpg" 
                    alt="PT KaryaMandiri Legal Corporate Documents Display" 
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 text-xs px-3 py-1.5 rounded-full border border-emerald-500/20 font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SISTEM INTEGRASI LEGALITAS KARYAMANDIRI</span>
                </div>
                <h3 className="font-display font-bold text-xl text-white">Sudah Terdaftar OSS RBA & KemenPUPR</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Kami sepenuhnya memenuhi syarat administrasi sebagai penyedia jasa konstruksi kelas menengah-besar (EPC). Kami menjamin transparansi akuntansi pajak, uji analisis dampak lingkungan (AMDAL), serta ketenagakerjaan BPJS konstruksi pendukung.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-brand-800/80">
                <button 
                  onClick={() => handleWhatsAppConsultation('Verifikasi nomor Dokumen Legalitas PT KaryaMandiri')}
                  className="w-full bg-brand-500 hover:bg-brand-400 text-brand-950 font-bold py-3.5 rounded-xl text-center text-xs flex items-center justify-center space-x-2 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>Minta Scan PDF Dokumen Resmi Lengkap</span>
                </button>
              </div>
            </div>

            {/* Document Interactive Cards (Click to reveal registration/safety specs) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {legalDocs.map((doc) => {
                const isSelected = selectedLegalDoc === doc.id;
                return (
                  <div 
                    key={doc.id}
                    onClick={() => setSelectedLegalDoc(isSelected ? null : doc.id)}
                    className={`cursor-pointer group relative p-5 rounded-xl border transition-all text-left flex flex-col justify-between ${isSelected ? 'bg-brand-900 border-brand-400/80 shadow-lg' : 'bg-brand-900/30 hover:bg-brand-900/50 border-brand-800/60'}`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="inline-block px-2 py-0.5 text-[8px] tracking-widest text-[#56daff] font-mono border border-[#56daff]/30 rounded uppercase font-bold bg-[#56daff]/5">
                          {doc.id.includes('iso') ? 'ISO STANDARD' : 'REGULASI ID'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{doc.year}</span>
                      </div>
                      <h4 className="font-bold text-white text-sm sm:text-base group-hover:text-brand-400 transition-colors">{doc.name}</h4>
                      <p className="text-xs text-brand-300 font-mono tracking-tight">{doc.code}</p>
                      
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-xs text-slate-300 bg-brand-950/80 p-3 rounded border border-brand-800/80 mt-2 space-y-1.5"
                          >
                            <div><strong className="text-brand-400">Penerbit:</strong> {doc.issuer}</div>
                            <div><strong className="text-brand-400">Cakupan Teknis:</strong> {doc.scope}</div>
                            <div className="flex items-center space-x-1.5 text-emerald-400 text-[10px] font-bold uppercase mt-1">
                              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                              <span>{doc.status}</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-3 flex justify-between items-center text-[10px] text-slate-400">
                      <span>{isSelected ? 'Klik untuk Ciutkan' : 'Klik untuk Detail'}</span>
                      <Maximize2 className="w-3 h-3 text-brand-400" />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 4. LAYANAN SECTION */}
      <section id="layanan" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">LAYANAN KONSTRUKSI</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Rancang Bangun Konstruksi Industri Spesialis
          </h2>
          <p className="text-slate-600 text-base max-w-3xl mx-auto mt-2">
            Kami menawarkan integrasi penuh EPC (Engineering, Procurement, Construction) bagi lima bidang vital pengerjaan tapak industri dengan sertifikasi kualitas global.
          </p>

          <div className="w-24 h-1 bg-brand-600 mx-auto mt-5 mb-12 rounded"></div>

          {/* Interactive services tab list */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar Tab Triggers */}
            <div className="lg:col-span-4 space-y-3">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveServiceTab(s.id)}
                  className={`w-full p-5 rounded-xl border text-left transition-all flex items-center justify-between ${activeServiceTab === s.id ? 'bg-brand-950 text-white border-brand-950 shadow-lg' : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2.5 rounded-lg ${activeServiceTab === s.id ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                      {s.id === 'srv-gudang' && <Warehouse className="w-6 h-6" />}
                      {s.id === 'srv-pabrik' && <Building2 className="w-6 h-6" />}
                      {s.id === 'srv-baja' && <Wrench className="w-6 h-6" />}
                      {s.id === 'srv-renovasi' && <Layers className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base leading-tight">{s.title}</h4>
                      <p className={`text-[10px] sm:text-xs ${activeServiceTab === s.id ? 'text-brand-300' : 'text-slate-500'}`}>
                        {s.id === 'srv-gudang' && 'Pergudangan & Logistik'}
                        {s.id === 'srv-pabrik' && 'Zonasi Manufaktur & Higienis'}
                        {s.id === 'srv-baja' && 'Sipil Slab, Portal Frame Baja'}
                        {s.id === 'srv-renovasi' && 'Perluasan & Penguatan Struktur'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform ${activeServiceTab === s.id ? 'translate-x-1.5 text-brand-400' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>

            {/* Tab Display Panel */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm text-left">
              <AnimatePresence mode="wait">
                {SERVICES.map((s) => {
                  if (s.id !== activeServiceTab) return null;
                  return (
                    <motion.div 
                      key={s.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-4 border-b border-slate-100">
                        <div>
                          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 uppercase">
                            Layanan Terpadu: {s.title}
                          </h3>
                          <p className="text-slate-500 text-xs mt-1">Estimasi pengerjaan bersertifikat SNI & ISO 9001</p>
                        </div>
                        <span className="inline-flex self-start bg-brand-50 text-brand-850 text-xs font-bold font-mono px-3 py-1 rounded border border-brand-200">
                          BIDANG {s.id.split('-')[1].toUpperCase()}
                        </span>
                      </div>

                      <p className="text-slate-700 text-sm leading-relaxed">{s.description}</p>

                      {/* Scope Sub-grid */}
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs mb-3 font-mono text-brand-600 uppercase">KATEGORI SUB-PROYEK TERSEDIA:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {s.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded border border-slate-200/60">
                              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                              <span className="text-xs sm:text-sm text-slate-800 font-medium">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technical Detail breakdowns */}
                      <div className="space-y-4">
                        <h4 className="font-bold text-slate-900 text-xs font-mono text-brand-600 uppercase">TEKNOLOGI & METODE PILIHAN:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {s.subServices.map((sub, idx) => (
                            <div key={idx} className="p-4 rounded-xl bg-[#f0f4f9] border border-brand-100 space-y-1">
                              <h5 className="font-bold text-brand-900 text-xs sm:text-sm">{sub.title}</h5>
                              <p className="text-xs text-slate-500 leading-relaxed">{sub.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                        <div className="text-xs text-slate-500 font-mono">
                          *Hubungi Estimator untuk penjadwalan survey gratis.
                        </div>
                        <button 
                          onClick={() => handleWhatsAppConsultation(`Layanan Rinci ${s.title}`)}
                          className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-lg flex items-center space-x-2 shadow"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Konsultasi Teknis {s.title}</span>
                        </button>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* 5. KEMAMPUAN TEKNIS (ROBUST TECHNICAL TABLE SECTION) */}
      <section id="kemampuan-teknis" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-left">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">SPESIFIKASI INFRASTRUKTUR</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Komparasi Kemampuan Teknis & Standar Material
          </h2>
          <p className="text-slate-600 text-base max-w-3xl mx-auto mt-2">
            Sebagai kontraktor standardisasi EPC, kami menetapkan batas spesifikasi yang ketat pada kekuatan material demi memastikan bangunan Anda tangguh secara struktural dan minim biaya pemeliharaan tahunan.
          </p>

          <div className="w-24 h-1 bg-brand-600 mx-auto mt-5 mb-10 rounded"></div>

          {/* Technical Specifications Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-250 shadow-md">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-[#101e30] text-white font-mono text-xs text-left">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold uppercase tracking-wider">KOMPONEN STRUKTURAL</th>
                  <th scope="col" className="px-6 py-4 font-bold uppercase tracking-wider">STANDAR SPESIFIKASI TEKNIS KARYAMANDIRI</th>
                  <th scope="col" className="px-6 py-4 font-bold uppercase tracking-wider">MUTU/GRADE MATERIAL</th>
                  <th scope="col" className="px-6 py-4 font-bold uppercase tracking-wider">KEUNGGULAN OPERASIONAL JANGKA PANJANG</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200 text-xs sm:text-sm text-left">
                {TECHNICAL_SPECS.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white hover:bg-slate-55' : 'bg-slate-50 hover:bg-slate-50'}>
                    <td className="px-6 py-4 font-bold text-slate-900 border-r border-slate-100">{spec.item}</td>
                    <td className="px-6 py-4 text-slate-700 font-medium border-r border-slate-100">{spec.standardSpec}</td>
                    <td className="px-6 py-4 border-r border-slate-100">
                      <span className="inline-block bg-brand-50 text-brand-850 px-2.5 py-1 rounded text-xs font-bold font-mono">
                        {spec.materialGrade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs leading-relaxed">{spec.benefits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#fcf8f2] border-l-4 border-amber-500 rounded-lg p-4 mt-6 text-left">
            <div className="flex items-start">
              <div className="bg-amber-100 p-1 rounded text-amber-700 flex-shrink-0 mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="ml-3">
                <h4 className="font-bold text-amber-900 text-xs sm:text-sm">Uji Kelaikan Terintegrasi:</h4>
                <p className="text-xs text-amber-800 leading-relaxed mt-1">
                  Seluruh pengelasan wajib diuji melalui metode NDT (Non-Destructive Test) berupa <strong className="font-bold">Ultrasonic Testing</strong> pada titik sambungan kritis untuk melacak kerusakan keropos mikro. Kolom struktural kami dihitung dengan antisipasi Gempa Wilayah Indonesia Berzona Sesar Aktif Tinggi.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. PORTOFOLIO PROYEK SECTION (THE MOST IMPORTANT SECTION - 12 IMAGES & DETAILS WITH FILTER CODES) */}
      <section id="portofolio" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-left">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">PORTOFOLIO SPESIALIS DATA</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Rekam Jejak 12 Proyek Konstruksi Industri Terakhir
          </h2>
          <p className="text-slate-600 text-base max-w-3xl mx-auto mt-2">
            Klik salah satu kartu proyek di bawah ini untuk menginspeksi rincian scope teknis pengerjaan lapangan, total volume slab, serta estimasi masa garansi yang diberikan.
          </p>

          <div className="w-24 h-1 bg-brand-600 mx-auto mt-5 mb-8 rounded"></div>

          {/* Interactive Filtering Menu */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mb-10">
            <button
              onClick={() => setActiveTab('semua')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'semua' ? 'bg-brand-950 text-white shadow-md' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
            >
              Semua Proyek (12)
            </button>
            <button
              onClick={() => setActiveTab('gudang')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'gudang' ? 'bg-brand-950 text-white shadow-md' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
            >
              Gudang Logistik
            </button>
            <button
              onClick={() => setActiveTab('pabrik')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'pabrik' ? 'bg-brand-950 text-white shadow-md' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
            >
              Pabrik Manufaktur
            </button>
            <button
              onClick={() => setActiveTab('st_baja')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'st_baja' ? 'bg-brand-950 text-white shadow-md' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
            >
              Struktur Baja WF
            </button>
            <button
              onClick={() => setActiveTab('renovasi')}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition-all ${activeTab === 'renovasi' ? 'bg-brand-950 text-white shadow-md' : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
            >
              Renovasi & Retrofit
            </button>
          </div>

          {/* Search Bar for Portfolios */}
          <div className="max-w-md mx-auto mb-10 relative">
            <input 
              type="text"
              placeholder="Cari lokasi, spesifikasi, atau nama proyek..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white px-5 py-3.5 pl-12 rounded-xl text-xs sm:text-sm border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          </div>

          {/* Portfolio Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedProject(project)}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col h-full"
                >
                  {/* Photo area */}
                  <div className="h-48 overflow-hidden relative group">
                    <img 
                      src={project.image} 
                      alt={project.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-950/85 text-white font-mono text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded border border-brand-700/60">
                      {project.category.replace('_', ' ')}
                    </div>
                    {/* Duration badge */}
                    <div className="absolute bottom-4 right-4 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{project.duration}</span>
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center text-xs text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-brand-500 mr-1" />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900 tracking-tight leading-tight group-hover:text-brand-600 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Technical stats boxes inside cards */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-3 rounded-lg border border-slate-200/60 font-mono">
                      <div>
                        <span className="text-slate-400 block uppercase tracking-wider text-[8px]">LUAS BANGUNAN</span>
                        <strong className="text-slate-800 block text-xs mt-0.5">{project.area}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase tracking-wider text-[8px]">NILAI INVENTARIS</span>
                        <strong className="text-[#c17a1a] block text-xs mt-0.5">{project.value}</strong>
                      </div>
                    </div>

                    {/* Scope Tags snippet */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase tracking-wider">CORE SCOPE OF WORK:</span>
                      <div className="flex flex-wrap gap-1">
                        {project.scope.slice(0, 2).map((sc, idx) => (
                          <span key={idx} className="bg-brand-50 text-brand-850 text-[10px] px-2.5 py-0.5 rounded border border-brand-100 font-semibold">
                            {sc}
                          </span>
                        ))}
                        {project.scope.length > 2 && (
                          <span className="bg-slate-100 text-slate-500 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold">
                            +{project.scope.length - 2} LAINNYA
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Details Action CTA */}
                    <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-xs font-bold text-brand-600 mt-2">
                      <span>Inspeksi Rincian Konstruksi</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Fallback when no projects found */}
          {filteredProjects.length === 0 && (
            <div className="bg-white rounded-xl p-12 text-center border mt-6">
              <AlertTriangle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h4 className="font-bold text-lg text-slate-800">Tidak ada proyek yang sesuai dengan kriteria</h4>
              <p className="text-xs text-slate-500 mt-1">Coba gunakan kata-kata pencarian yang lebih umum.</p>
            </div>
          )}

        </div>
      </section>

      {/* 7. DOKUMENTASI PROYEK (GALLERY MILESTONE PATH) */}
      <section className="py-20 bg-brand-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="/assets/images/project_docs_1781960660464.jpg" 
            alt="Industrial construction progress milestone background overview" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-400 font-mono mb-2">GALERI TIMELINE LAPANGAN</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Dokumentasi Tahapan Progress Konstruksi
          </h2>
          <p className="text-slate-300 text-base max-w-2xl mx-auto mt-2">
            Di lapangan kami merekam setiap proses penting menggunakan audit kualitas foto beresolusi tinggi guna pertanggungjawaban kualitas struktur beton dan perakitan rangka baja.
          </p>

          <div className="w-24 h-1 bg-brand-500 mx-auto mt-5 mb-12 rounded"></div>

          {/* Progress Timeline Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            
            {/* Stage 1 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 01</span>
              <h4 className="font-display font-bold text-lg text-white">Pekerjaan Pondasi & Groundwork</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/project_docs_1781960660464.jpg" 
                  alt="Tahap Pondasi" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Pengerjaan pancang spun pile kedalaman s/d 22 meter sesuai sondir tanah, dilanjutkan pemotongan tiang pancang (pile capping), pembesian sloof, dan galian struktur bawah tanah.
              </p>
            </div>

            {/* Stage 2 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 02</span>
              <h4 className="font-display font-bold text-lg text-white">Erection Baja Rangka Struktural</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/steel_structure_1781960629051.jpg" 
                  alt="Erection Baja" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Mobilisasi kolom baja fabrikasi SNI menggunakan mobile crane kap. 50 ton, pengerjaan dudukan kaku pedestal (anchor bolt baseplate), wind bracing, rafter, gording CNP galvanis.
              </p>
            </div>

            {/* Stage 3 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 03</span>
              <h4 className="font-display font-bold text-lg text-white">Pemasangan Atap Bebas Baut</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/hero_construction_1781960567694.jpg" 
                  alt="Pemasangan Atap" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Instalasi roofing Klip-Lok tanpa lubang sekrup atas guna mengeliminasi kebocoran atap saat curah hujan ekstrim pesisir. Dilengkapi peredam glasswool & alumunium foil bubble.
              </p>
            </div>

            {/* Stage 4 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 04</span>
              <h4 className="font-display font-bold text-lg text-white">Pengecoran Slab Lantai K-400</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/quality_control_1781960644112.jpg" 
                  alt="Pengecoran Lantai" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Pengerjaan perataan sasis, penaburan pasir dasar t=10cm, pembesian wiremesh m8 double-layer, pengecoran ready-mix, dilanjutkan troweling non-metallic floor hardener 5 kg/m².
              </p>
            </div>

            {/* Stage 5 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 05</span>
              <h4 className="font-display font-bold text-lg text-white">Finishing & Instalasi MEP</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/portfolio_warehouse_1781960598980.jpg" 
                  alt="Finishing" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Pelapisan Epoxy self-leveling 2000 micron untuk area manufaktur steril, serta instalasi pemadam hydrant ring luar, sprinkler tipe ESFR, dan panel daya listrik utama (LVMDP).
              </p>
            </div>

            {/* Stage 6 */}
            <div className="bg-brand-900/60 p-5 rounded-2xl border border-brand-800/80 space-y-3">
              <span className="font-mono text-xs font-bold text-brand-400 block tracking-widest">TAHAPAN 06</span>
              <h4 className="font-display font-bold text-lg text-white">Serah Terima & Masa Retensi</h4>
              <div className="h-40 bg-brand-950 rounded-lg overflow-hidden border border-brand-800">
                <img 
                  src="/assets/images/portfolio_factory_1781960613780.jpg" 
                  alt="Serah terima" 
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-slate-300">
                Joint inspection pembersihan total lapangan sisa limbah konstruksi, penyerahan as-built drawing, garansi resmi struktur 10 tahun tertulis, dan garansi kebocoran penahanan.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 8. PROSES KERJA (STEP 1 TO 8 EXPLAINED) */}
      <section id="proses-kerja" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-left">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">METODOLOGI EKSEKUSI EPC</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Alur Aliansi Kerja EPC 8 Langkah Rinci
          </h2>
          <p className="text-slate-600 text-base max-w-3xl mx-auto mt-2">
            Kami menghapus kecemasan keterlambatan pembangunan dengan menerapkan kerangka pelaporan alur proyek yang transparan, dari tahap survey sondir hinga penyerahan sertifikat jaminan kelaikan.
          </p>

          <div className="w-24 h-1 bg-brand-600 mx-auto mt-5 mb-14 rounded"></div>

          {/* Works flowchart vertical and horizontal responsive columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {WORK_PROCESSES.map((process) => (
              <div 
                key={process.step}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 text-left relative flex flex-col justify-between space-y-4 hover:bg-brand-50 hover:border-brand-300 transition-colors group"
              >
                {/* Step badge floating */}
                <div className="flex justify-between items-start">
                  <div className="bg-brand-950 text-white font-mono font-bold w-10 h-10 rounded-xl flex items-center justify-center text-sm shadow-md group-hover:bg-brand-600 transition-colors">
                    {process.step < 10 ? `0${process.step}` : process.step}
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">STEP {process.step}</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-950 font-display text-sm sm:text-base">{process.title}</h4>
                  <p className="text-xs text-slate-550 leading-relaxed font-normal">{process.desc}</p>
                </div>

                <div className="pt-2 border-t border-slate-200 text-right">
                  <button 
                    onClick={() => handleWhatsAppConsultation(`Metode Proses Kerja Tahap ${process.step}: ${process.title}`)}
                    className="text-[10px] uppercase font-bold text-brand-600 hover:text-brand-700 flex items-center justify-end space-x-1 ml-auto"
                  >
                    <span>Konsultasikan</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-brand-950 text-white p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left space-y-1">
              <h4 className="font-display font-bold text-base sm:text-lg">Ingin melakukan survey kontur & tebal sasis tanah di lokasi Anda?</h4>
              <p className="text-xs text-slate-300">Tim kami siap meluncur ke lokasi Anda dengan peralatan soil-test sondir lengkap.</p>
            </div>
            <button 
              onClick={() => handleWhatsAppConsultation('Jadwalkan Survey Lokasi Sondir & Boring')}
              className="bg-brand-400 hover:bg-brand-300 text-brand-950 font-bold px-6 py-3 rounded-xl text-sm transition-all transform hover:-translate-y-0.5 inline-block shrink-0 flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Jadwalkan Survey Lokasi Sekarang</span>
            </button>
          </div>

        </div>
      </section>

      {/* 9. K3 & QUALITY CONTROL SECTION */}
      <section id="k3-qc" className="py-20 bg-slate-100 text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side generated image and safety stats index */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xl space-y-4">
                <div className="h-56 md:h-72 rounded-xl overflow-hidden border border-slate-100 relative">
                  <img 
                    src="/assets/images/quality_control_1781960644112.jpg" 
                    alt="Safety inspection process by KaryaMandiri HSE Engineer" 
                    className="w-full h-full object-cover filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-[9px] uppercase tracking-widest font-mono font-bold px-2.5 py-1 rounded shadow">
                    HSE AUDITING
                  </div>
                </div>
                
                {/* Real-time KPI Safety metrics */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2.5 bg-red-50 border border-red-100 rounded-lg">
                    <span className="block text-red-700 font-extrabold text-sm sm:text-base">0</span>
                    <span className="text-[8px] text-red-600 uppercase font-bold text-slate-500">Kecelakaan Kerja</span>
                  </div>
                  <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-lg">
                    <span className="block text-emerald-700 font-extrabold text-sm sm:text-base">4.8/5</span>
                    <span className="text-[8px] text-emerald-600 uppercase font-bold text-slate-500">Safety Index</span>
                  </div>
                  <div className="p-2.5 bg-brand-50 border border-brand-100 rounded-lg">
                    <span className="block text-brand-700 font-extrabold text-xs sm:text-sm">URS CERT</span>
                    <span className="text-[8px] text-brand-600 uppercase font-bold text-slate-500">ISO 45001</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side safety bullet structures */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono">SISTEM MANAJEMEN K3 (SMK3)</div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none">
                Safety First & Kriteria Pengawasan Mutu Maksimal
              </h2>
              
              <div className="w-16 h-1 bg-brand-600 rounded"></div>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                Di KaryaMandiri kami menganggap keselamatan kerja bukan sebagai formalitas di atas kertas, melainkan pilar utama yang bersinggungan langsung dengan ketepatan waktu serah terima proyek. Kebocoran atap atau pergeseran beton adalah cacat struktural yang wajib dieliminasi di hulu pengerjaan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Policy 1 */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-start space-x-3.5 shadow-sm">
                  <div className="bg-red-50 p-2 rounded-lg text-red-600 flex-shrink-0 mt-0.5">
                    <HardHat className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-950">Wajib APD Level 3 & Safety Induction</h5>
                    <p className="text-xs text-slate-500 leading-normal">Mandatori penuh bagi teknisi las, operator crawler crane, dan mandor sipil penanggungjawab.</p>
                  </div>
                </div>

                {/* Policy 2 */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-start space-x-3.5 shadow-sm">
                  <div className="bg-brand-50 p-2 rounded-lg text-brand-600 flex-shrink-0 mt-0.5">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-950">Toolbox Meeting Harian</h5>
                    <p className="text-xs text-slate-550 leading-normal">Setiap pagi pukul 07.30 dilakukan evaluasi beban gantung, checking sabuk penyelamat (body harness), dan mitigas cuaca.</p>
                  </div>
                </div>

                {/* Policy 3 */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-start space-x-3.5 shadow-sm">
                  <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600 flex-shrink-0 mt-0.5">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-950">Material In-Out Checking</h5>
                    <p className="text-xs text-slate-500 leading-normal">Pengukuran kelayakan ketebalan micro besi, reject mutu beton di tempat (slump analysis), dan scan Mill Certificate.</p>
                  </div>
                </div>

                {/* Policy 4 */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-start space-x-3.5 shadow-sm">
                  <div className="bg-amber-50 p-2 rounded-lg text-amber-600 flex-shrink-0 mt-0.5">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs sm:text-sm text-slate-950">Quality Inspection Berlapis</h5>
                    <p className="text-xs text-slate-500 leading-normal">Dilakukan pengawasan ketat dari level Mandor, Site Engineer, Supervisor HSE, hingga Kepala Unit Sipil Korporasi.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. TESTIMONI KLIEN SECTION (MINIMAL 8 VERIFIED TESTIMONIES) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-left">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">APRESIASI MITRA INDUSTRI</div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Bagaimana Pendapat 8 Direktur & Owner Pabrik Mengenai Kami?
          </h2>
          <p className="text-slate-600 text-base max-w-3xl mx-auto mt-2">
            Verifikasi kepuasan operasional klien utama kami dari pusat grosir, perakitan lokomotif otomotif, hingga ruang pembersih berkapasitas tinggi di Batam.
          </p>

          <div className="w-24 h-1 bg-brand-600 mx-auto mt-5 mb-12 rounded"></div>

          {/* Testimonials grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {TESTIMONIALS.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow relative"
              >
                {/* Rating score stars */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed font-medium">
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200">
                  <div>
                    <h5 className="font-bold text-slate-950 text-xs sm:text-sm">{testimonial.name}</h5>
                    <p className="text-[10px] text-slate-500">{testimonial.position} &mdash; <strong className="text-brand-900 font-bold">{testimonial.company}</strong></p>
                  </div>
                  
                  {/* Related project banner on badge footer */}
                  <span className="inline-block bg-brand-50 text-brand-850 text-[9px] font-mono font-semibold px-2 py-0.5 rounded border border-brand-100 max-w-full truncate block text-left">
                    {testimonial.project}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. FAQ SECTION (ACCORDION STYLE FOR MINIMUM 10 TECHNICAL QUESTIONS) */}
      <section id="faq" className="py-20 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-left">
          <div className="text-sm font-bold uppercase tracking-widest text-brand-600 font-mono mb-2">PUSAT INFORMASI TEKNIS</div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight">
            Jawaban Rinci Tentang Jasa KaryaMandiri (FAQ)
          </h2>
          <p className="text-slate-650 text-xs sm:text-sm max-w-2xl mx-auto mt-2">
            Kami menghimpun 10 pertanyaan terbanyak dari pemrakarsa proyek gudang regional dan dewan pengawas pabrik manufaktur mengenai material, sasis pondasi, and perizinan IMB/PBG.
          </p>

          <div className="w-20 h-1 bg-brand-600 mx-auto mt-5 mb-10 rounded"></div>

          {/* Accordion List */}
          <div className="space-y-3 text-left">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-250 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left focus:outline-none hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-900 text-xs sm:text-sm md:text-base pr-4 flex items-center space-x-3">
                      <span className="font-mono text-brand-500 font-bold text-xs">{(idx + 1) < 10 ? `0${idx + 1}` : idx + 1}.</span>
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-brand-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-slate-100 bg-[#fafbfc]"
                      >
                        <div className="p-5 text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-xs text-slate-500">
            Punya pertanyaan spesifik lain terkait kalkulasi bentang frame atau IMB? silakan hubungi <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-brand-600 font-bold underline">Bantuan Teknik KaryaMandiri</a> sekarang.
          </div>

        </div>
      </section>

      {/* 12. CTA AKHIR SECTION */}
      <section className="bg-brand-950 text-white py-16 md:py-24 relative overflow-hidden">
        {/* generated image watermark backdrop */}
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="/assets/images/hero_construction_1781960567694.jpg" 
            alt="KaryaMandiri heavy structural steel workshop backdrop decoration" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center space-x-2 bg-brand-800/80 px-4 py-1.5 rounded-full text-brand-300 text-xs font-mono border border-brand-500/30">
            <Sparkles className="w-4 h-4 text-brand-300 animate-pulse" />
            <span>KONSULTASI GRATIS RENCANA DESAIN & SURVEY LOKASI</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none">
            Diskusikan Kebutuhan Proyek Industri Anda Bersama Tim KaryaMandiri
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Dari perencanaan detail engineering (DED), rekayasa struktur portal baja, pengerasan slab lantai, hingga persetujuan IMB, kami siap mewujudkan pabrik dan gudang berdaya tahan jangka panjang.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => handleWhatsAppConsultation('Permintaan Penawaran Harga (RFQ) Proyek Baru')}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl text-sm sm:text-base shadow-xl shadow-emerald-900/30 transition-all flex items-center justify-center space-x-3 transform hover:-translate-y-0.5"
              id="cta-footer-rfq"
            >
              <Phone className="w-5 h-5 fill-white text-white" />
              <span>Minta Penawaran Harga</span>
            </button>
            <button
              onClick={() => handleWhatsAppConsultation('Jadwalkan Virtual Meeting dengan Principal Engineer')}
              className="w-full sm:w-auto bg-brand-900/80 hover:bg-brand-900 text-white border border-brand-600 hover:border-brand-400 font-semibold px-8 py-4 rounded-xl text-sm transition-all flex items-center justify-center space-x-2"
            >
              <span>Jadwalkan Konsultasi Desain</span>
            </button>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-mono text-slate-400 select-none pb-2">
            <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" /> Garansi Struktur 10 Tahun</span>
            <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" /> Survey & Estimasi Gratis</span>
            <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" /> Sertifikat Mutu ISO & K3</span>
          </div>
        </div>
      </section>

      {/* PORTFOLIO MODAL POPUP (HIGH FIDELITY PROJECT SPECIFICATIONS INSPECTION PANEL) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-brand-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl max-w-4xl w-full p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-h-[90vh] overflow-y-auto border border-slate-250 text-left cursor-default shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button icon */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Photo & Basic tags left side */}
              <div className="space-y-4">
                <div className="h-48 md:h-64 rounded-xl overflow-hidden border border-slate-100">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Meta properties matrix */}
                <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 grid grid-cols-2 gap-3 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold">LOKASI</span>
                    <span className="text-slate-900 font-bold block mt-0.5 flex items-center">
                      <MapPin className="w-3 h-3 text-brand-600 mr-1 flex-shrink-0" />
                      <span className="truncate">{selectedProject.location}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold">TAHUN SELESAI</span>
                    <span className="text-slate-900 font-bold block mt-0.5 flex items-center">
                      <Calendar className="w-3 h-3 text-brand-600 mr-1 flex-shrink-0" />
                      <span>{selectedProject.year}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold">TOTAL LUAS SLAB</span>
                    <span className="text-brand-900 font-bold block mt-0.5 flex items-center">
                      <Layers className="w-3 h-3 text-brand-600 mr-1 flex-shrink-0" />
                      <span>{selectedProject.area}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-bold">SAMPEL NILAI INVESTASI</span>
                    <span className="text-amber-700 font-bold block mt-0.5 flex items-center">
                      <Coins className="w-3 h-3 text-amber-600 mr-1 flex-shrink-0" />
                      <span>{selectedProject.value}</span>
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-brand-50 border border-brand-100 rounded-lg text-[10px] text-brand-850 flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-brand-600 flex-shrink-0" />
                  <span>Jaminan masa garansi struktur utama selama 10 tahun tertulis dalam kontrak kerja.</span>
                </div>
              </div>

              {/* Scope lists right side */}
              <div className="flex flex-col justify-between space-y-4 pt-4 md:pt-0">
                <div className="space-y-3">
                  <span className="inline-block bg-brand-950 text-brand-300 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                    {selectedProject.category.replace('_', ' ')}
                  </span>
                  
                  <h3 className="font-display font-extrabold text-lg sm:text-xl md:text-2xl text-slate-950 tracking-tight leading-tight">
                    {selectedProject.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase tracking-wider">RINCIAN INSTALASI & RUANG LINGKUP SERAH TERIMA:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {selectedProject.scope.map((scopeItem, idx) => (
                        <div key={idx} className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded border border-slate-200">
                          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span className="text-slate-700 font-medium">{scopeItem}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit RFQ for duplicate structural project template */}
                <div className="pt-4 border-t border-slate-200 text-center md:text-left space-y-3">
                  <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                    <span>DURASI KERJA: {selectedProject.duration}</span>
                  </div>
                  
                  <button
                    onClick={() => handleWhatsAppConsultation(`Saya tertarik untuk membuat bangunan serupa dengan proyek "${selectedProject.name}" di ${selectedProject.location}. Mohon informasi penawaran harganya.`)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-center text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <Phone className="w-4 h-4 fill-white text-white" />
                    <span>Tanyakan Detail Proyek Semacam Ini</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER (THE TRADITIONAL POWER EPC STYLE) */}
      <footer className="bg-brand-950 text-slate-400 pt-16 pb-8 border-t border-brand-900 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-brand-900">
          
          {/* Company identity brand block */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="bg-brand-600 p-2 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">KaryaMandiri</span>
            </div>
            <p className="text-xs text-slate-350 leading-relaxed">
              Membangun infrastruktur industri, komplek pergudangan ekspedisi modern, serta pabrik berstandardisasi higienis di seluruh koridor kawasan industri strategi Indonesia dengan presisi tinggi, tepat waktu, dan berlisensi K3 Nasional.
            </p>
            <div className="flex items-center space-x-3 text-xs font-mono text-emerald-400 font-bold pt-2 select-none">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>ESTIMATOR ONLINE AKTIF (UTC-7)</span>
            </div>
          </div>

          {/* Quick links block */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white">ZONASI PROYEK</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#layanan" className="hover:text-white transition-colors">Konstruksi Gudang</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Konstruksi Pabrik</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Spesialis Portal Baja WF</a></li>
              <li><a href="#layanan" className="hover:text-white transition-colors">Renovasi & Retrofit</a></li>
            </ul>
          </div>

          {/* Legal document links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white">RELIABILTIAS</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#legalitas" className="hover:text-white transition-colors">NIB, NPWP Badan</a></li>
              <li><a href="#legalitas" className="hover:text-white transition-colors">Sertifikasi SBU PUPR</a></li>
              <li><a href="#legalitas" className="hover:text-white transition-colors">Lisensi ISO 9001:2015</a></li>
              <li><a href="#k3-qc" className="hover:text-white transition-colors">Regulasi SMK3 Depnaker</a></li>
            </ul>
          </div>

          {/* Corporate headquarter contact placeholders */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-mono font-bold text-white">KANTOR & WORKSHOP UTAMA</h4>
            <ul className="space-y-2.5 text-xs select-none">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed text-slate-350">
                  PT KaryaMandiri Konstruksi Industri<br/>
                  Jl. Industrial Green-Sinar Mas No. 42,<br/>
                  Kawasan Industri Delta Silicon 3, Cikarang, Indonesia
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span className="text-slate-350 font-bold">+62 858-4844-4419 (Hotline Chat WA)</span>
              </li>
              <li className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <span className="text-slate-350 font-mono">info@karyamandiri-konstruksi.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyleft and bottom copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-mono tracking-widest text-slate-500">
          <div>
            &copy; 2026 PT KARYAMANDIRI KONSTRUKSI INDUSTRI. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-4">
            <span className="text-emerald-500 font-bold flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> SECURE SSL ENCRYPTED CONNECTION
            </span>
          </div>
        </div>
      </footer>

      {/* STICKY QUICK FLOATING WHATSAPP CTA BADGE FOR SPEED CONVERSION */}
      <div className="fixed bottom-6 right-6 z-[110]">
        <a 
          href={WHATSAPP_LINK}
          target="_blank" 
          rel="noreferrer"
          className="bg-emerald-600 text-white rounded-full p-4 flex items-center justify-center shadow-2xl hover:scale-105 transition-transform group relative"
          title="Hubungi Estimator KaryaMandiri di WhatsApp"
          id="floating-cta-whatsapp"
        >
          {/* Pulsing surround halo ring */}
          <span className="absolute -inset-0.5 rounded-full bg-emerald-500 animate-ping opacity-25"></span>
          <Phone className="w-6 h-6 fill-white text-white relative z-10" />
          
          <div className="absolute right-full mr-3 bg-brand-950 text-white border border-brand-800 text-[10px] font-bold py-1.5 px-3 rounded-lg shadow-xl uppercase font-mono tracking-wide hidden sm:block whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Konsultasi Proyek Gratis (Quick Chat!)
          </div>
        </a>
      </div>

    </div>
  );
}
