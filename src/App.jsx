import { useState, useEffect } from "react";
import {
  Search, Download, Eye, FileText, Users, Settings, Mail, Phone, MapPin, Clock,
  ChevronDown, ChevronRight, ArrowRight, ArrowLeft, Menu, X, Check, CheckCircle,
  XCircle, AlertTriangle, Globe, Database, Monitor, BarChart2, Lock, Brain,
  Scale, Megaphone, Bookmark, Calendar, Upload, Send, Pencil, RefreshCw,
  ClipboardList, User, PenLine, Sparkles, Zap, LogOut, FileEdit, Printer,
   BookOpen, Tag, Award, Activity, Archive, Star,
  LayoutDashboard, FilePlus, Link, Copy, MailOpen, CalendarDays, ShieldCheck,
  BookMarked, Layers, Hash, Info
} from "lucide-react";

// ─── Google Fonts ────────────────────────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=Lato:wght@300;400;700;900&family=Source+Code+Pro:wght@400;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy: #152238;
      --navy-light: #1e3355;
      --gold: #c9912a;
      --gold-light: #e8b84b;
      --cream: #f7f4ef;
      --white: #ffffff;
      --gray-100: #f3f4f6;
      --gray-200: #e5e7eb;
      --gray-400: #9ca3af;
      --gray-600: #4b5563;
      --gray-800: #1f2937;
      --red: #c0392b;
      --green: #1a7a4a;
      --blue: #1d5fa8;
      --font-display: 'Playfair Display', Georgia, serif;
      --font-body: 'Lato', Arial, sans-serif;
      --font-mono: 'Source Code Pro', monospace;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
      --shadow-md: 0 4px 20px rgba(0,0,0,0.10);
      --shadow-lg: 0 12px 40px rgba(0,0,0,0.14);
      --radius: 6px;
      --transition: 0.22s cubic-bezier(.4,0,.2,1);
    }

    html { scroll-behavior: smooth; }
    body { font-family: var(--font-body); color: var(--gray-800); background: var(--white); line-height: 1.65; -webkit-font-smoothing: antialiased; }

    h1,h2,h3,h4,h5 { font-family: var(--font-display); line-height: 1.25; }

    a { color: var(--navy); text-decoration: none; }
    a:hover { color: var(--gold); }

    /* Animations */
    @keyframes fadeUp { from { opacity:0; transform:translateY(18px);} to { opacity:1; transform:none;} }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes slideDown { from { opacity:0; transform:translateY(-10px);} to { opacity:1; transform:none;} }
    @keyframes spin { to { transform: rotate(360deg); } }

    .fade-up { animation: fadeUp 0.5s ease both; }
    .fade-in { animation: fadeIn 0.35s ease both; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--gray-100); }
    ::-webkit-scrollbar-thumb { background: var(--navy-light); border-radius: 3px; }
  `}</style>
);

// ─── DATA ────────────────────────────────────────────────────────────────────
const USERS = [
  { id:1, email:"admin@univ.ac.id",    password:"admin123",    role:"admin",    name:"Dr. Admin Universitas",    avatar:"AD" },
  { id:2, email:"editor@univ.ac.id",   password:"editor123",   role:"editor",   name:"Prof. Siti Rahayu, M.Sc.", avatar:"SR" },
  { id:3, email:"reviewer@univ.ac.id", password:"reviewer123", role:"reviewer", name:"Dr. Budi Santoso",         avatar:"BS" },
  { id:4, email:"author@univ.ac.id",   password:"author123",   role:"author",   name:"Mahasiswa Peneliti",       avatar:"MP" },
];

const ARTICLES = [
  { id:1, title:"Analisis Sentimen Media Sosial Menggunakan Deep Learning BERT untuk Bahasa Indonesia", author:"Andi Wijaya, S.Kom., M.T.", affiliation:"Universitas Teknologi Komunikasi", volume:5, issue:2, year:2024, pages:"112-128", doi:"10.12345/jtin.v5i2.001", keywords:["deep learning","NLP","sentimen analisis","BERT"], abstract:"Penelitian ini mengkaji penerapan model BERT dalam analisis sentimen pada konten media sosial berbahasa Indonesia. Dengan dataset 50.000 tweet, model mencapai akurasi 94.2% dan mengungguli pendekatan traditional machine learning secara signifikan.", category:"Ilmu Komputer", status:"published", pdf:"#", views:1240, downloads:387, submittedDate:"2024-01-10", publishedDate:"2024-03-15" },
  { id:2, title:"Optimasi Algoritma Genetika untuk Penjadwalan Produksi pada Industri Manufaktur Berbasis IoT", author:"Dr. Ratna Dewi, M.Eng.", affiliation:"Institut Teknologi Bandung", volume:5, issue:2, year:2024, pages:"129-145", doi:"10.12345/jtin.v5i2.002", keywords:["algoritma genetika","IoT","manufaktur","penjadwalan"], abstract:"Studi ini mempresentasikan pendekatan hybrid menggunakan algoritma genetika yang dioptimasi dengan data real-time IoT untuk permasalahan penjadwalan produksi. Hasil menunjukkan peningkatan efisiensi 23% dibanding metode konvensional.", category:"Sistem Industri", status:"published", pdf:"#", views:876, downloads:212, submittedDate:"2024-01-20", publishedDate:"2024-03-15" },
  { id:3, title:"Implementasi Blockchain untuk Keamanan Data Rekam Medis Elektronik di Rumah Sakit Indonesia", author:"Muhammad Fauzi, M.Kom.", affiliation:"Universitas Gadjah Mada", volume:5, issue:1, year:2024, pages:"45-62", doi:"10.12345/jtin.v5i1.003", keywords:["blockchain","rekam medis","keamanan data","EHR"], abstract:"Paper ini mengusulkan arsitektur blockchain berbasis Hyperledger Fabric untuk pengamanan dan interoperabilitas rekam medis elektronik antar fasilitas kesehatan. Evaluasi menunjukkan peningkatan keamanan 99.7% dan latensi yang dapat diterima.", category:"Keamanan Informasi", status:"published", pdf:"#", views:2104, downloads:598, submittedDate:"2023-11-05", publishedDate:"2024-01-20" },
  { id:4, title:"Deteksi Penyakit Tanaman Padi Menggunakan Convolutional Neural Network dan Transfer Learning", author:"Sari Indah Pertiwi, S.T., M.T.", affiliation:"Universitas Brawijaya", volume:5, issue:1, year:2024, pages:"63-79", doi:"10.12345/jtin.v5i1.004", keywords:["CNN","transfer learning","pertanian","deteksi penyakit"], abstract:"Penelitian ini mengembangkan sistem deteksi penyakit tanaman padi berbasis CNN dengan transfer learning menggunakan arsitektur EfficientNet. Dataset 15.000 gambar daun padi menghasilkan akurasi 96.8% untuk 10 jenis penyakit.", category:"Kecerdasan Buatan", status:"published", pdf:"#", views:1567, downloads:445, submittedDate:"2023-11-15", publishedDate:"2024-01-20" },
  { id:5, title:"Sistem Rekomendasi Wisata Berbasis Collaborative Filtering dan Geographic Information System", author:"Deni Kurniawan, M.Cs.", affiliation:"Universitas Padjadjaran", volume:4, issue:2, year:2023, pages:"98-114", doi:"10.12345/jtin.v4i2.005", keywords:["sistem rekomendasi","collaborative filtering","GIS","pariwisata"], abstract:"Penelitian mengintegrasikan collaborative filtering dengan GIS untuk rekomendasi destinasi wisata yang personal dan lokasi-sadar. Uji coba pada 500 pengguna menunjukkan precision 88.3% dan recall 85.1%.", category:"Sistem Informasi", status:"published", pdf:"#", views:934, downloads:278, submittedDate:"2023-07-10", publishedDate:"2023-10-05" },
  { id:6, title:"Analisis Kinerja Jaringan SDN dengan Protokol OpenFlow pada Lingkungan Cloud Computing", author:"Bambang Suryanto, Ph.D.", affiliation:"Telkom University", volume:4, issue:1, year:2023, pages:"12-30", doi:"10.12345/jtin.v4i1.006", keywords:["SDN","OpenFlow","cloud computing","jaringan"], abstract:"Paper ini mengevaluasi kinerja Software-Defined Networking menggunakan protokol OpenFlow dalam lingkungan cloud hybrid. Eksperimen menunjukkan peningkatan throughput 31% dan pengurangan latency 18% dibanding jaringan tradisional.", category:"Jaringan Komputer", status:"published", pdf:"#", views:712, downloads:189, submittedDate:"2023-03-20", publishedDate:"2023-06-15" },
  { id:7, title:"Pengembangan Aplikasi Mobile Health Monitoring berbasis Machine Learning untuk Deteksi Dini Hipertensi", author:"Nurul Aini, M.Kom.", affiliation:"Universitas Diponegoro", volume:4, issue:1, year:2023, pages:"31-48", doi:"10.12345/jtin.v4i1.007", keywords:["mobile health","machine learning","hipertensi","monitoring"], abstract:"Aplikasi mobile berbasis ML untuk prediksi risiko hipertensi secara real-time menggunakan data sensor smartwatch. Model Random Forest mencapai AUC 0.93 dalam prediksi 24 jam ke depan.", category:"Kesehatan Digital", status:"published", pdf:"#", views:1823, downloads:521, submittedDate:"2023-03-01", publishedDate:"2023-06-15" },
  { id:8, title:"Penggunaan Federated Learning untuk Privasi Data pada Sistem Deteksi Intrusi Terdistribusi", author:"Ahmad Rizki Pratama, M.T.", affiliation:"Institut Teknologi Sepuluh Nopember", volume:5, issue:2, year:2024, pages:"146-163", doi:"", keywords:["federated learning","privasi","IDS","keamanan siber"], abstract:"Makalah ini sedang dalam proses review...", category:"Keamanan Siber", status:"under_review", pdf:"#", views:0, downloads:0, submittedDate:"2024-04-10", reviewerId:3 },
  { id:9, title:"Optimasi Query Database NoSQL MongoDB untuk Aplikasi Big Data Skala Enterprise", author:"Fitria Handayani, S.Kom.", affiliation:"Universitas Komunikasi", volume:5, issue:3, year:2024, pages:"", doi:"", keywords:["NoSQL","MongoDB","big data","optimasi query"], abstract:"Penelitian ini menganalisis strategi optimasi query pada MongoDB untuk workload big data enterprise. Draft awal menunggu review editor.", category:"Basis Data", status:"submitted", pdf:"#", views:0, downloads:0, submittedDate:"2024-05-20", authorId:4 },
  { id:10, title:"Framework Agile untuk Pengembangan Sistem ERP pada UMKM Indonesia", author:"Mahasiswa Peneliti", affiliation:"Universitas Teknologi Komunikasi", volume:5, issue:3, year:2024, pages:"", doi:"", keywords:["agile","ERP","UMKM","pengembangan sistem"], abstract:"Penelitian ini mengusulkan framework agile yang disesuaikan untuk implementasi ERP di lingkungan UMKM Indonesia. Status: Draft revisi dari reviewer.", category:"Rekayasa Perangkat Lunak", status:"revision", pdf:"#", views:0, downloads:0, submittedDate:"2024-04-25", authorId:4, reviewerId:3 },
];

const VOLUMES = [
  { vol:5, year:2024, issues:[
    { issue:1, title:"Edisi Januari 2024", date:"Januari 2024", articles:ARTICLES.filter(a=>a.volume===5&&a.issue===1&&a.status==="published") },
    { issue:2, title:"Edisi April 2024",   date:"April 2024",   articles:ARTICLES.filter(a=>a.volume===5&&a.issue===2&&a.status==="published") },
    { issue:3, title:"Edisi Juli 2024",    date:"Juli 2024",    articles:[] },
  ]},
  { vol:4, year:2023, issues:[
    { issue:1, title:"Edisi Januari 2023", date:"Januari 2023", articles:ARTICLES.filter(a=>a.volume===4&&a.issue===1&&a.status==="published") },
    { issue:2, title:"Edisi April 2023",   date:"April 2023",   articles:ARTICLES.filter(a=>a.volume===4&&a.issue===2&&a.status==="published") },
  ]},
  { vol:3, year:2022, issues:[
    { issue:1, title:"Edisi Januari 2022", date:"Januari 2022", articles:[] },
    { issue:2, title:"Edisi April 2022",   date:"April 2022",   articles:[] },
    { issue:3, title:"Edisi Oktober 2022", date:"Oktober 2022", articles:[] },
  ]},
];

const TEAM = [
  { role:"Editor-in-Chief",        name:"Prof. Dr. Hadi Kusuma, M.Eng.",    affil:"Universitas Teknologi Komunikasi", email:"editor@univ.ac.id",    avatar:"HK", expertise:"Kecerdasan Buatan, Machine Learning" },
  { role:"Managing Editor",        name:"Dr. Siti Rahayu, M.Sc.",          affil:"Universitas Teknologi Komunikasi", email:"managing@univ.ac.id",  avatar:"SR", expertise:"Sistem Informasi, Database" },
  { role:"Associate Editor",       name:"Dr. Agus Wibowo, M.T.",           affil:"Institut Teknologi Bandung",      email:"assoc1@univ.ac.id",    avatar:"AW", expertise:"Jaringan Komputer, IoT" },
  { role:"Associate Editor",       name:"Dr. Rina Cahyani, M.Kom.",        affil:"Universitas Gadjah Mada",         email:"assoc2@univ.ac.id",    avatar:"RC", expertise:"Keamanan Informasi, Kriptografi" },
  { role:"Section Editor",         name:"M. Rizal Hakim, M.T.",            affil:"Universitas Brawijaya",           email:"section@univ.ac.id",   avatar:"MR", expertise:"Rekayasa Perangkat Lunak" },
  { role:"Copy Editor",            name:"Dewi Anggraini, M.Hum.",          affil:"Universitas Teknologi Komunikasi", email:"copy@univ.ac.id",      avatar:"DA", expertise:"Linguistik Teknis, Penulisan Akademik" },
  { role:"Reviewer",               name:"Prof. Bambang Sudarto, Ph.D.",    affil:"Telkom University",               email:"rev1@univ.ac.id",      avatar:"BS", expertise:"Big Data, Cloud Computing" },
  { role:"Reviewer",               name:"Dr. Fitria Lestari, M.Sc.",       affil:"Universitas Padjadjaran",         email:"rev2@univ.ac.id",      avatar:"FL", expertise:"Computer Vision, Deep Learning" },
  { role:"Reviewer",               name:"Dr. Budi Santoso, M.Eng.",        affil:"ITS Surabaya",                    email:"rev3@univ.ac.id",      avatar:"BS2",expertise:"Sistem Cerdas, Optimasi" },
  { role:"Technical Support",      name:"Wahyu Nugroho, S.Kom.",           affil:"Universitas Teknologi Komunikasi", email:"tech@univ.ac.id",      avatar:"WN", expertise:"Web Development, IT Infrastructure" },
];

const STATUS_CONFIG = {
  published:    { label:"Published",     color:"#1a7a4a", bg:"#dcfce7" },
  under_review: { label:"Under Review",  color:"#1d5fa8", bg:"#dbeafe" },
  submitted:    { label:"Submitted",     color:"#b45309", bg:"#fef3c7" },
  revision:     { label:"Perlu Revisi",  color:"#9333ea", bg:"#f3e8ff" },
  rejected:     { label:"Ditolak",       color:"#c0392b", bg:"#fee2e2" },
  accepted:     { label:"Accepted",      color:"#1a7a4a", bg:"#dcfce7" },
};

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────
const Badge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || { label: status, color:"#666", bg:"#eee" };
  return (
    <span style={{ display:"inline-block", padding:"2px 10px", borderRadius:20, fontSize:12, fontWeight:700, fontFamily:"var(--font-body)", color:cfg.color, background:cfg.bg, letterSpacing:.3 }}>
      {cfg.label}
    </span>
  );
};

const Btn = ({ children, variant="primary", onClick, style={}, disabled=false, size="md" }) => {
  const sizes = { sm:{ padding:"6px 14px", fontSize:13 }, md:{ padding:"10px 22px", fontSize:14 }, lg:{ padding:"13px 30px", fontSize:15 } };
  const variants = {
    primary:  { background:"var(--navy)",  color:"#fff", border:"2px solid var(--navy)" },
    gold:     { background:"var(--gold)",  color:"#fff", border:"2px solid var(--gold)" },
    outline:  { background:"transparent",  color:"var(--navy)", border:"2px solid var(--navy)" },
    ghost:    { background:"transparent",  color:"var(--gray-600)", border:"2px solid transparent" },
    danger:   { background:"var(--red)",   color:"#fff", border:"2px solid var(--red)" },
    success:  { background:"var(--green)", color:"#fff", border:"2px solid var(--green)" },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...sizes[size], ...v, borderRadius:"var(--radius)", fontFamily:"var(--font-body)", fontWeight:700, cursor:disabled?"not-allowed":"pointer", opacity:disabled?.6:1, transition:"all var(--transition)", letterSpacing:.3, display:"inline-flex", alignItems:"center", gap:6, ...style }}
      onMouseEnter={e=>{ if(!disabled){ e.currentTarget.style.transform="translateY(-1px)"; e.currentTarget.style.boxShadow="0 4px 14px rgba(0,0,0,.15)"; }}}
      onMouseLeave={e=>{ e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}>
      {children}
    </button>
  );
};

const Input = ({ label, type="text", value, onChange, placeholder="", required=false, style={} }) => (
  <div style={{ marginBottom:16 }}>
    {label && <label style={{ display:"block", fontWeight:700, fontSize:13, color:"var(--gray-800)", marginBottom:6, fontFamily:"var(--font-body)", letterSpacing:.2 }}>{label}{required && <span style={{ color:"var(--red)", marginLeft:2 }}>*</span>}</label>}
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
      style={{ width:"100%", padding:"10px 14px", border:"1.5px solid var(--gray-200)", borderRadius:"var(--radius)", fontSize:14, fontFamily:"var(--font-body)", color:"var(--gray-800)", outline:"none", transition:"border-color var(--transition)", background:"var(--white)", ...style }}
      onFocus={e=>e.target.style.borderColor="var(--navy)"}
      onBlur={e=>e.target.style.borderColor="var(--gray-200)"} />
  </div>
);

const TextArea = ({ label, value, onChange, placeholder="", rows=4, required=false }) => (
  <div style={{ marginBottom:16 }}>
    {label && <label style={{ display:"block", fontWeight:700, fontSize:13, color:"var(--gray-800)", marginBottom:6, fontFamily:"var(--font-body)" }}>{label}{required && <span style={{ color:"var(--red)", marginLeft:2 }}>*</span>}</label>}
    <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows} required={required}
      style={{ width:"100%", padding:"10px 14px", border:"1.5px solid var(--gray-200)", borderRadius:"var(--radius)", fontSize:14, fontFamily:"var(--font-body)", color:"var(--gray-800)", outline:"none", resize:"vertical", transition:"border-color var(--transition)" }}
      onFocus={e=>e.target.style.borderColor="var(--navy)"}
      onBlur={e=>e.target.style.borderColor="var(--gray-200)"} />
  </div>
);

const Select = ({ label, value, onChange, options=[], required=false }) => (
  <div style={{ marginBottom:16 }}>
    {label && <label style={{ display:"block", fontWeight:700, fontSize:13, color:"var(--gray-800)", marginBottom:6, fontFamily:"var(--font-body)" }}>{label}{required && <span style={{ color:"var(--red)", marginLeft:2 }}>*</span>}</label>}
    <select value={value} onChange={onChange} required={required}
      style={{ width:"100%", padding:"10px 14px", border:"1.5px solid var(--gray-200)", borderRadius:"var(--radius)", fontSize:14, fontFamily:"var(--font-body)", color:"var(--gray-800)", background:"var(--white)", outline:"none" }}
      onFocus={e=>e.target.style.borderColor="var(--navy)"}
      onBlur={e=>e.target.style.borderColor="var(--gray-200)"}>
      {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Card = ({ children, style={}, hover=true }) => {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{ background:"var(--white)", border:"1px solid var(--gray-200)", borderRadius:8, padding:24, boxShadow:h&&hover?"var(--shadow-md)":"var(--shadow-sm)", transition:"all var(--transition)", transform:h&&hover?"translateY(-2px)":"none", ...style }}>
      {children}
    </div>
  );
};

const Modal = ({ title, onClose, children, width=520 }) => (
  <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.55)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:16, animation:"fadeIn .2s ease" }} onClick={e=>e.target===e.currentTarget&&onClose()}>
    <div style={{ background:"var(--white)", borderRadius:10, width:"100%", maxWidth:width, maxHeight:"90vh", overflow:"auto", boxShadow:"var(--shadow-lg)", animation:"fadeUp .25s ease" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"20px 24px", borderBottom:"1px solid var(--gray-200)", position:"sticky", top:0, background:"var(--white)", zIndex:1 }}>
        <h3 style={{ fontFamily:"var(--font-display)", fontSize:18, color:"var(--navy)" }}>{title}</h3>
        <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--gray-400)", padding:4, display:"flex", alignItems:"center" }}>
          <X size={20} />
        </button>
      </div>
      <div style={{ padding:24 }}>{children}</div>
    </div>
  </div>
);

const Avatar = ({ initials, size=36, bg="var(--navy)" }) => (
  <div style={{ width:size, height:size, borderRadius:"50%", background:bg, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.35, fontWeight:700, fontFamily:"var(--font-body)", flexShrink:0 }}>
    {initials}
  </div>
);

const SectionTitle = ({ eyebrow, title, sub, center=true }) => (
  <div style={{ marginBottom:48, textAlign:center?"center":"left" }}>
    {eyebrow && <div style={{ fontFamily:"var(--font-body)", fontSize:12, fontWeight:900, letterSpacing:2.5, color:"var(--gold)", textTransform:"uppercase", marginBottom:10 }}>{eyebrow}</div>}
    <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(26px,3.5vw,38px)", fontWeight:700, color:"var(--navy)", lineHeight:1.2, marginBottom:12 }}>{title}</h2>
    {sub && <p style={{ color:"var(--gray-600)", fontSize:16, maxWidth:620, margin:center?"0 auto":"0", lineHeight:1.7 }}>{sub}</p>}
    <div style={{ width:50, height:3, background:"var(--gold)", borderRadius:2, margin:center?"16px auto 0":"16px 0 0" }} />
  </div>
);

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage, user, setUser, setShowLogin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { key:"home",   label:"Beranda" },
    { key:"about",  label:"Tentang" },
    { key:"focus",  label:"Fokus & Ruang Lingkup" },
    { key:"team",   label:"Tim Editorial" },
    { key:"ethics", label:"Etika Publikasi" },
    { key:"guidelines", label:"Panduan Penulis" },
    { key:"archive",label:"Arsip" },
    { key:"contact",label:"Kontak" },
  ];

  const scrollStyle = {
    position:"fixed", top:0, left:0, right:0, zIndex:200,
    background: scrolled ? "rgba(21,34,56,.97)" : "var(--navy)",
    backdropFilter: scrolled ? "blur(10px)" : "none",
    boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.25)" : "none",
    transition:"all var(--transition)",
  };

  return (
    <nav style={scrollStyle}>
      {/* Top bar */}
      <div style={{ background:"rgba(0,0,0,.25)", padding:"5px 0", borderBottom:"1px solid rgba(255,255,255,.08)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ color:"rgba(255,255,255,.6)", fontSize:12, fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:5 }}>
            <Mail size={11}/> journal@univ.ac.id &nbsp;|&nbsp; p-ISSN: 2580-1234 &nbsp;|&nbsp; e-ISSN: 2580-5678
          </span>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            {!user
              ? <button onClick={()=>setShowLogin(true)} style={{ background:"var(--gold)", color:"#fff", border:"none", padding:"4px 14px", borderRadius:20, fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"var(--font-body)" }}>Login</button>
              : <>
                  <span style={{ color:"rgba(255,255,255,.7)", fontSize:12 }}>{user.name}</span>
                  <button onClick={()=>setPage("dashboard")} style={{ background:"var(--gold)", color:"#fff", border:"none", padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"var(--font-body)" }}>Dashboard</button>
                  <button onClick={()=>{setUser(null);setPage("home");}} style={{ background:"transparent", color:"rgba(255,255,255,.6)", border:"none", fontSize:12, cursor:"pointer", fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:4 }}>
                    <LogOut size={12}/> Keluar
                  </button>
                </>
            }
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
        {/* Logo */}
        <div onClick={()=>setPage("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:42, height:42, background:"var(--gold)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <BookOpen size={20} color="var(--navy)" />
          </div>
          <div>
            <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"#fff", lineHeight:1.1 }}>JURNAL TEKNOLOGI</div>
            <div style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize:11, color:"var(--gold-light)", lineHeight:1 }}>Informasi &amp; Komunikasi</div>
          </div>
        </div>

        {/* Desktop links */}
        <div style={{ display:"flex", gap:4, alignItems:"center" }} className="desktop-nav">
          {navLinks.slice(0,5).map(l => (
            <button key={l.key} onClick={()=>setPage(l.key)}
              style={{ background:"none", border:"none", color:page===l.key?"var(--gold-light)":"rgba(255,255,255,.78)", fontSize:13, fontWeight:page===l.key?700:400, cursor:"pointer", padding:"8px 10px", fontFamily:"var(--font-body)", letterSpacing:.2, borderBottom:page===l.key?"2px solid var(--gold)":"2px solid transparent", transition:"all .15s" }}>
              {l.label}
            </button>
          ))}
          {/* More dropdown */}
          <div style={{ position:"relative" }} onMouseEnter={()=>setDropOpen(true)} onMouseLeave={()=>setDropOpen(false)}>
            <button style={{ background:"none", border:"none", color:"rgba(255,255,255,.78)", fontSize:13, cursor:"pointer", padding:"8px 10px", fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:4 }}>
              Lainnya <ChevronDown size={14}/>
            </button>
            {dropOpen && (
              <div style={{ position:"absolute", top:"100%", right:0, background:"var(--white)", border:"1px solid var(--gray-200)", borderRadius:8, minWidth:190, boxShadow:"var(--shadow-lg)", animation:"slideDown .15s ease", overflow:"hidden", zIndex:300 }}>
                {navLinks.slice(5).map(l=>(
                  <button key={l.key} onClick={()=>{setPage(l.key);setDropOpen(false);}}
                    style={{ display:"block", width:"100%", textAlign:"left", padding:"11px 18px", background:"none", border:"none", fontSize:13, color:"var(--gray-800)", cursor:"pointer", fontFamily:"var(--font-body)", transition:"background .12s" }}
                    onMouseEnter={e=>e.target.style.background="var(--cream)"}
                    onMouseLeave={e=>e.target.style.background="none"}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button onClick={()=>setMenuOpen(!menuOpen)} style={{ background:"none", border:"none", color:"#fff", fontSize:22, cursor:"pointer", display:"none", padding:4 }} className="mobile-toggle">
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background:"var(--navy-light)", borderTop:"1px solid rgba(255,255,255,.1)", padding:"8px 0" }}>
          {navLinks.map(l=>(
            <button key={l.key} onClick={()=>{setPage(l.key);setMenuOpen(false);}}
              style={{ display:"block", width:"100%", textAlign:"left", padding:"12px 24px", background:"none", border:"none", color:page===l.key?"var(--gold-light)":"rgba(255,255,255,.8)", fontSize:14, cursor:"pointer", fontFamily:"var(--font-body)" }}>
              {l.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:900px){
          .desktop-nav { display:none !important; }
          .mobile-toggle { display:block !important; }
        }
      `}</style>
    </nav>
  );
};

