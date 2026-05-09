// ============================================================
// DATA WEBSITE — Edit file ini untuk mengubah konten website
// ============================================================

export const siteConfig = {
  name: "NexaStudio",
  tagline: "Solusi Digital Terdepan untuk Bisnis Anda",
  description:
    "NexaStudio adalah perusahaan teknologi terkemuka yang membantu bisnis bertransformasi digital dengan solusi inovatif, desain yang memukau, dan teknologi terkini.",
  url: "https://nexastudio.id",
  email: "hello@nexastudio.id",
  phone: "+62 812 3456 7890",
  whatsapp: "6281234567890",
  address: "Jl. Sudirman No. 88, Jakarta Pusat, DKI Jakarta 10220",
  social: {
    instagram: "https://instagram.com/nexastudio",
    linkedin: "https://linkedin.com/company/nexastudio",
    twitter: "https://twitter.com/nexastudio",
    github: "https://github.com/nexastudio",
  },
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507867!3d-6.194855395509039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sJl.%20Jend.%20Sudirman%2C%20Jakarta!5e0!3m2!1sid!2sid!4v1690000000000!5m2!1sid!2sid",
};

export const stats = [
  { value: "150+", label: "Proyek Selesai" },
  { value: "80+", label: "Klien Puas" },
  { value: "8+", label: "Tahun Pengalaman" },
  { value: "15+", label: "Tim Expert" },
];

export const features = [
  {
    icon: "Zap",
    title: "Performa Tinggi",
    description:
      "Solusi kami dioptimalkan untuk kecepatan dan efisiensi, memastikan pengalaman pengguna terbaik.",
  },
  {
    icon: "Shield",
    title: "Keamanan Terjamin",
    description:
      "Keamanan data klien adalah prioritas utama kami dengan standar enkripsi terkini.",
  },
  {
    icon: "HeadphonesIcon",
    title: "Support 24/7",
    description:
      "Tim support kami siap membantu Anda kapan saja, memastikan bisnis berjalan tanpa gangguan.",
  },
  {
    icon: "TrendingUp",
    title: "Skalabel",
    description:
      "Solusi yang tumbuh bersama bisnis Anda, siap menangani jutaan pengguna.",
  },
];

export const testimonials = [
  {
    name: "Budi Santoso",
    role: "CEO, TechVenture ID",
    content:
      "NexaStudio mengubah cara bisnis kami beroperasi secara digital. Hasilnya luar biasa — traffic naik 300% dalam 3 bulan pertama!",
    avatar: "https://ui-avatars.com/api/?name=Budi+Santoso&background=0ea5e9&color=fff",
    rating: 5,
  },
  {
    name: "Sari Dewi",
    role: "Marketing Director, Retail Plus",
    content:
      "Tim NexaStudio sangat profesional dan responsif. Mereka memahami kebutuhan bisnis kami dan memberikan solusi yang tepat sasaran.",
    avatar: "https://ui-avatars.com/api/?name=Sari+Dewi&background=8b5cf6&color=fff",
    rating: 5,
  },
  {
    name: "Ahmad Fauzi",
    role: "Founder, StartupKu",
    content:
      "Investasi terbaik yang pernah kami lakukan. Website yang dibangun NexaStudio sangat cepat, modern, dan konversinya tinggi.",
    avatar: "https://ui-avatars.com/api/?name=Ahmad+Fauzi&background=f59e0b&color=fff",
    rating: 5,
  },
];