// ─── FOOTER ──────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer style={{ background:"var(--navy)", color:"rgba(255,255,255,.75)", paddingTop:60, paddingBottom:0, marginTop:"auto" }}>
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:40, paddingBottom:40, borderBottom:"1px solid rgba(255,255,255,.1)" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
            <div style={{ width:38, height:38, background:"var(--gold)", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <BookOpen size={18} color="var(--navy)" />
            </div>
            <div>
              <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:14, color:"#fff" }}>JURNAL TEKNOLOGI</div>
              <div style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize:10, color:"var(--gold-light)" }}>Informasi &amp; Komunikasi</div>
            </div>
          </div>
          <p style={{ fontSize:13, lineHeight:1.8, color:"rgba(255,255,255,.6)" }}>
            Jurnal ilmiah peer-reviewed yang diterbitkan oleh Universitas Teknologi Komunikasi. Fokus pada riset teknologi informasi dan komputer.
          </p>
          <div style={{ marginTop:16, display:"flex", gap:10 }}>
            {[Globe, Mail, Globe, Globe].map((Icon, i) => (
              <div key={i} style={{ width:32, height:32, background:"rgba(255,255,255,.1)", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"rgba(255,255,255,.7)" }}>
                <Icon size={14}/>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"var(--gold-light)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:14 }}>Navigasi</h4>
          {[["home","Beranda"],["about","Tentang Journal"],["focus","Fokus & Ruang Lingkup"],["team","Tim Editorial"],["archive","Arsip Jurnal"],["contact","Kontak"]].map(([k,l])=>(
            <div key={k} style={{ marginBottom:8 }}>
              <button onClick={()=>setPage(k)} style={{ background:"none", border:"none", color:"rgba(255,255,255,.65)", fontSize:13, cursor:"pointer", fontFamily:"var(--font-body)", padding:0, display:"flex", alignItems:"center", gap:5, transition:"color .15s" }}
                onMouseEnter={e=>e.currentTarget.style.color="var(--gold-light)"}
                onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.65)"}>
                <ChevronRight size={12}/> {l}
              </button>
            </div>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"var(--gold-light)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:14 }}>Informasi Jurnal</h4>
          {[["p-ISSN","2580-1234"],["e-ISSN","2580-5678"],["Frekuensi","3 kali setahun"],["Bahasa","Indonesia & Inggris"],["Terindeks","DOAJ, Sinta, Google Scholar"],["DOI","10.12345/jtin"]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", gap:8, marginBottom:6, fontSize:13 }}>
              <span style={{ color:"rgba(255,255,255,.5)", minWidth:80 }}>{k}:</span>
              <span style={{ color:"rgba(255,255,255,.8)" }}>{v}</span>
            </div>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"var(--gold-light)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:14 }}>Newsletter</h4>
          <p style={{ fontSize:13, color:"rgba(255,255,255,.6)", marginBottom:14, lineHeight:1.7 }}>Daftar untuk mendapatkan notifikasi edisi terbaru dan artikel pilihan.</p>
          <div style={{ display:"flex", gap:8 }}>
            <input placeholder="Email Anda" style={{ flex:1, padding:"9px 12px", borderRadius:"var(--radius)", border:"1px solid rgba(255,255,255,.2)", background:"rgba(255,255,255,.08)", color:"#fff", fontSize:13, outline:"none", fontFamily:"var(--font-body)" }} />
            <button style={{ background:"var(--gold)", color:"#fff", border:"none", padding:"9px 14px", borderRadius:"var(--radius)", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:5 }}>
              <Send size={13}/> Daftar
            </button>
          </div>
        </div>
      </div>
    </div>
    <div style={{ background:"rgba(0,0,0,.2)", padding:"16px 24px", textAlign:"center" }}>
      <p style={{ fontSize:12, color:"rgba(255,255,255,.45)", fontFamily:"var(--font-body)" }}>
        © 2024 Jurnal Teknologi Informasi & Komunikasi — Universitas Teknologi Komunikasi. Semua hak dilindungi. | Berlisensi CC BY 4.0
      </p>
    </div>
  </footer>
);

// ─── LOGIN MODAL ─────────────────────────────────────────────────────────────
const LoginModal = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("login");

  const handleLogin = async () => {
    setLoading(true); setError("");
    await new Promise(r=>setTimeout(r,800));
    const found = USERS.find(u=>u.email===email && u.password===pass);
    if(found) { onLogin(found); onClose(); }
    else { setError("Email atau password salah. Coba: admin@univ.ac.id / admin123"); }
    setLoading(false);
  };

  const demoLogin = (u) => { onLogin(u); onClose(); };

  return (
    <Modal title={tab==="login"?"Masuk ke Sistem":"Daftar Akun Baru"} onClose={onClose}>
      {/* Tabs */}
      <div style={{ display:"flex", gap:0, marginBottom:24, border:"1px solid var(--gray-200)", borderRadius:"var(--radius)", overflow:"hidden" }}>
        {["login","register"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ flex:1, padding:"10px", background:tab===t?"var(--navy)":"var(--white)", color:tab===t?"#fff":"var(--gray-600)", border:"none", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"var(--font-body)", transition:"all .15s" }}>
            {t==="login"?"Masuk":"Daftar"}
          </button>
        ))}
      </div>

      {tab==="login" ? <>
        <Input label="Alamat Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email@kampus.ac.id" required />
        <Input label="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" required />
        {error && <div style={{ background:"#fee2e2", color:"var(--red)", padding:"10px 14px", borderRadius:"var(--radius)", fontSize:13, marginBottom:16 }}>{error}</div>}
        <Btn onClick={handleLogin} style={{ width:"100%", marginBottom:20 }} disabled={loading}>
          {loading ? <><Clock size={14}/> Memproses...</> : <>Masuk <ArrowRight size={14}/></>}
        </Btn>

        {/* Demo accounts */}
        <div style={{ borderTop:"1px solid var(--gray-200)", paddingTop:16 }}>
          <p style={{ fontSize:12, color:"var(--gray-400)", marginBottom:10, textAlign:"center", fontFamily:"var(--font-body)" }}>— Demo Login Cepat —</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {USERS.map(u=>(
              <button key={u.id} onClick={()=>demoLogin(u)} style={{ padding:"8px 12px", border:"1px solid var(--gray-200)", borderRadius:"var(--radius)", background:"var(--cream)", cursor:"pointer", fontFamily:"var(--font-body)", fontSize:12 }}>
                <div style={{ fontWeight:700, color:"var(--navy)", textTransform:"capitalize" }}>{u.role}</div>
                <div style={{ color:"var(--gray-400)", fontSize:11 }}>{u.name.split(" ")[0]}</div>
              </button>
            ))}
          </div>
        </div>
      </> : <>
        <Input label="Nama Lengkap" value="" onChange={()=>{}} placeholder="Dr. Nama Anda, M.T." required />
        <Input label="Email Institusi" type="email" value="" onChange={()=>{}} placeholder="nama@institusi.ac.id" required />
        <Input label="Afiliasi / Institusi" value="" onChange={()=>{}} placeholder="Universitas ..." required />
        <Input label="Password" type="password" value="" onChange={()=>{}} placeholder="Min. 8 karakter" required />
        <Select label="Daftar sebagai" value="author" onChange={()=>{}} options={[{value:"author",label:"Author (Penulis)"},{value:"reviewer",label:"Reviewer (Calon)"}]} />
        <Btn style={{ width:"100%" }}>Daftar Akun</Btn>
        <p style={{ fontSize:12, color:"var(--gray-400)", marginTop:12, textAlign:"center" }}>Pendaftaran reviewer memerlukan verifikasi oleh editor.</p>
      </>}
    </Modal>
  );
};

// ─── ARTICLE DETAIL MODAL ────────────────────────────────────────────────────
const ArticleDetailModal = ({ article, onClose }) => (
  <Modal title="Detail Artikel" onClose={onClose} width={720}>
    <div style={{ marginBottom:8 }}>
      <Badge status={article.status} />
      {article.doi && <span style={{ marginLeft:8, fontSize:12, color:"var(--blue)", fontFamily:"var(--font-mono)" }}>DOI: {article.doi}</span>}
    </div>
    <h2 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", margin:"12px 0 8px", lineHeight:1.3 }}>{article.title}</h2>
    <p style={{ fontSize:14, color:"var(--gray-600)", marginBottom:4 }}><strong>Penulis:</strong> {article.author}</p>
    <p style={{ fontSize:14, color:"var(--gray-600)", marginBottom:4 }}><strong>Afiliasi:</strong> {article.affiliation}</p>
    {article.status==="published" && (
      <p style={{ fontSize:14, color:"var(--gray-600)", marginBottom:16 }}>
        <strong>Diterbitkan:</strong> Vol.{article.volume} No.{article.issue} ({article.year}), hlm. {article.pages}
      </p>
    )}

    <div style={{ background:"var(--cream)", borderRadius:6, padding:16, marginBottom:16 }}>
      <h4 style={{ fontFamily:"var(--font-display)", fontSize:14, color:"var(--navy)", marginBottom:8 }}>Abstrak</h4>
      <p style={{ fontSize:14, lineHeight:1.8, color:"var(--gray-800)" }}>{article.abstract}</p>
    </div>

    <div style={{ marginBottom:16 }}>
      <h4 style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"var(--gray-600)", marginBottom:8 }}>Kata Kunci</h4>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {article.keywords.map(k=>(
          <span key={k} style={{ padding:"4px 12px", background:"rgba(21,34,56,.08)", borderRadius:20, fontSize:12, color:"var(--navy)", fontFamily:"var(--font-body)" }}>{k}</span>
        ))}
      </div>
    </div>

    {article.status==="published" && (
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:20 }}>
        {[[Eye,"Views",article.views],[Download,"Downloads",article.downloads],[Calendar,"Terbit",article.publishedDate]].map(([Ic,l,v])=>(
          <div key={l} style={{ background:"var(--gray-100)", borderRadius:6, padding:"12px", textAlign:"center" }}>
            <div style={{ display:"flex", justifyContent:"center", marginBottom:6, color:"var(--navy)" }}><Ic size={18}/></div>
            <div style={{ fontWeight:700, fontSize:16, color:"var(--navy)" }}>{v}</div>
            <div style={{ fontSize:11, color:"var(--gray-400)" }}>{l}</div>
          </div>
        ))}
      </div>
    )}

    {article.status==="published" && (
      <div style={{ display:"flex", gap:10 }}>
        <Btn variant="gold" size="sm"><Download size={13}/> Unduh PDF</Btn>
        <Btn variant="outline" size="sm"><Link size={13}/> Kutip Artikel</Btn>
        <Btn variant="ghost" size="sm"><Copy size={13}/> Salin DOI</Btn>
      </div>
    )}
  </Modal>
);