export const services = [
  {
    id: "web-development",
    icon: "Globe",
    title: "Web Development",
    description:
      "Membangun website modern, cepat, dan responsif menggunakan teknologi terkini seperti Next.js, React, dan Node.js.",
    features: ["Next.js & React", "API Integration", "CMS Custom", "PWA Ready"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "mobile-app",
    icon: "Smartphone",
    title: "Mobile App",
    description:
      "Pengembangan aplikasi mobile cross-platform untuk iOS dan Android dengan performa native yang mulus.",
    features: ["React Native", "Flutter", "iOS & Android", "App Store Deploy"],
    gradient: "from-violet-500 to-purple-500",
  },
  {
    id: "ui-ux-design",
    icon: "Palette",
    title: "UI/UX Design",
    description:
      "Desain antarmuka yang intuitif dan menarik, berpusat pada pengalaman pengguna terbaik.",
    features: ["Figma Design", "Prototyping", "Design System", "User Research"],
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: "digital-marketing",
    icon: "TrendingUp",
    title: "Digital Marketing",
    description:
      "Strategi pemasaran digital yang komprehensif untuk meningkatkan visibilitas dan konversi bisnis Anda.",
    features: ["SEO & SEM", "Social Media", "Content Marketing", "Analytics"],
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "cloud-devops",
    icon: "Cloud",
    title: "Cloud & DevOps",
    description:
      "Infrastruktur cloud yang skalabel, aman, dan efisien untuk mendukung pertumbuhan bisnis tanpa batas.",
    features: ["AWS / GCP", "Docker & K8s", "CI/CD Pipeline", "Monitoring"],
    gradient: "from-teal-500 to-emerald-500",
  },
  {
    id: "consulting",
    icon: "Lightbulb",
    title: "IT Consulting",
    description:
      "Konsultasi teknologi strategis untuk membantu bisnis Anda membuat keputusan digital yang tepat.",
    features: ["Tech Audit", "Roadmap Digital", "Architecture", "Training"],
    gradient: "from-red-500 to-rose-500",
  },
];

export const portfolios = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Platform e-commerce B2B dengan fitur manajemen inventory canggih",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    url: "#",
  },
  {
    id: 2,
    title: "FinTech Mobile App",
    category: "Mobile App",
    description: "Aplikasi dompet digital dengan fitur transfer dan pembayaran",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    tech: ["React Native", "Firebase", "Stripe"],
    url: "#",
  },
  {
    id: 3,
    title: "Healthcare Dashboard",
    category: "UI/UX Design",
    description: "Dashboard manajemen rumah sakit dengan visualisasi data real-time",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    tech: ["Figma", "React", "D3.js"],
    url: "#",
  },
  {
    id: 4,
    title: "SaaS Analytics Platform",
    category: "Web Development",
    description: "Platform analitik bisnis dengan laporan otomatis dan AI insights",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tech: ["Next.js", "Python", "TensorFlow"],
    url: "#",
  },
  {
    id: 5,
    title: "Food Delivery App",
    category: "Mobile App",
    description: "Aplikasi pesan antar makanan dengan tracking real-time",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    tech: ["Flutter", "Google Maps", "Node.js"],
    url: "#",
  },
  {
    id: 6,
    title: "Brand Identity - Startup",
    category: "UI/UX Design",
    description: "Desain brand identity lengkap untuk startup teknologi",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    tech: ["Figma", "Illustrator", "Branding"],
    url: "#",
  },
];

export const portfolioCategories = [
  "Semua",
  "Web Development",
  "Mobile App",
  "UI/UX Design",
];

export const team = [
  {
    name: "Reza Pratama",
    role: "CEO & Founder",
    bio: "10+ tahun pengalaman di industri teknologi. Visioner yang membawa NexaStudio ke level berikutnya.",
    avatar: "https://ui-avatars.com/api/?name=Reza+Pratama&background=0ea5e9&color=fff&size=200",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Indira Kusuma",
    role: "CTO",
    bio: "Expert dalam arsitektur cloud dan pengembangan full-stack. Memimpin inovasi teknis NexaStudio.",
    avatar: "https://ui-avatars.com/api/?name=Indira+Kusuma&background=8b5cf6&color=fff&size=200",
    social: { linkedin: "#", github: "#" },
  },
  {
    name: "Dimas Hartono",
    role: "Head of Design",
    bio: "Lead designer dengan passion untuk menciptakan pengalaman digital yang bermakna dan berkesan.",
    avatar: "https://ui-avatars.com/api/?name=Dimas+Hartono&background=f59e0b&color=fff&size=200",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Laila Anisa",
    role: "Head of Marketing",
    bio: "Strategi digital marketing yang terbukti meningkatkan brand awareness dan revenue klien.",
    avatar: "https://ui-avatars.com/api/?name=Laila+Anisa&background=10b981&color=fff&size=200",
    social: { linkedin: "#", twitter: "#" },
  },
];

export const timeline = [
  {
    year: "2016",
    title: "Pendirian NexaStudio",
    description: "Didirikan dengan visi membantu bisnis Indonesia bertransformasi digital.",
  },
  {
    year: "2018",
    title: "Ekspansi Tim & Layanan",
    description: "Tim berkembang menjadi 8 orang, menambahkan layanan mobile development.",
  },
  {
    year: "2020",
    title: "50+ Proyek Selesai",
    description: "Milestone 50 proyek dengan klien dari berbagai industri di seluruh Indonesia.",
  },
  {
    year: "2022",
    title: "Penghargaan Nasional",
    description: "Menerima penghargaan Top Digital Agency Indonesia dari Kominfo.",
  },
  {
    year: "2024",
    title: "150+ Klien & Ekspansi",
    description: "Melayani 150+ klien dan membuka kantor baru di Surabaya dan Bali.",
  },
];

export const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/about" },
  { label: "Layanan", href: "/services" },
  { label: "Portofolio", href: "/portfolio" },
  { label: "Kontak", href: "/contact" },
];