// ─── PAGE: HOME ──────────────────────────────────────────────────────────────
const HomePage = ({ setPage, setShowLogin, user, articles }) => {
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const published = articles.filter(a=>a.status==="published");

  const filtered = published.filter(a =>
    !search || a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.author.toLowerCase().includes(search.toLowerCase()) ||
    a.keywords.some(k=>k.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg, var(--navy) 0%, #0f1e38 60%, #1a3055 100%)", minHeight:520, display:"flex", alignItems:"center", paddingTop:130, paddingBottom:60, position:"relative", overflow:"hidden" }}>
        {/* Decorative */}
        <div style={{ position:"absolute", top:-60, right:-60, width:400, height:400, borderRadius:"50%", border:"1px solid rgba(201,145,42,.12)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:40, right:40, width:250, height:250, borderRadius:"50%", border:"1px solid rgba(201,145,42,.08)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-80, left:-80, width:300, height:300, background:"radial-gradient(circle, rgba(201,145,42,.06) 0%, transparent 70%)", pointerEvents:"none" }} />

        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", width:"100%" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
            <div className="fade-up">
              <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:16, textTransform:"uppercase" }}>
                Peer-Reviewed Journal · Volume 5, 2024
              </div>
              <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(32px,4vw,52px)", fontWeight:900, color:"#fff", lineHeight:1.15, marginBottom:20 }}>
                Jurnal Teknologi<br/>
                <em style={{ color:"var(--gold-light)", fontStyle:"italic" }}>Informasi &amp; Komunikasi</em>
              </h1>
              <p style={{ fontSize:16, color:"rgba(255,255,255,.7)", lineHeight:1.8, marginBottom:28, maxWidth:480 }}>
                Publikasi ilmiah terkemuka di bidang teknologi informasi, komputer, dan sistem cerdas. Terindeks DOAJ, Sinta 2, dan Google Scholar.
              </p>

              {/* Search */}
              <div style={{ display:"flex", background:"rgba(255,255,255,.1)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,.2)", borderRadius:8, overflow:"hidden", maxWidth:500 }}>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari artikel, penulis, kata kunci..."
                  style={{ flex:1, padding:"14px 18px", background:"none", border:"none", color:"#fff", fontSize:14, fontFamily:"var(--font-body)", outline:"none" }} />
                <button style={{ padding:"14px 20px", background:"var(--gold)", border:"none", color:"#fff", cursor:"pointer", display:"flex", alignItems:"center" }}><Search size={18}/></button>
              </div>

              <div style={{ marginTop:24, display:"flex", gap:12, flexWrap:"wrap" }}>
                <Btn variant="gold" onClick={()=>setPage("archive")}><Archive size={14}/> Jelajahi Arsip</Btn>
                {!user
                  ? <Btn variant="outline" style={{ color:"#fff", borderColor:"rgba(255,255,255,.4)" }} onClick={()=>setShowLogin(true)}><Upload size={14}/> Submit Artikel</Btn>
                  : <Btn variant="outline" style={{ color:"#fff", borderColor:"rgba(255,255,255,.4)" }} onClick={()=>setPage("dashboard")}><LayoutDashboard size={14}/> Dashboard Saya</Btn>
                }
              </div>
            </div>

            {/* Stats card */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                { Icon:FileText, n:"247+",    l:"Artikel Diterbitkan" },
                { Icon:PenLine,  n:"1.240+",  l:"Penulis Terdaftar" },
                { Icon:Search,   n:"85+",     l:"Reviewer Aktif" },
                { Icon:Download, n:"12.500+", l:"Total Unduhan" },
              ].map(s=>(
                <div key={s.l} style={{ background:"rgba(255,255,255,.07)", border:"1px solid rgba(255,255,255,.1)", borderRadius:8, padding:"20px", textAlign:"center", backdropFilter:"blur(4px)" }}>
                  <div style={{ display:"flex", justifyContent:"center", marginBottom:6, color:"var(--gold-light)" }}><s.Icon size={28}/></div>
                  <div style={{ fontFamily:"var(--font-display)", fontSize:28, fontWeight:700, color:"var(--gold-light)" }}>{s.n}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,.6)", marginTop:4, fontFamily:"var(--font-body)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Indexing bar */}
      <div style={{ background:"var(--gold)", padding:"12px 0" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", gap:32, overflowX:"auto" }}>
          <span style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:12, color:"var(--navy)", letterSpacing:1, textTransform:"uppercase", flexShrink:0, display:"flex", alignItems:"center", gap:6 }}>
            <Award size={14} color="var(--navy)"/> Terindeks di:</span>
          {["DOAJ","Sinta 2","Google Scholar","Crossref","GARUDA","BASE"].map(i=>(
            <span key={i} style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"var(--navy)", flexShrink:0 }}>{i}</span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
        {/* Latest articles */}
        <div style={{ padding:"64px 0 0" }}>
          <SectionTitle eyebrow="Terbaru" title={search ? `Hasil Pencarian: "${search}"` : "Artikel Terbaru"} sub={search ? undefined : "Artikel pilihan dari edisi terkini yang telah melalui proses peer-review ketat."} />

          {filtered.length === 0 && (
            <div style={{ textAlign:"center", padding:"40px 0", color:"var(--gray-400)" }}>
              <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}><Search size={40}/></div>
              <p>Tidak ada artikel ditemukan untuk "{search}"</p>
            </div>
          )}

          <div style={{ display:"grid", gap:20 }}>
            {(search ? filtered : filtered.slice(0,5)).map((a,i)=>(
              <div key={a.id} className="fade-up" style={{ animationDelay:`${i*0.08}s` }}>
                <Card style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:20, alignItems:"start" }}>
                  <div>
                    <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8, flexWrap:"wrap" }}>
                      <Badge status={a.status} />
                      <span style={{ fontSize:12, color:"var(--gray-400)", fontFamily:"var(--font-body)" }}>{a.category}</span>
                      <span style={{ fontSize:12, color:"var(--gray-400)" }}>·</span>
                      <span style={{ fontSize:12, color:"var(--gray-400)" }}>Vol.{a.volume} No.{a.issue} ({a.year})</span>
                    </div>
                    <h3 onClick={()=>setSelectedArticle(a)} style={{ fontFamily:"var(--font-display)", fontSize:17, color:"var(--navy)", marginBottom:8, lineHeight:1.35, cursor:"pointer" }}
                      onMouseEnter={e=>e.target.style.color="var(--gold)"}
                      onMouseLeave={e=>e.target.style.color="var(--navy)"}>
                      {a.title}
                    </h3>
                    <p style={{ fontSize:13, color:"var(--gray-600)", marginBottom:8 }}>{a.author} · <em>{a.affiliation}</em></p>
                    <p style={{ fontSize:13, color:"var(--gray-600)", lineHeight:1.7, marginBottom:10 }}>{a.abstract.substring(0,200)}...</p>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                      {a.keywords.map(k=>(
                        <span key={k} style={{ fontSize:11, padding:"2px 10px", background:"rgba(21,34,56,.07)", borderRadius:20, color:"var(--navy)", fontFamily:"var(--font-body)" }}>{k}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    {a.doi && <div style={{ fontSize:11, color:"var(--blue)", marginBottom:8, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:3 }}><Hash size={10}/>DOI</div>}
                    <div style={{ fontSize:12, color:"var(--gray-400)", marginBottom:6, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:4 }}><Eye size={12}/> {a.views}</div>
                    <div style={{ fontSize:12, color:"var(--gray-400)", marginBottom:12, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:4 }}><Download size={12}/> {a.downloads}</div>
                    <Btn size="sm" variant="outline" onClick={()=>setSelectedArticle(a)}>Lihat <ArrowRight size={12}/></Btn>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {!search && published.length > 5 && (
            <div style={{ textAlign:"center", marginTop:32 }}>
              <Btn variant="outline" onClick={()=>setPage("archive")}><Archive size={13}/> Lihat Semua Artikel</Btn>
            </div>
          )}
        </div>

        {/* Announcements + Call for Papers */}
        <div style={{ padding:"64px 0", display:"grid", gridTemplateColumns:"1fr 1fr", gap:32 }}>
          <Card>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", marginBottom:20, paddingBottom:12, borderBottom:"2px solid var(--gold)", display:"flex", alignItems:"center", gap:8 }}>
              <Megaphone size={20} color="var(--gold)"/> Pengumuman
            </h3>
            {[
              { urgent:true,  date:"15 Nov 2024", text:"Call for Papers Vol.5 No.3 — Deadline: 30 November 2024" },
              { urgent:false, date:"10 Nov 2024", text:"Sistem baru untuk submit artikel sudah aktif. Panduan tersedia di menu Author Guidelines." },
              { urgent:false, date:"01 Nov 2024", text:"Vol.5 No.2 resmi diterbitkan — 4 artikel baru tersedia untuk diunduh." },
              { urgent:false, date:"20 Okt 2024", text:"Jurnal JTIN berhasil mendapatkan akreditasi Sinta 2 dari Kemdikbud." },
            ].map((a,i)=>(
              <div key={i} style={{ display:"flex", gap:12, paddingBottom:12, marginBottom:12, borderBottom:i<3?"1px solid var(--gray-100)":"none" }}>
                <div style={{ width:44, height:44, background:a.urgent?"rgba(192,57,43,.1)":"var(--cream)", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:a.urgent?"var(--red)":"var(--navy)" }}>
                  {a.urgent ? <AlertTriangle size={18}/> : <Bookmark size={16}/>}
                </div>
                <div>
                  <p style={{ fontSize:13, color:"var(--gray-800)", lineHeight:1.6, marginBottom:3 }}>{a.text}</p>
                  <span style={{ fontSize:11, color:"var(--gray-400)", display:"flex", alignItems:"center", gap:4 }}><Calendar size={10}/>{a.date}</span>
                </div>
              </div>
            ))}
          </Card>

          <Card style={{ background:"linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)", color:"#fff" }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--gold-light)", marginBottom:8, display:"flex", alignItems:"center", gap:8 }}>
              <FileEdit size={20}/> Call for Papers
            </h3>
            <p style={{ fontSize:13, color:"rgba(255,255,255,.7)", marginBottom:20 }}>Vol. 5, No. 3 — Oktober 2024</p>
            <div style={{ background:"rgba(201,145,42,.15)", border:"1px solid rgba(201,145,42,.3)", borderRadius:6, padding:16, marginBottom:20 }}>
              <p style={{ fontSize:13, color:"rgba(255,255,255,.9)", lineHeight:1.7 }}>
                Kami mengundang para peneliti dan akademisi untuk mengirimkan manuskrip terbaik di bidang:
              </p>
              <ul style={{ marginTop:10, paddingLeft:0, listStyle:"none" }}>
                {["Kecerdasan Buatan & Machine Learning","Internet of Things","Keamanan Informasi","Sistem Basis Data","Rekayasa Perangkat Lunak"].map(t=>(
                  <li key={t} style={{ marginBottom:5, color:"rgba(255,255,255,.8)", fontSize:13, display:"flex", alignItems:"center", gap:8 }}>
                    <ChevronRight size={13} color="var(--gold-light)"/> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
              {[[Calendar,"Deadline Submit","30 Nov 2024"],[MailOpen,"Notifikasi Hasil","20 Des 2024"],[Pencil,"Revisi Akhir","5 Jan 2025"],[CalendarDays,"Publikasi","15 Jan 2025"]].map(([Ic,l,v])=>(
                <div key={l} style={{ background:"rgba(255,255,255,.06)", borderRadius:6, padding:"10px 12px" }}>
                  <div style={{ fontSize:11, color:"rgba(255,255,255,.5)", marginBottom:4, display:"flex", alignItems:"center", gap:5 }}><Ic size={11}/>{l}</div>
                  <div style={{ fontSize:13, fontWeight:700, color:"var(--gold-light)" }}>{v}</div>
                </div>
              ))}
            </div>
            <Btn variant="gold" style={{ width:"100%", justifyContent:"center" }} onClick={()=>setPage("guidelines")}>
              <Upload size={14}/> Submit Artikel Sekarang
            </Btn>
          </Card>
        </div>
      </div>

      {selectedArticle && <ArticleDetailModal article={selectedArticle} onClose={()=>setSelectedArticle(null)} />}
    </div>
  );
};

// ─── PAGE: ABOUT ─────────────────────────────────────────────────────────────
const AboutPage = () => (
  <div style={{ paddingTop:100, minHeight:"100vh" }}>
    <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Tentang Kami</div>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700, lineHeight:1.2, marginBottom:16 }}>
          Jurnal Teknologi Informasi &amp; Komunikasi
        </h1>
        <p style={{ color:"rgba(255,255,255,.7)", fontSize:15, lineHeight:1.8 }}>
          Media publikasi ilmiah peer-reviewed di bidang teknologi informasi dan komputer yang diterbitkan oleh Universitas Teknologi Komunikasi sejak 2018.
        </p>
      </div>
    </div>

    <div style={{ maxWidth:900, margin:"0 auto", padding:"0 24px 80px" }}>
      {[
        { title:"Sejarah Jurnal", content:"Jurnal Teknologi Informasi & Komunikasi (JTIN) pertama kali diterbitkan pada tahun 2018 oleh Lembaga Penelitian dan Pengabdian Masyarakat (LPPM) Universitas Teknologi Komunikasi. Jurnal ini lahir dari kebutuhan akan media publikasi ilmiah berkualitas tinggi yang memfasilitasi peneliti Indonesia dalam mendesiminasikan hasil riset di bidang teknologi informasi dan komputer.\n\nDalam perjalanannya, JTIN terus berkembang dan meningkatkan standar kualitasnya. Pada tahun 2020, jurnal ini berhasil mendapatkan akreditasi Sinta 3, dan pada tahun 2024 berhasil naik peringkat menjadi Sinta 2 — pengakuan tertinggi bagi jurnal nasional Indonesia." },
        { title:"Visi", content:"Menjadi jurnal ilmiah bereputasi internasional yang menjadi rujukan utama bagi para peneliti dan akademisi di bidang teknologi informasi dan komputer, khususnya dalam konteks pengembangan teknologi untuk kemajuan bangsa Indonesia." },
        { title:"Misi", content:"1. Menerbitkan artikel ilmiah berkualitas tinggi yang telah melalui proses peer-review ketat dan transparan.\n2. Mendorong kolaborasi riset antar institusi pendidikan dan industri di Indonesia maupun internasional.\n3. Memfasilitasi diseminasi ilmu pengetahuan di bidang teknologi informasi yang bermanfaat bagi masyarakat.\n4. Meningkatkan standar penulisan ilmiah peneliti Indonesia di kancah internasional.\n5. Mendukung program Merdeka Belajar-Kampus Merdeka melalui platform publikasi yang aksesibel." },
        { title:"Informasi Penerbitan", content:"JTIN diterbitkan tiga kali dalam setahun pada bulan Januari, April, dan Oktober. Setiap edisi memuat 8-12 artikel ilmiah yang mencakup berbagai subdisiplin dalam teknologi informasi dan komputer. Seluruh artikel dapat diakses secara gratis (open access) sesuai prinsip Budapest Open Access Initiative." },
      ].map((s,i)=>(
        <Card key={i} style={{ marginBottom:20 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--navy)", marginBottom:14, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>{s.title}</h2>
          {s.content.split("\n").map((p,j)=><p key={j} style={{ fontSize:14, lineHeight:1.85, color:"var(--gray-800)", marginBottom:8 }}>{p}</p>)}
        </Card>
      ))}

      {/* Accreditation */}
      <Card>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--navy)", marginBottom:20, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>Akreditasi &amp; Indeksasi</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:16 }}>
          {[
            { name:"Sinta 2", desc:"Kemdikbud RI", color:"#1a7a4a" },
            { name:"DOAJ", desc:"Directory of Open Access Journals", color:"#1d5fa8" },
            { name:"Crossref", desc:"DOI Provider", color:"#c0392b" },
            { name:"Google Scholar", desc:"Indexed", color:"#b45309" },
            { name:"GARUDA", desc:"Garba Rujukan Digital", color:"#9333ea" },
            { name:"BASE", desc:"Bielefeld Academic Search Engine", color:"#0891b2" },
          ].map(a=>(
            <div key={a.name} style={{ textAlign:"center", padding:"16px 12px", background:"var(--cream)", borderRadius:8, border:`2px solid ${a.color}20` }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:`${a.color}15`, border:`2px solid ${a.color}40`, margin:"0 auto 10px", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontWeight:900, fontSize:10, color:a.color, fontFamily:"var(--font-body)", textAlign:"center", lineHeight:1.2 }}>{a.name.substring(0,4)}</span>
              </div>
              <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>{a.name}</div>
              <div style={{ fontSize:10, color:"var(--gray-400)", marginTop:3 }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

// ─── PAGE: FOCUS & SCOPE ─────────────────────────────────────────────────────
const FocusPage = () => (
  <div style={{ paddingTop:100, minHeight:"100vh" }}>
    <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Ruang Lingkup</div>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700, lineHeight:1.2, marginBottom:16 }}>Fokus &amp; Ruang Lingkup</h1>
        <p style={{ color:"rgba(255,255,255,.7)", fontSize:15, lineHeight:1.8 }}>Bidang kajian yang menjadi fokus utama publikasi JTIN</p>
      </div>
    </div>
    <div style={{ maxWidth:1000, margin:"0 auto", padding:"0 24px 80px" }}>
      <Card style={{ marginBottom:32 }}>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--navy)", marginBottom:14 }}>Pernyataan Fokus</h2>
        <p style={{ fontSize:14, lineHeight:1.85, color:"var(--gray-800)" }}>
          Jurnal Teknologi Informasi & Komunikasi (JTIN) mempublikasikan artikel ilmiah original dan kajian ilmiah komprehensif di bidang teknologi informasi, ilmu komputer, dan teknik informatika. Prioritas diberikan pada penelitian yang memberikan kontribusi nyata terhadap pengembangan teknologi dan penerapannya dalam konteks Indonesia maupun global.
        </p>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
        {[
          { Icon:Brain,     title:"Kecerdasan Buatan & Machine Learning", topics:["Deep Learning & Neural Networks","Natural Language Processing","Computer Vision","Reinforcement Learning","Federated Learning","AI Ethics & Explainability"] },
          { Icon:Lock,      title:"Keamanan Informasi & Siber",           topics:["Kriptografi & Enkripsi","Keamanan Jaringan","Digital Forensik","Blockchain & Distributed Ledger","Privacy Engineering","Intrusion Detection Systems"] },
          { Icon:Globe,     title:"Sistem & Jaringan Terdistribusi",      topics:["Cloud Computing & Edge Computing","Software-Defined Networking","IoT & Embedded Systems","Sistem Terdistribusi","Komputasi Mobile","5G & Beyond Networks"] },
          { Icon:Database,  title:"Basis Data & Big Data",                topics:["Database Management Systems","Data Mining & Knowledge Discovery","Big Data Analytics","Data Warehousing","NoSQL & NewSQL","Data Quality & Governance"] },
          { Icon:Monitor,   title:"Rekayasa Perangkat Lunak",             topics:["Software Architecture & Design","Agile & DevOps","Software Testing & Quality","Human-Computer Interaction","Requirements Engineering","Software Maintenance"] },
          { Icon:BarChart2, title:"Sistem Informasi",                     topics:["Enterprise Resource Planning","Business Intelligence","Decision Support Systems","E-Government & E-Commerce","Health Information Systems","Geographic Information Systems"] },
        ].map(cat=>(
          <Card key={cat.title}>
            <div style={{ width:48, height:48, background:"rgba(21,34,56,.08)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12, color:"var(--navy)" }}>
              <cat.Icon size={26}/>
            </div>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:16, color:"var(--navy)", marginBottom:12, lineHeight:1.3 }}>{cat.title}</h3>
            <ul style={{ listStyle:"none", padding:0 }}>
              {cat.topics.map(t=>(
                <li key={t} style={{ fontSize:13, color:"var(--gray-600)", padding:"4px 0", borderBottom:"1px solid var(--gray-100)", display:"flex", alignItems:"center", gap:6 }}>
                  <ChevronRight size={12} color="var(--gold)"/> {t}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

// ─── PAGE: EDITORIAL TEAM ────────────────────────────────────────────────────
const TeamPage = () => (
  <div style={{ paddingTop:100, minHeight:"100vh" }}>
    <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Dewan Redaksi</div>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700 }}>Tim Editorial</h1>
      </div>
    </div>
    <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 24px 80px" }}>
      {[
        { label:"Pimpinan Redaksi", members:TEAM.slice(0,2) },
        { label:"Associate Editor", members:TEAM.slice(2,4) },
        { label:"Section & Copy Editor", members:TEAM.slice(4,6) },
        { label:"Dewan Reviewer", members:TEAM.slice(6,9) },
        { label:"Tim Teknis", members:TEAM.slice(9) },
      ].map(group=>(
        <div key={group.label} style={{ marginBottom:48 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", marginBottom:20, paddingBottom:10, borderBottom:"2px solid var(--gold)", display:"inline-block" }}>{group.label}</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
            {group.members.map(m=>(
              <Card key={m.name} style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
                <Avatar initials={m.avatar} size={52} bg={`hsl(${m.avatar.charCodeAt(0)*7%360},45%,30%)`} />
                <div>
                  <div style={{ fontSize:11, fontWeight:900, letterSpacing:1, color:"var(--gold)", textTransform:"uppercase", marginBottom:4 }}>{m.role}</div>
                  <h3 style={{ fontFamily:"var(--font-display)", fontSize:15, color:"var(--navy)", marginBottom:3 }}>{m.name}</h3>
                  <p style={{ fontSize:12, color:"var(--gray-400)", marginBottom:6 }}>{m.affil}</p>
                  <p style={{ fontSize:12, color:"var(--gray-600)", fontStyle:"italic" }}>{m.expertise}</p>
                  <a href={`mailto:${m.email}`} style={{ fontSize:11, color:"var(--blue)", display:"flex", alignItems:"center", gap:4, marginTop:6 }}><Mail size={11}/> {m.email}</a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── PAGE: ETHICS ─────────────────────────────────────────────────────────────
const EthicsPage = () => (
  <div style={{ paddingTop:100, minHeight:"100vh" }}>
    <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Kebijakan</div>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700 }}>Etika Publikasi</h1>
        <p style={{ color:"rgba(255,255,255,.7)", fontSize:15, lineHeight:1.8, marginTop:12 }}>Berdasarkan standar COPE (Committee on Publication Ethics)</p>
      </div>
    </div>
    <div style={{ maxWidth:900, margin:"0 auto", padding:"0 24px 80px" }}>
      {[
        { Icon:PenLine,    title:"Kewajiban Penulis",          items:["Menjamin orisinalitas karya dan tidak melakukan plagiarisme dalam bentuk apapun","Menyatakan semua sumber yang dikutip secara akurat dan lengkap","Melaporkan konflik kepentingan yang dapat mempengaruhi hasil penelitian","Tidak mengirimkan naskah yang sama secara bersamaan ke jurnal lain (dual submission)","Semua penulis yang tercantum harus berkontribusi nyata pada penelitian","Segera memberitahu editor jika ditemukan kesalahan signifikan dalam artikel yang diterbitkan","Menyertakan pernyataan ethical clearance untuk penelitian yang melibatkan manusia/hewan"] },
        { Icon:Search,     title:"Kewajiban Reviewer",         items:["Menjaga kerahasiaan naskah yang diterima untuk direview","Memberikan penilaian yang objektif, konstruktif, dan tepat waktu","Melaporkan potensi konflik kepentingan sebelum menerima tugas review","Tidak menggunakan ide atau data dari naskah yang direview untuk kepentingan pribadi","Menolak tugas review jika tidak memiliki kompetensi di bidang yang relevan","Memberikan komentar review yang substantif dan membantu peningkatan kualitas naskah","Menyelesaikan review dalam batas waktu yang disepakati"] },
        { Icon:Pencil,     title:"Kewajiban Editor",           items:["Menilai naskah secara adil berdasarkan kualitas ilmiah, bukan identitas penulis","Menjaga kerahasiaan semua informasi yang berkaitan dengan naskah yang dikirimkan","Mencegah konflik kepentingan antara editor, penulis, dan reviewer","Mengambil tindakan tegas terhadap pelanggaran etika publikasi","Memastikan proses review berjalan dengan metode double-blind peer-review","Merespons pertanyaan dan keluhan penulis secara tepat dan transparan","Menerbitkan koreksi atau retraksi artikel jika diperlukan"] },
        { Icon:ShieldCheck,title:"Kebijakan Anti-Plagiarisme", items:["Semua naskah wajib melewati cek plagiarisme menggunakan Turnitin atau iThenticate","Batas kesamaan yang dapat ditoleransi maksimal 20% (dengan pengecualian daftar pustaka)","Naskah dengan tingkat kesamaan di atas 20% akan langsung ditolak tanpa review","Ditemukan plagiarisme setelah publikasi akan mengakibatkan retraksi artikel","Self-plagiarism juga termasuk pelanggaran dan akan ditangani sesuai kebijakan COPE","Penulis yang terbukti melakukan plagiarisme akan dilarang submit selama 3 tahun"] },
      ].map(s=>(
        <Card key={s.title} style={{ marginBottom:20 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", marginBottom:14, paddingBottom:10, borderBottom:"2px solid var(--gold)", display:"flex", gap:10, alignItems:"center" }}>
            <s.Icon size={20} color="var(--gold)"/> {s.title}
          </h2>
          <ul style={{ listStyle:"none", padding:0 }}>
            {s.items.map((item,i)=>(
              <li key={i} style={{ fontSize:14, color:"var(--gray-800)", lineHeight:1.7, padding:"6px 0", borderBottom:i<s.items.length-1?"1px solid var(--gray-100)":"none", display:"flex", gap:10 }}>
                <Check size={16} color="var(--gold)" style={{ flexShrink:0, marginTop:3 }}/>{item}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  </div>
);

// ─── PAGE: AUTHOR GUIDELINES ─────────────────────────────────────────────────
const GuidelinesPage = ({ setShowLogin, user, setPage }) => (
  <div style={{ paddingTop:100, minHeight:"100vh" }}>
    <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
      <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Untuk Penulis</div>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700 }}>Panduan Penulis</h1>
        <p style={{ color:"rgba(255,255,255,.7)", fontSize:15, lineHeight:1.8, marginTop:12 }}>Baca panduan berikut sebelum mengirimkan naskah</p>
      </div>
    </div>
    <div style={{ maxWidth:1000, margin:"0 auto", padding:"0 24px 80px" }}>
      {/* Submit CTA */}
      <div style={{ background:"linear-gradient(135deg, var(--gold), #e8a020)", borderRadius:10, padding:"28px 32px", marginBottom:32, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
        <div>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--navy)", marginBottom:6 }}>Siap Submit Naskah?</h3>
          <p style={{ fontSize:14, color:"rgba(21,34,56,.7)" }}>Kirimkan manuskrip terbaik Anda melalui sistem online kami</p>
        </div>
        {user ? <Btn variant="primary" onClick={()=>setPage("dashboard")}><LayoutDashboard size={14}/> Pergi ke Dashboard</Btn>
               : <Btn variant="primary" onClick={()=>setShowLogin(true)}><Upload size={14}/> Login untuk Submit</Btn>}
      </div>

      {/* Workflow */}
      <Card style={{ marginBottom:24 }}>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", marginBottom:20, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>Alur Proses Review</h2>
        <div style={{ display:"flex", gap:0, overflowX:"auto", paddingBottom:8 }}>
          {[
            { Icon:Upload,      label:"Submit",      desc:"Author kirim naskah" },
            { Icon:CheckCircle, label:"Cek Editor",  desc:"Format & plagiarisme" },
            { Icon:Search,      label:"Peer Review", desc:"Double-blind review" },
            { Icon:Scale,       label:"Keputusan",   desc:"Accept/Revisi/Reject" },
            { Icon:Pencil,      label:"Revisi",      desc:"Author merevisi" },
            { Icon:FileText,    label:"Proof",       desc:"Proofreading & layout" },
            { Icon:Sparkles,    label:"Publish",     desc:"Artikel diterbitkan" },
          ].map((s,i,arr)=>(
            <div key={s.label} style={{ display:"flex", alignItems:"center", flexShrink:0 }}>
              <div style={{ textAlign:"center", width:100 }}>
                <div style={{ width:48, height:48, borderRadius:"50%", background:"var(--navy)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 8px" }}>
                  <s.Icon size={20}/>
                </div>
                <div style={{ fontWeight:700, fontSize:12, color:"var(--gold)", marginBottom:3 }}>Step {i+1}</div>
                <div style={{ fontWeight:700, fontSize:13, color:"var(--navy)" }}>{s.label}</div>
                <div style={{ fontSize:11, color:"var(--gray-400)", marginTop:2, lineHeight:1.4 }}>{s.desc}</div>
              </div>
              {i < arr.length-1 && <div style={{ width:24, height:2, background:"var(--gold)", flexShrink:0 }} />}
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:18, color:"var(--navy)", marginBottom:14, paddingBottom:10, borderBottom:"2px solid var(--gold)", display:"flex", alignItems:"center", gap:8 }}>
            <Layers size={16} color="var(--gold)"/> Format Naskah
          </h3>
          {[["Panjang","5,000 – 8,000 kata"],["Bahasa","Indonesia atau Inggris"],["Font","Times New Roman 12pt"],["Spasi","1,5 spasi"],["Margin","2.5 cm semua sisi"],["Format File","DOCX atau PDF"],["Template","Tersedia di website"],["Referensi","APA Style 7th Edition"]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid var(--gray-100)", fontSize:13 }}>
              <span style={{ color:"var(--gray-600)" }}>{k}</span><span style={{ fontWeight:700, color:"var(--navy)" }}>{v}</span>
            </div>
          ))}
        </Card>

        <Card>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:18, color:"var(--navy)", marginBottom:14, paddingBottom:10, borderBottom:"2px solid var(--gold)", display:"flex", alignItems:"center", gap:8 }}>
              <ClipboardList size={16} color="var(--gold)"/> Struktur Naskah
            </h3>
          {[["1","Judul (maks. 15 kata)"],["2","Abstrak (150-250 kata)"],["3","Kata Kunci (4-6 kata)"],["4","Pendahuluan"],["5","Tinjauan Pustaka"],["6","Metodologi Penelitian"],["7","Hasil dan Pembahasan"],["8","Kesimpulan"],["9","Ucapan Terima Kasih (opsional)"],["10","Daftar Pustaka"]].map(([n,v])=>(
            <div key={n} style={{ display:"flex", gap:10, padding:"5px 0", borderBottom:"1px solid var(--gray-100)", fontSize:13 }}>
              <span style={{ fontWeight:900, color:"var(--gold)", width:20, flexShrink:0 }}>{n}.</span>
              <span style={{ color:"var(--gray-800)" }}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  </div>
);

// ─── PAGE: ARCHIVE ────────────────────────────────────────────────────────────
const ArchivePage = () => {
  const [selectedVol, setSelectedVol] = useState(5);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const vol = VOLUMES.find(v=>v.vol===selectedVol);

  return (
    <div style={{ paddingTop:100, minHeight:"100vh" }}>
      <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
        <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
          <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Publikasi</div>
          <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700 }}>Arsip Jurnal</h1>
          <p style={{ color:"rgba(255,255,255,.7)", fontSize:15, lineHeight:1.8, marginTop:12 }}>Seluruh artikel yang telah diterbitkan tersedia untuk diunduh secara gratis</p>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 24px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"280px 1fr", gap:32 }}>
          {/* Volume sidebar */}
          <div>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:16, color:"var(--navy)", marginBottom:14, paddingBottom:8, borderBottom:"2px solid var(--gold)" }}>Volume & Issue</h3>
            {VOLUMES.map(v=>(
              <div key={v.vol} style={{ marginBottom:12 }}>
                <button onClick={()=>{setSelectedVol(v.vol);setSelectedIssue(null);}}
                  style={{ width:"100%", textAlign:"left", padding:"10px 14px", background:selectedVol===v.vol?"var(--navy)":"var(--cream)", color:selectedVol===v.vol?"#fff":"var(--navy)", border:selectedVol===v.vol?"none":"1px solid var(--gray-200)", borderRadius:"var(--radius)", cursor:"pointer", fontFamily:"var(--font-body)", fontWeight:700, fontSize:14, marginBottom:4 }}>
                  Volume {v.vol} ({v.year})
                </button>
                {selectedVol===v.vol && v.issues.map(iss=>(
                  <button key={iss.issue} onClick={()=>setSelectedIssue(selectedIssue===iss.issue?null:iss.issue)}
                    style={{ width:"100%", textAlign:"left", padding:"8px 14px 8px 24px", background:selectedIssue===iss.issue?"rgba(201,145,42,.15)":"transparent", border:"none", cursor:"pointer", fontFamily:"var(--font-body)", fontSize:13, color:selectedIssue===iss.issue?"var(--gold)":"var(--gray-600)", borderLeft:"2px solid var(--gold)", marginBottom:2 }}>
                    No.{iss.issue} — {iss.date}
                    <span style={{ float:"right", fontSize:11, background:"var(--navy)", color:"#fff", borderRadius:20, padding:"1px 7px" }}>{iss.articles.length}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Article list */}
          <div>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:20, color:"var(--navy)", marginBottom:20, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>
              Volume {selectedVol} — {vol?.year}
              {selectedIssue && ` | No. ${selectedIssue}`}
            </h3>

            {vol?.issues
              .filter(iss=>!selectedIssue || iss.issue===selectedIssue)
              .map(iss=>(
              <div key={iss.issue} style={{ marginBottom:32 }}>
                <div style={{ background:"var(--cream)", borderRadius:6, padding:"12px 16px", marginBottom:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <h4 style={{ fontFamily:"var(--font-display)", fontSize:16, color:"var(--navy)", margin:0 }}>{iss.title}</h4>
                    <p style={{ fontSize:12, color:"var(--gray-400)", margin:"2px 0 0" }}>Terbit: {iss.date} · {iss.articles.length} artikel</p>
                  </div>
                  {iss.articles.length > 0 && <Btn size="sm" variant="outline">Unduh Semua</Btn>}
                </div>

                {iss.articles.length === 0
                  ? <p style={{ color:"var(--gray-400)", fontSize:14, padding:"20px", textAlign:"center", border:"1px dashed var(--gray-200)", borderRadius:6 }}>Segera hadir — artikel sedang dalam proses review</p>
                  : iss.articles.map((a,i)=>(
                    <Card key={a.id} style={{ marginBottom:12, cursor:"pointer" }} hover onClick={()=>setSelectedArticle(a)}>
                      <div style={{ display:"flex", justifyContent:"space-between", gap:16, alignItems:"flex-start" }}>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", gap:8, marginBottom:6, flexWrap:"wrap" }}>
                            <span style={{ fontSize:11, background:"var(--navy)", color:"#fff", padding:"1px 8px", borderRadius:20, fontFamily:"var(--font-body)", fontWeight:700 }}>{a.category}</span>
                            <span style={{ fontSize:11, color:"var(--gray-400)" }}>Hal. {a.pages}</span>
                          </div>
                          <h4 style={{ fontFamily:"var(--font-display)", fontSize:15, color:"var(--navy)", marginBottom:6, lineHeight:1.35 }}>{a.title}</h4>
                          <p style={{ fontSize:12, color:"var(--gray-600)" }}>{a.author}</p>
                          {a.doi && <p style={{ fontSize:11, color:"var(--blue)", fontFamily:"var(--font-mono)", marginTop:4 }}>DOI: {a.doi}</p>}
                        </div>
                        <div style={{ textAlign:"right", flexShrink:0 }}>
                          <div style={{ fontSize:12, color:"var(--gray-400)", marginBottom:4, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:4 }}><Eye size={12}/>{a.views}</div>
                          <div style={{ fontSize:12, color:"var(--gray-400)", marginBottom:8, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:4 }}><Download size={12}/>{a.downloads}</div>
                          <Btn size="sm" variant="gold">PDF</Btn>
                        </div>
                      </div>
                    </Card>
                  ))
                }
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedArticle && <ArticleDetailModal article={selectedArticle} onClose={()=>setSelectedArticle(null)} />}
    </div>
  );
};

// ─── PAGE: CONTACT ────────────────────────────────────────────────────────────
const ContactPage = () => {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => { setSent(true); };

  return (
    <div style={{ paddingTop:100, minHeight:"100vh" }}>
      <div style={{ background:"linear-gradient(135deg, var(--navy), var(--navy-light))", padding:"60px 24px 50px", marginBottom:60 }}>
        <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center" }}>
          <div style={{ fontFamily:"var(--font-body)", fontWeight:900, fontSize:11, letterSpacing:3, color:"var(--gold-light)", marginBottom:12, textTransform:"uppercase" }}>Hubungi Kami</div>
          <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(28px,4vw,44px)", color:"#fff", fontWeight:700 }}>Kontak &amp; Lokasi</h1>
        </div>
      </div>
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"0 24px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:32 }}>
          <div>
            <Card style={{ marginBottom:20 }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:18, color:"var(--navy)", marginBottom:16, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>Informasi Kontak</h3>
              {[
                { Ic:Mail,    label:"Email Redaksi",    val:"journal@univ.ac.id" },
                { Ic:Mail,    label:"Email Submission",  val:"submit@univ.ac.id" },
                { Ic:Phone,   label:"Telepon",           val:"+62 274-555-0101" },
                { Ic:Printer, label:"WhatsApp / Fax",    val:"+62 811-2800-123" },
                { Ic:MapPin,  label:"Alamat",            val:"Gedung LPPM Lt. 3, Universitas Teknologi Komunikasi, Jl. Teknologi No. 1, Yogyakarta 55281" },
                { Ic:Clock,   label:"Jam Kerja",         val:"Senin – Jumat, 08.00 – 16.00 WIB" },
              ].map(c=>(
                <div key={c.label} style={{ display:"flex", gap:12, marginBottom:14, alignItems:"flex-start" }}>
                  <div style={{ width:36, height:36, background:"var(--cream)", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"var(--navy)" }}>
                    <c.Ic size={16}/>
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:"var(--gray-400)", marginBottom:2 }}>{c.label}</div>
                    <div style={{ fontSize:13, color:"var(--navy)", fontWeight:600 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          <Card>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:18, color:"var(--navy)", marginBottom:20, paddingBottom:10, borderBottom:"2px solid var(--gold)" }}>Kirim Pesan</h3>
            {sent ? (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ fontSize:48, marginBottom:12, display:"flex", justifyContent:"center", color:"var(--green)" }}><CheckCircle size={52}/></div>
                <h4 style={{ fontFamily:"var(--font-display)", color:"var(--navy)", marginBottom:8 }}>Pesan Terkirim!</h4>
                <p style={{ fontSize:14, color:"var(--gray-600)" }}>Tim redaksi akan membalas dalam 1-2 hari kerja.</p>
                <Btn variant="outline" style={{ marginTop:16 }} onClick={()=>setSent(false)}>Kirim Pesan Lain</Btn>
              </div>
            ) : <>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <Input label="Nama Lengkap" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama Anda" required />
                <Input label="Alamat Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="email@domain.com" required />
              </div>
              <Select label="Subjek" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} options={[
                {value:"",label:"Pilih subjek..."},
                {value:"submission",label:"Pertanyaan Submission"},
                {value:"review",label:"Status Review"},
                {value:"technical",label:"Masalah Teknis"},
                {value:"subscription",label:"Berlangganan"},
                {value:"other",label:"Lainnya"},
              ]} required />
              <TextArea label="Pesan" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tulis pesan Anda di sini..." rows={5} required />
              <Btn onClick={handleSubmit} style={{ width:"100%", justifyContent:"center" }}><Send size={14}/> Kirim Pesan</Btn>
            </>}
          </Card>
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ user, setPage, articles, setArticles }) => {
  const [subPage, setSubPage] = useState("overview");
  const [showSubmit, setShowSubmit] = useState(false);
  const [showReview, setShowReview] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type="success") => {
    setToast({ msg, type });
    setTimeout(()=>setToast(null), 3000);
  };

  const roleConfig = {
    admin:    { color:"#9333ea", label:"Administrator", Icon:Settings },
    editor:   { color:"#1d5fa8", label:"Editor",        Icon:Pencil },
    reviewer: { color:"#059669", label:"Reviewer",      Icon:Search },
    author:   { color:"#c9912a", label:"Author",        Icon:PenLine },
  };
  const rc = roleConfig[user.role];

  // Articles relevant to this role
  const myArticles = user.role==="author"
    ? articles.filter(a=>a.authorId===user.id||a.author.includes("Mahasiswa"))
    : user.role==="reviewer"
    ? articles.filter(a=>a.reviewerId===user.id||a.status==="under_review")
    : articles;

  const pending = myArticles.filter(a=>a.status==="submitted").length;
  const reviewing = myArticles.filter(a=>a.status==="under_review").length;
  const published = myArticles.filter(a=>a.status==="published").length;

  const sideMenu = {
    admin:    [[LayoutDashboard,"overview","Overview"],[FileText,"articles","Semua Artikel"],[Users,"users","Manajemen User"],[Settings,"settings","Pengaturan"]],
    editor:   [[LayoutDashboard,"overview","Overview"],[FileText,"articles","Kelola Artikel"],[RefreshCw,"assign","Assign Reviewer"],[Zap,"publish","Publikasi"]],
    reviewer: [[LayoutDashboard,"overview","Overview"],[ClipboardList,"assigned","Artikel Ditugaskan"],[Archive,"history","Riwayat Review"]],
    author:   [[LayoutDashboard,"overview","Overview"],[FileText,"myarticles","Artikel Saya"],[FilePlus,"submit","Submit Baru"],[User,"profile","Profil"]],
  };

  return (
    <div style={{ paddingTop:90, minHeight:"100vh", background:"var(--gray-100)", display:"flex" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", bottom:24, right:24, background:toast.type==="success"?"var(--green)":"var(--red)", color:"#fff", padding:"12px 20px", borderRadius:8, zIndex:999, boxShadow:"var(--shadow-lg)", fontFamily:"var(--font-body)", fontSize:14, animation:"slideDown .2s ease", display:"flex", alignItems:"center", gap:8 }}>
          {toast.type==="success" ? <CheckCircle size={16}/> : <XCircle size={16}/>} {toast.msg}
        </div>
      )}

      {/* Sidebar */}
      <div style={{ width:240, background:"var(--navy)", minHeight:"100%", flexShrink:0, padding:"24px 0" }}>
        <div style={{ padding:"0 20px 20px", borderBottom:"1px solid rgba(255,255,255,.08)", marginBottom:8 }}>
          <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:4 }}>
            <Avatar initials={user.avatar} size={38} bg={rc.color} />
            <div>
              <div style={{ fontFamily:"var(--font-body)", fontWeight:700, fontSize:13, color:"#fff", lineHeight:1.2 }}>{user.name.split(",")[0]}</div>
              <div style={{ fontSize:11, color:"var(--gold-light)", marginTop:2, display:"flex", alignItems:"center", gap:4 }}><rc.Icon size={11}/> {rc.label}</div>
            </div>
          </div>
        </div>
        {sideMenu[user.role].map(([Icon,key,label])=>(
          <button key={key} onClick={()=>{setSubPage(key); if(key==="submit") setShowSubmit(true);}}
            style={{ display:"flex", alignItems:"center", gap:10, width:"100%", textAlign:"left", padding:"11px 20px", background:subPage===key?"rgba(201,145,42,.15)":"transparent", color:subPage===key?"var(--gold-light)":"rgba(255,255,255,.7)", border:"none", borderLeft:subPage===key?"3px solid var(--gold)":"3px solid transparent", cursor:"pointer", fontSize:13, fontFamily:"var(--font-body)", transition:"all .15s", marginBottom:2 }}>
            <Icon size={15}/> {label}
          </button>
        ))}
        <div style={{ padding:"16px 20px", marginTop:16, borderTop:"1px solid rgba(255,255,255,.08)" }}>
          <button onClick={()=>setPage("home")} style={{ background:"none", border:"none", color:"rgba(255,255,255,.5)", fontSize:12, cursor:"pointer", fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:6 }}>
            <ArrowLeft size={13}/> Kembali ke Website
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex:1, padding:32, overflowY:"auto" }}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
          <div>
            <h1 style={{ fontFamily:"var(--font-display)", fontSize:24, color:"var(--navy)", marginBottom:4 }}>
              {subPage==="overview" ? `Dashboard ${rc.label}` : sideMenu[user.role].find(([,k])=>k===subPage)?.[2]||"Dashboard"}
            </h1>
            <p style={{ fontSize:13, color:"var(--gray-400)" }}>Selamat datang, {user.name.split(",")[0]} · {new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>
          </div>
          {user.role==="author" && (
            <Btn variant="gold" onClick={()=>setShowSubmit(true)}><FilePlus size={14}/> Submit Artikel</Btn>
          )}
          {user.role==="editor" && (
            <Btn variant="gold" onClick={()=>showToast("Fitur in progress")}><FilePlus size={14}/> Buat Edisi Baru</Btn>
          )}
        </div>

        {/* Stats */}
        {subPage==="overview" && (
          <>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:28 }}>
              {(user.role==="author" ? [
                { label:"Total Artikel",   val:myArticles.length,  Icon:FileText,     color:"var(--blue)" },
                { label:"Menunggu Review", val:myArticles.filter(a=>["submitted","under_review"].includes(a.status)).length, Icon:Clock, color:"var(--gold)" },
                { label:"Diterbitkan",     val:myArticles.filter(a=>a.status==="published").length, Icon:CheckCircle, color:"var(--green)" },
                { label:"Perlu Revisi",    val:myArticles.filter(a=>a.status==="revision").length,  Icon:Pencil, color:"#9333ea" },
              ] : user.role==="reviewer" ? [
                { label:"Ditugaskan",       val:myArticles.length, Icon:ClipboardList, color:"var(--blue)" },
                { label:"Belum Direview",   val:myArticles.filter(a=>a.status==="under_review").length, Icon:Clock, color:"var(--gold)" },
                { label:"Selesai Direview", val:2,                 Icon:CheckCircle,   color:"var(--green)" },
              ] : [
                { label:"Total Artikel",  val:articles.length,    Icon:FileText,      color:"var(--blue)" },
                { label:"Menunggu",       val:articles.filter(a=>a.status==="submitted").length, Icon:Clock, color:"var(--gold)" },
                { label:"In Review",      val:articles.filter(a=>a.status==="under_review").length, Icon:Search, color:"#9333ea" },
                { label:"Diterbitkan",    val:articles.filter(a=>a.status==="published").length, Icon:CheckCircle, color:"var(--green)" },
              ]).map(s=>(
                <Card key={s.label} style={{ display:"flex", gap:16, alignItems:"center" }}>
                  <div style={{ width:48, height:48, borderRadius:10, background:`${s.color}18`, display:"flex", alignItems:"center", justifyContent:"center", color:s.color }}>
                    <s.Icon size={22}/>
                  </div>
                  <div>
                    <div style={{ fontFamily:"var(--font-display)", fontSize:28, fontWeight:700, color:s.color, lineHeight:1 }}>{s.val}</div>
                    <div style={{ fontSize:12, color:"var(--gray-400)", marginTop:4 }}>{s.label}</div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Activity / Recent */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              <Card>
                <h3 style={{ fontFamily:"var(--font-display)", fontSize:17, color:"var(--navy)", marginBottom:16, paddingBottom:8, borderBottom:"1px solid var(--gray-100)" }}>
                  {user.role==="author"?"Artikel Saya":"Artikel Terbaru"}
                </h3>
                {myArticles.slice(0,4).map(a=>(
                  <div key={a.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid var(--gray-100)" }}>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:13, color:"var(--navy)", fontWeight:600, marginBottom:3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{a.title.substring(0,55)}...</p>
                      <p style={{ fontSize:11, color:"var(--gray-400)" }}>{a.submittedDate}</p>
                    </div>
                    <div style={{ marginLeft:12 }}><Badge status={a.status} /></div>
                  </div>
                ))}
              </Card>

              <Card>
                <h3 style={{ fontFamily:"var(--font-display)", fontSize:17, color:"var(--navy)", marginBottom:16, paddingBottom:8, borderBottom:"1px solid var(--gray-100)" }}>Aktivitas Terbaru</h3>
                {[
                  { Icon:Upload,      text:"Artikel baru disubmit oleh Ahmad Rizki", time:"2 jam lalu",  color:"var(--blue)" },
                  { Icon:CheckCircle, text:"Review selesai: 'Analisis Sentimen...'", time:"5 jam lalu",  color:"var(--green)" },
                  { Icon:Mail,        text:"Notifikasi revisi dikirim ke Author",     time:"1 hari lalu", color:"var(--gold)" },
                  { Icon:Zap,         text:"Vol.5 No.2 berhasil diterbitkan",         time:"3 hari lalu", color:"#9333ea" },
                  { Icon:Users,       text:"3 reviewer baru mendaftar",               time:"5 hari lalu", color:"var(--gray-600)" },
                ].map((a,i)=>(
                  <div key={i} style={{ display:"flex", gap:10, padding:"9px 0", borderBottom:i<4?"1px solid var(--gray-100)":"none" }}>
                    <div style={{ width:30, height:30, borderRadius:"50%", background:`${a.color}18`, display:"flex", alignItems:"center", justifyContent:"center", color:a.color, flexShrink:0 }}>
                      <a.Icon size={14}/>
                    </div>
                    <div>
                      <p style={{ fontSize:13, color:"var(--gray-800)", lineHeight:1.4 }}>{a.text}</p>
                      <p style={{ fontSize:11, color:"var(--gray-400)", marginTop:2 }}>{a.time}</p>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          </>
        )}

        {/* Articles management */}
        {(subPage==="articles"||subPage==="assigned"||subPage==="myarticles") && (
          <div>
            <div style={{ display:"flex", gap:12, marginBottom:20 }}>
              {["all","submitted","under_review","revision","published"].map(s=>(
                <button key={s} style={{ padding:"6px 14px", border:"1px solid var(--gray-200)", borderRadius:20, background:"var(--white)", cursor:"pointer", fontFamily:"var(--font-body)", fontSize:12, color:"var(--gray-600)" }}>
                  {s==="all"?"Semua":STATUS_CONFIG[s]?.label||s} ({s==="all"?myArticles.length:myArticles.filter(a=>a.status===s).length})
                </button>
              ))}
            </div>

            <div style={{ display:"grid", gap:14 }}>
              {myArticles.map(a=>(
                <Card key={a.id} style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:16, alignItems:"start" }}>
                  <div>
                    <div style={{ display:"flex", gap:8, marginBottom:8, flexWrap:"wrap" }}>
                      <Badge status={a.status} />
                      <span style={{ fontSize:12, color:"var(--gray-400)" }}>{a.category}</span>
                      <span style={{ fontSize:12, color:"var(--gray-400)" }}>· Submit: {a.submittedDate}</span>
                    </div>
                    <h3 style={{ fontFamily:"var(--font-display)", fontSize:15, color:"var(--navy)", marginBottom:6, lineHeight:1.35 }}>{a.title}</h3>
                    <p style={{ fontSize:12, color:"var(--gray-600)" }}>{a.author} · {a.affiliation}</p>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:6, flexShrink:0 }}>
                    {/* Role-based actions */}
                    {user.role==="editor" && a.status==="submitted" && (
                      <>
                        <Btn size="sm" variant="success" onClick={()=>{ setArticles(prev=>prev.map(p=>p.id===a.id?{...p,status:"under_review",reviewerId:3}:p)); showToast("Artikel diteruskan ke Reviewer"); }}><ArrowRight size={12}/> Assign Review</Btn>
                        <Btn size="sm" variant="danger" onClick={()=>{ setArticles(prev=>prev.map(p=>p.id===a.id?{...p,status:"rejected"}:p)); showToast("Artikel ditolak","error"); }}><X size={12}/> Tolak</Btn>
                      </>
                    )}
                    {user.role==="editor" && a.status==="under_review" && (
                      <Btn size="sm" variant="gold" onClick={()=>setShowReview(a)}><Eye size={12}/> Lihat Review</Btn>
                    )}
                    {user.role==="editor" && a.status==="revision" && (
                      <>
                        <Btn size="sm" variant="success" onClick={()=>{ setArticles(prev=>prev.map(p=>p.id===a.id?{...p,status:"published",publishedDate:new Date().toISOString().split("T")[0]}:p)); showToast("Artikel diterbitkan!"); }}><Check size={12}/> Publish</Btn>
                        <Btn size="sm" variant="danger" onClick={()=>{ setArticles(prev=>prev.map(p=>p.id===a.id?{...p,status:"rejected"}:p)); showToast("Artikel ditolak","error"); }}><X size={12}/> Tolak</Btn>
                      </>
                    )}
                    {user.role==="reviewer" && a.status==="under_review" && (
                      <Btn size="sm" variant="gold" onClick={()=>setShowReview(a)}><PenLine size={12}/> Mulai Review</Btn>
                    )}
                    {user.role==="author" && a.status==="revision" && (
                      <Btn size="sm" variant="gold" onClick={()=>showToast("Upload revisi berhasil!")}><Upload size={12}/> Upload Revisi</Btn>
                    )}
                    {user.role==="admin" && (
                      <>
                        <Btn size="sm" variant="outline" onClick={()=>showToast("Fitur edit artikel")}><Pencil size={12}/> Edit</Btn>
                        <Btn size="sm" variant="danger" onClick={()=>showToast("Artikel dihapus","error")}><X size={12}/> Hapus</Btn>
                      </>
                    )}
                    <Btn size="sm" variant="ghost" onClick={()=>{}}><Eye size={12}/> Lihat</Btn>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Users (admin only) */}
        {subPage==="users" && (
          <div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:16 }}>
              {USERS.map(u=>(
                <Card key={u.id}>
                  <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
                    <Avatar initials={u.avatar} size={44} bg={roleConfig[u.role].color} />
                    <div>
                      <div style={{ fontWeight:700, fontSize:14, color:"var(--navy)" }}>{u.name}</div>
                      <div style={{ fontSize:12, color:"var(--gray-400)" }}>{u.email}</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <Badge status={u.role} />
                    <div style={{ display:"flex", gap:6 }}>
                      <Btn size="sm" variant="outline">Edit</Btn>
                      <Btn size="sm" variant="danger">Hapus</Btn>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit Modal */}
      {showSubmit && <SubmitModal onClose={()=>setShowSubmit(false)} user={user} onSuccess={(art)=>{ setArticles(prev=>[...prev,{...art,id:prev.length+1}]); setShowSubmit(false); showToast("Artikel berhasil disubmit!"); setSubPage("myarticles"); }} />}

      {/* Review Modal */}
      {showReview && <ReviewModal article={showReview} user={user} onClose={()=>setShowReview(null)} onSubmit={(decision,notes)=>{ setArticles(prev=>prev.map(a=>a.id===showReview.id?{...a,status:decision}:a)); setShowReview(null); showToast(`Review selesai: ${STATUS_CONFIG[decision]?.label}`); }} />}
    </div>
  );
};

// ─── SUBMIT MODAL ─────────────────────────────────────────────────────────────
const SubmitModal = ({ onClose, user, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title:"", abstract:"", keywords:"", category:"Ilmu Komputer", authors:"", affiliation:"", cover:"", comments:"" });
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const up = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,1200));
    onSuccess({ title:form.title, abstract:form.abstract, author:form.authors||user.name, affiliation:form.affiliation||"Universitas Teknologi Komunikasi", keywords:form.keywords.split(",").map(k=>k.trim()), category:form.category, status:"submitted", submittedDate:new Date().toISOString().split("T")[0], authorId:user.id, volume:5, issue:3, year:2024, pages:"", doi:"", views:0, downloads:0 });
    setLoading(false);
  };

  return (
    <Modal title="Submit Artikel Baru" onClose={onClose} width={660}>
      {/* Steps */}
      <div style={{ display:"flex", gap:0, marginBottom:28, background:"var(--gray-100)", borderRadius:8, padding:4 }}>
        {["Info Artikel","Penulis & File","Review & Kirim"].map((s,i)=>(
          <div key={i} onClick={()=>setStep(i+1)} style={{ flex:1, textAlign:"center", padding:"8px 4px", borderRadius:6, background:step===i+1?"var(--navy)":"transparent", cursor:"pointer", transition:"all .15s" }}>
            <div style={{ fontWeight:700, fontSize:12, color:step===i+1?"var(--gold-light)":step>i+1?"var(--green)":"var(--gray-400)", display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
              {step>i+1 && <CheckCircle size={12}/>}{s}
            </div>
          </div>
        ))}
      </div>

      {step===1 && <>
        <Input label="Judul Artikel" value={form.title} onChange={e=>up("title",e.target.value)} placeholder="Tulis judul artikel (maks. 15 kata)" required />
        <TextArea label="Abstrak" value={form.abstract} onChange={e=>up("abstract",e.target.value)} placeholder="150-250 kata, mencakup: latar belakang, metode, hasil, dan kesimpulan" rows={6} required />
        <Input label="Kata Kunci" value={form.keywords} onChange={e=>up("keywords",e.target.value)} placeholder="Pisahkan dengan koma, min. 4 kata kunci" required />
        <Select label="Kategori / Bidang Ilmu" value={form.category} onChange={e=>up("category",e.target.value)} options={[
          {value:"Ilmu Komputer",label:"Ilmu Komputer"},
          {value:"Kecerdasan Buatan",label:"Kecerdasan Buatan"},
          {value:"Keamanan Informasi",label:"Keamanan Informasi"},
          {value:"Sistem Informasi",label:"Sistem Informasi"},
          {value:"Jaringan Komputer",label:"Jaringan Komputer"},
          {value:"Rekayasa Perangkat Lunak",label:"Rekayasa Perangkat Lunak"},
          {value:"Basis Data",label:"Basis Data & Big Data"},
          {value:"Kesehatan Digital",label:"Kesehatan Digital"},
        ]} />
        <Btn onClick={()=>setStep(2)} disabled={!form.title||!form.abstract||!form.keywords} style={{ width:"100%", justifyContent:"center" }}>Lanjut <ArrowRight size={14}/></Btn>
      </>}

      {step===2 && <>
        <TextArea label="Daftar Penulis (semua co-author)" value={form.authors} onChange={e=>up("authors",e.target.value)} placeholder="Nama Penulis 1 (Corresponding Author)\nNama Penulis 2 - Afiliasi\n..." rows={4} />
        <Input label="Afiliasi / Institusi Utama" value={form.affiliation} onChange={e=>up("affiliation",e.target.value)} placeholder="Nama Universitas / Lembaga" required />
        <div style={{ marginBottom:16 }}>
          <label style={{ display:"block", fontWeight:700, fontSize:13, color:"var(--gray-800)", marginBottom:6 }}>Upload Naskah (PDF/DOCX) <span style={{ color:"var(--red)" }}>*</span></label>
          <div style={{ border:"2px dashed var(--gray-200)", borderRadius:8, padding:"28px", textAlign:"center", cursor:"pointer", background:"var(--cream)" }}>
            <div style={{ fontSize:32, marginBottom:8, display:"flex", justifyContent:"center", color:"var(--navy)" }}><Upload size={32}/></div>
            <p style={{ fontSize:13, color:"var(--gray-600)", marginBottom:8 }}>Drag & drop file di sini, atau</p>
            <Btn size="sm" variant="outline">Pilih File</Btn>
            <p style={{ fontSize:11, color:"var(--gray-400)", marginTop:8 }}>Format: PDF atau DOCX · Maks. 20MB</p>
          </div>
        </div>
        <TextArea label="Catatan untuk Editor (opsional)" value={form.comments} onChange={e=>up("comments",e.target.value)} placeholder="Informasi tambahan untuk tim editor..." rows={3} />
        <div style={{ display:"flex", gap:8 }}>
          <Btn variant="outline" onClick={()=>setStep(1)}><ArrowLeft size={12}/> Kembali</Btn>
          <Btn onClick={()=>setStep(3)} style={{ flex:1, justifyContent:"center" }}>Lanjut <ArrowRight size={14}/></Btn>
        </div>
      </>}

      {step===3 && <>
        <div style={{ background:"var(--cream)", borderRadius:8, padding:20, marginBottom:20 }}>
          <h4 style={{ fontFamily:"var(--font-display)", fontSize:16, color:"var(--navy)", marginBottom:12 }}>Ringkasan Submission</h4>
          {[["Judul",form.title||"(belum diisi)"],["Penulis",form.authors||user.name],["Afiliasi",form.affiliation||"Universitas Teknologi Komunikasi"],["Bidang",form.category],["Kata Kunci",form.keywords]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", gap:10, marginBottom:8, fontSize:13 }}>
              <span style={{ color:"var(--gray-400)", minWidth:80 }}>{k}:</span>
              <span style={{ color:"var(--navy)", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ border:"1px solid var(--gray-200)", borderRadius:6, padding:14, marginBottom:20 }}>
          <label style={{ display:"flex", gap:10, alignItems:"flex-start", cursor:"pointer", fontSize:13, color:"var(--gray-800)", lineHeight:1.6 }}>
            <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} style={{ marginTop:3, accentColor:"var(--navy)" }} />
            Saya menyatakan bahwa artikel ini merupakan karya original, belum pernah diterbitkan di media lain, dan tidak sedang dalam proses review di jurnal lain. Saya menyetujui kebijakan publikasi dan etika jurnal JTIN.
          </label>
        </div>

        <div style={{ display:"flex", gap:8 }}>
          <Btn variant="outline" onClick={()=>setStep(2)}><ArrowLeft size={12}/> Kembali</Btn>
          <Btn variant="gold" onClick={handleSubmit} disabled={!agree||loading||!form.title} style={{ flex:1, justifyContent:"center" }}>
            {loading ? <><Clock size={14}/> Mengirim...</> : <><Upload size={14}/> Submit Artikel</>}
          </Btn>
        </div>
      </>}
    </Modal>
  );
};

// ─── REVIEW MODAL ─────────────────────────────────────────────────────────────
const ReviewModal = ({ article, user, onClose, onSubmit }) => {
  const [decision, setDecision] = useState("revision");
  const [notes, setNotes] = useState({ summary:"", originality:"3", quality:"3", presentation:"3", methodology:"3", comments:"", privateNotes:"" });

  const up = (k,v) => setNotes(n=>({...n,[k]:v}));

  return (
    <Modal title={`Review: ${article.title.substring(0,40)}...`} onClose={onClose} width={680}>
      <div style={{ background:"var(--cream)", borderRadius:6, padding:"12px 16px", marginBottom:20 }}>
        <p style={{ fontSize:13, color:"var(--gray-600)", display:"flex", gap:8, alignItems:"center" }}><FileText size={14}/><strong>{article.title}</strong></p>
        <p style={{ fontSize:12, color:"var(--gray-400)", marginTop:4 }}>Oleh: {article.author} · Submit: {article.submittedDate}</p>
      </div>

      <h4 style={{ fontFamily:"var(--font-display)", fontSize:16, color:"var(--navy)", marginBottom:14 }}>Penilaian Aspek Artikel</h4>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
        {[["originality","Orisinalitas"],["quality","Kualitas Penelitian"],["presentation","Penyajian"],["methodology","Metodologi"]].map(([k,l])=>(
          <div key={k} style={{ background:"var(--gray-100)", borderRadius:6, padding:"12px 14px" }}>
            <label style={{ fontSize:12, fontWeight:700, color:"var(--gray-600)", display:"block", marginBottom:8 }}>{l}</label>
            <div style={{ display:"flex", gap:6 }}>
              {[1,2,3,4,5].map(n=>(
                <button key={n} onClick={()=>up(k,String(n))}
                  style={{ width:32, height:32, borderRadius:6, border:"1.5px solid", borderColor:notes[k]>=n?"var(--gold)":"var(--gray-200)", background:notes[k]>=n?"var(--gold)":"transparent", color:notes[k]>=n?"#fff":"var(--gray-400)", cursor:"pointer", fontWeight:700, fontSize:13 }}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <TextArea label="Komentar untuk Penulis (akan dikirim ke author)" value={notes.comments} onChange={e=>up("comments",e.target.value)} placeholder="Berikan komentar konstruktif mengenai isi, metodologi, kontribusi, dll..." rows={4} required />
      <TextArea label="Catatan Privat untuk Editor" value={notes.privateNotes} onChange={e=>up("privateNotes",e.target.value)} placeholder="Catatan yang tidak akan dikirim ke author..." rows={3} />

      <Select label="Keputusan Review" value={decision} onChange={e=>setDecision(e.target.value)} options={[
        {value:"accepted",label:"Accept — Terima tanpa revisi"},
        {value:"revision",label:"Major Revision — Revisi besar diperlukan"},
        {value:"revision",label:"Minor Revision — Revisi kecil"},
        {value:"rejected",label:"Reject — Tolak artikel"},
      ]} />

      <div style={{ display:"flex", gap:8, marginTop:4 }}>
        <Btn variant="outline" onClick={onClose}><X size={13}/> Batal</Btn>
        <Btn variant="gold" onClick={()=>onSubmit(decision,notes)} style={{ flex:1, justifyContent:"center" }} disabled={!notes.comments}>
          <Send size={14}/> Kirim Hasil Review
        </Btn>
      </div>
    </Modal>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [articles, setArticles] = useState(ARTICLES);

  useEffect(() => { window.scrollTo(0,0); }, [page]);

  const renderPage = () => {
    if (page==="dashboard" && !user) { setShowLogin(true); return null; }
    if (page==="dashboard") return <Dashboard user={user} setPage={setPage} articles={articles} setArticles={setArticles} />;
    return (
      <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
        <div style={{ flex:1 }}>
          {page==="home"       && <HomePage setPage={setPage} setShowLogin={setShowLogin} user={user} articles={articles} />}
          {page==="about"      && <AboutPage />}
          {page==="focus"      && <FocusPage />}
          {page==="team"       && <TeamPage />}
          {page==="ethics"     && <EthicsPage />}
          {page==="guidelines" && <GuidelinesPage setShowLogin={setShowLogin} user={user} setPage={setPage} />}
          {page==="archive"    && <ArchivePage />}
          {page==="contact"    && <ContactPage />}
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  };

  return (
    <>
      <FontLink />
      {page!=="dashboard" && <Navbar page={page} setPage={setPage} user={user} setUser={setUser} setShowLogin={setShowLogin} />}
      {renderPage()}
      {showLogin && <LoginModal onClose={()=>setShowLogin(false)} onLogin={(u)=>{ setUser(u); setPage("dashboard"); }} />}
    </>
  );
}
