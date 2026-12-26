export type Lang = "id" | "en";

export type ScenarioId = "gateway" | "rfp" | "account" | "deck" | "pos";

export interface SuiteAppCopy {
  id: "rfp" | "account" | "deck" | "gateway";
  name: string;
  version: string;
  tag: string;
  tests: string;
  summary: string;
  outcomes: string[];
  outputs: string;
  demoUrl: string;
  repoUrl: string;
  demoLabel: string;
  metrics: Array<{ label: string; value: string }>;
}

export interface CopyBundle {
  meta: {
    langLabel: string;
  };
  nav: {
    systems: string;
    architecture: string;
    simulator: string;
    contact: string;
    cta: string;
    toggleTheme: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    proof: Array<{ value: string; label: string }>;
    stageTabs: Array<{
      id: ScenarioId;
      short: string;
      status: string;
      caption: string;
    }>;
  };
  architecture: {
    title: string;
    subtitle: string;
    hint: string;
    inspectorTitle: string;
    nodes: Record<
      "rfp" | "account" | "deck" | "gateway" | "supabase" | "llms",
      {
        title: string;
        role: string;
        endpoint: string;
        detail: string;
        guards: string[];
      }
    >;
  };
  playground: {
    title: string;
    subtitle: string;
    tabPrivacy: string;
    tabFinops: string;
    privacy: {
      title: string;
      desc: string;
      modeLabel: string;
      modes: Array<{ id: "auto_redact" | "hard_block" | "audit_only"; label: string }>;
      presets: Array<{ id: string; label: string; text: string }>;
      inputLabel: string;
      outputLabel: string;
      blockedBanner: string;
      auditBanner: string;
      cleanBanner: string;
      detectedLabel: string;
    };
    finops: {
      title: string;
      desc: string;
      requestsLabel: string;
      cacheLabel: string;
      routingLabel: string;
      routingHint: string;
      withoutLabel: string;
      withLabel: string;
      annualSavedLabel: string;
      monthlySpendLabel: string;
      savedPctLabel: string;
      assumptionNote: string;
      chartMonths: string[];
    };
  };
  showcase: {
    title: string;
    subtitle: string;
    openLive: string;
    viewRepo: string;
    testsLabel: string;
    apps: SuiteAppCopy[];
  };
  pos: {
    title: string;
    subtitle: string;
    modeStaff: string;
    modeOwner: string;
    staffNote: string;
    ownerNote: string;
    highlights: Array<{ value: string; label: string }>;
    bullets: string[];
    openLive: string;
    viewRepo: string;
    liveUrl: string;
    repoUrl: string;
  };
  principles: {
    title: string;
    items: Array<{ title: string; body: string }>;
    stackTitle: string;
    stackRows: Array<{ layer: string; tech: string }>;
  };
  founder: {
    title: string;
    name: string;
    role: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    linkedinUrl: string;
    companyLinkedinUrl: string;
    companyLinkedinLabel: string;
    githubUrl: string;
    credentials: Array<{ value: string; label: string }>;
    footerNote: string;
    rights: string;
  };
}

export const COPY: Record<Lang, CopyBundle> = {
  id: {
    meta: { langLabel: "ID" },
    nav: {
      systems: "Sistem",
      architecture: "Arsitektur",
      simulator: "Simulator",
      contact: "Kontak",
      cta: "Lihat Demo",
      toggleTheme: "Ganti tema",
      menuOpen: "Buka menu",
      menuClose: "Tutup menu",
    },
    hero: {
      headlineStart: "Sistem AI enterprise yang ",
      headlineAccent: "aman, terukur, dan dipakai nyata.",
      subtitle:
        "Finako merancang platform AI multi-agen, firewall privasi UU PDP, analitik DuckDB tanpa halusinasi, serta aplikasi SaaS operasional dari nol hingga produksi.",
      primaryCta: "Jelajahi 5 Sistem Live",
      secondaryCta: "Uji Simulator",
      proof: [
        { value: "5", label: "Sistem aktif & siap demo" },
        { value: "38/38", label: "Automated backend test lulus" },
        { value: "4 cabang", label: "120+ penitip di POS produksi" },
        { value: "UU PDP", label: "Sensor 7 entitas PII real-time" },
      ],
      stageTabs: [
        {
          id: "gateway",
          short: "AI Gateway",
          status: "200 REDACTED",
          caption: "NIK, NPWP, rekening, dan IPv4 tersensor sebelum menyentuh LLM.",
        },
        {
          id: "rfp",
          short: "RFP → BoQ",
          status: "37.4% Margin",
          caption: "Dokumen RFP/KAK/TOR dibedah menjadi matriks kepatuhan dan BoQ.",
        },
        {
          id: "account",
          short: "AccountPilot",
          status: "Readiness 82",
          caption: "Agen KYC, Strategi, dan Red-Team saling mengkritisi otomatis.",
        },
        {
          id: "deck",
          short: "Data → Deck",
          status: "SQL Grounded",
          caption: "Data Excel masuk ke DuckDB SQL lalu menjadi slide 16:9 editable.",
        },
        {
          id: "pos",
          short: "Sarapan Kilat",
          status: "Selisih Rp 0",
          caption: "Rekonsiliasi kas shift 4 cabang dan slip WhatsApp 1 klik.",
        },
      ],
    },
    architecture: {
      title: "Satu tulang punggung, empat sistem saling terhubung.",
      subtitle:
        "Tidak ada prototipe terpisah yang saling duplikasi. Tiga aplikasi solusi berbagi 1 Supabase Cloud dan dikontrol penuh melalui Enterprise AI Gateway.",
      hint: "Klik node untuk melihat protokol, pengamanan, dan cakupan uji.",
      inspectorTitle: "Inspektor Teknis Node",
      nodes: {
        rfp: {
          title: "RFP Architect v6.0",
          role: "Pengurai RFP/KAK/TOR & BoQ",
          endpoint: "https://rfp.finako.me · /api/v1",
          detail:
            "Mengekstrak dokumen tender panjang ke dalam matriks kepatuhan, sesi diskusi strategi interaktif, perhitungan margin deterministik, dan proposal siap kirim.",
          guards: ["Hybrid RAG + Pinned Memory", "BoQ margin guardrail", "8/8 pytest lulus"],
        },
        account: {
          title: "AccountPilot v4.5",
          role: "Perencana Akun LangGraph",
          endpoint: "https://account.finako.me · /api/v1",
          detail:
            "Orkestrasi multi-agen dengan putaran kritik diri: riset KYC, skor MEDDPICC, kritik CIO/CFO Red-Team, rencana 90 hari, dan deal builder komersial.",
          guards: ["Self-critique LangGraph loop", "SSRF harvester guard", "11/11 pytest lulus"],
        },
        deck: {
          title: "DeckArchitect v3.0",
          role: "Mesin Data ke Presentasi 16:9",
          endpoint: "https://deck.finako.me · /api/v1",
          detail:
            "Menghitung agregasi angka langsung di DuckDB SQL (bukan tebakan LLM), menerapkan 17 tata letak konsultan & kloning DNA master PPTX korporat.",
          guards: ["Zero-hallucination DuckDB SQL", "Mode Client-Safe / Internal", "15/15 pytest lulus"],
        },
        gateway: {
          title: "Enterprise AI Gateway v1.0",
          role: "Proxy OpenAI & Firewall UU PDP",
          endpoint: "https://gateway.finako.me · /v1/chat/completions",
          detail:
            "Satu pintu kontrol untuk seluruh aplikasi: virtual key per divisi, batas anggaran Rupiah, sensor PII UU No. 27/2022, prompt cache TTL, dan failover otomatis.",
          guards: ["UU PDP 7-entitas + Injection Guard", "Failover chain & SQLite cache", "4/4 pytest lulus"],
        },
        supabase: {
          title: "Shared Supabase Cloud",
          role: "Auth, RLS & Memori Lintas Aplikasi",
          endpoint: "PostgreSQL · pgvector · Storage",
          detail:
            "Satu proyek database menampung identitas pengguna, brankas BYOK terenkripsi AES-256 Fernet, basis pengetahuan Hybrid RAG, katalog produk, dan audit ledger.",
          guards: ["Row-Level Security per user", "Fernet AES-256 at rest", "Isolasi data tenant"],
        },
        llms: {
          title: "Upstream LLM Pool",
          role: "Vertex AI, Gemini & OpenAI-Compatible",
          endpoint: "Multi-provider routing aliases",
          detail:
            "Model dipetakan ke alias gateway-auto, gateway-fast, gateway-deep, dan gateway-cost dengan pengalihan otomatis saat penyedia utama melambat atau gagal.",
          guards: ["Sovereign / SEA residency filter", "Auto-failover berantai", "Pelacakan biaya IDR"],
        },
      },
    },
    playground: {
      title: "Buktikan langsung, bukan sekadar klaim.",
      subtitle:
        "Dua simulator interaktif berjalan langsung di browser Anda menggunakan logika yang sama dengan Enterprise AI Gateway.",
      tabPrivacy: "Sensor UU PDP",
      tabFinops: "Simulator FinOps",
      privacy: {
        title: "Firewall Privasi UU PDP (UU No. 27/2022)",
        desc: "Ubah teks atau pilih skenario untuk melihat bagaimana 7 entitas sensitif Indonesia dideteksi dan ditangani sebelum meninggalkan perimeter perusahaan.",
        modeLabel: "Mode kebijakan",
        modes: [
          { id: "auto_redact", label: "Auto-Redact" },
          { id: "hard_block", label: "Hard Block" },
          { id: "audit_only", label: "Audit Only" },
        ],
        presets: [
          {
            id: "vendor",
            label: "Onboarding Vendor",
            text: "Mohon buat ringkasan vendor Budi Santoso (NIK 3174012305890004, NPWP 09.254.294.3-407.000). Hubungi demo.user@contoh.co.id atau 0812-3456-7890. Pembayaran ke BCA 1234567890, callback webhook server internal 10.24.8.15.",
          },
          {
            id: "secret",
            label: "Kebocoran API Key",
            text: "Tolong debug skrip ini dengan token sk-proj-DEMO00000000000000 dan server staging 192.168.10.42. Kirim laporan ke ops@perusahaan.id.",
          },
          {
            id: "clean",
            label: "Prompt Bersih",
            text: "Susun 3 poin evaluasi SLA 99,95% untuk layanan managed SD-WAN lintas 20 cabang regional tanpa menyebut data pribadi pelanggan.",
          },
        ],
        inputLabel: "Prompt masuk (simulasi)",
        outputLabel: "Payload keluar ke LLM",
        blockedBanner: "HTTP 403 BLOCKED — Permintaan dihentikan kebijakan Hard Block karena memuat data sensitif UU PDP.",
        auditBanner: "HTTP 200 AUDIT — Entitas sensitif dicatat di ledger audit tanpa diubah.",
        cleanBanner: "HTTP 200 CLEAN — Tidak ditemukan entitas sensitif. Aman diteruskan ke upstream.",
        detectedLabel: "Entitas terdeteksi",
      },
      finops: {
        title: "Simulasi Penghematan FinOps (IDR)",
        desc: "Geser volume trafik dan rasio cache untuk memproyeksikan dampak prompt caching serta smart routing terhadap biaya LLM bulanan.",
        requestsLabel: "Permintaan AI / bulan",
        cacheLabel: "Target Cache Hit Rate",
        routingLabel: "Aktifkan Smart Routing (fast vs deep)",
        routingHint: "Mengalihkan 65% prompt ringan ke model ekonomi/cepat tanpa menurunkan kualitas dokumen kompleks.",
        withoutLabel: "Tanpa Gateway",
        withLabel: "Pakai Finako Gateway",
        annualSavedLabel: "Estimasi hemat / tahun",
        monthlySpendLabel: "Biaya / bulan",
        savedPctLabel: "Efisiensi biaya",
        assumptionNote:
          "Ilustrasi berbasis tarif sintetis Rp 16.200/USD: deep Rp 280/req vs routed blend Rp 98/req dan cache hit Rp 0.",
        chartMonths: ["Bln 1", "Bln 2", "Bln 3", "Bln 4", "Bln 5", "Bln 6"],
      },
    },
    showcase: {
      title: "Empat produk Enterprise AI dalam satu ekosistem.",
      subtitle:
        "Gulir atau pilih tiap aplikasi untuk melihat masalah yang dipecahkan, arsitektur inti, dan tautan demo langsung.",
      openLive: "Buka Demo Live",
      viewRepo: "Kode GitHub",
      testsLabel: "Backend Tests",
      apps: [
        {
          id: "gateway",
          name: "Enterprise AI Gateway",
          version: "v1.0",
          tag: "Governance & FinOps",
          tests: "4/4 PASS",
          summary:
            "Reverse proxy kompatibel OpenAI yang menjadi satu pintu kontrol untuk Apps #1–#3 maupun SDK lain: virtual key, kuota Rupiah, firewall UU PDP, cache, dan auto-failover.",
          outcomes: [
            "Sensor otomatis NIK, NPWP, rekening/kartu, email, HP ID, IPv4, dan API secret",
            "Failover berantai lintas Vertex AI, Gemini, dan endpoint OpenAI-compatible",
            "Ekspor ledger CSV aman-formula dan laporan kepatuhan PDF eksekutif",
          ],
          outputs: "OpenAI /v1 Proxy · Compliance PDF · CSV",
          demoUrl: "https://gateway.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-ai-gateway",
          demoLabel: "gateway.finako.me",
          metrics: [
            { label: "Entitas PII", value: "7" },
            { label: "Mode Policy", value: "3" },
            { label: "Alias Router", value: "4" },
          ],
        },
        {
          id: "rfp",
          name: "RFP Architect",
          version: "v6.0",
          tag: "Pre-Sales & Bidding",
          tests: "8/8 PASS",
          summary:
            "Membedah dokumen RFP, KAK, dan TOR berhalaman-halaman menjadi strategi menang, matriks kepatuhan, BoQ bermargin aman, hingga proposal siap presentasi.",
          outcomes: [
            "Diskusi strategi interaktif sebelum dokumen dibangun dengan Hybrid RAG",
            "Guardrail margin otomatis dan pemetaan katalog harga produk per kategori",
            "Ekspor proposal utuh ke PowerPoint (.pptx), PDF eksekutif, dan Excel BoQ",
          ],
          outputs: "PPTX Proposal · PDF Bid Brief · Excel BoQ",
          demoUrl: "https://rfp.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-rfp-architect",
          demoLabel: "rfp.finako.me",
          metrics: [
            { label: "Pipeline", value: "Multi-Doc" },
            { label: "Memory", value: "2-Way RAG" },
            { label: "Output", value: "3 Format" },
          ],
        },
        {
          id: "account",
          name: "AccountPilot",
          version: "v4.5",
          tag: "Strategic Sales AI",
          tests: "11/11 PASS",
          summary:
            "Perencana akun otonom berbasis LangGraph: masukkan nama perusahaan target, biarkan agen KYC, Strategi, dan Red-Team menyusun rencana akun kelas direksi.",
          outcomes: [
            "Putaran kritik diri otomatis saat skor kesiapan kesepakatan masih rendah",
            "Deal builder interaktif terhubung langsung dengan katalog harga perusahaan",
            "Otomatis menghasilkan Account Plan PDF, Pitch Deck PPTX, dan pengingat .ics",
          ],
          outputs: "Account Plan PDF · Pitch Deck · ICS",
          demoUrl: "https://account.finako.me",
          repoUrl: "https://github.com/KillerGenX/autonomous-account-strategy-agent",
          demoLabel: "account.finako.me",
          metrics: [
            { label: "Agen AI", value: "4 Tahap" },
            { label: "Kualifikasi", value: "MEDDPICC" },
            { label: "Otomasi", value: "Scheduler" },
          ],
        },
        {
          id: "deck",
          name: "DeckArchitect",
          version: "v3.0",
          tag: "Analytics & Storytelling",
          tests: "15/15 PASS",
          summary:
            "Mengubah Excel, CSV, PDF, atau catatan rapat menjadi presentasi setara konsultan. Angka dihitung lewat DuckDB SQL, lalu di-render ke layout native editable.",
          outcomes: [
            "Zero-hallucination analytics dengan normalisasi mata uang Rupiah & strip total",
            "17 tata letak konsultan, 10 tema eksekutif, dan kloning DNA master PPTX",
            "Mode ekspor ganda: Client-Safe vs Internal Presenter (.pptx, PDF 16:9, HTML)",
          ],
          outputs: "Editable PPTX · 16:9 PDF · Offline HTML",
          demoUrl: "https://deck.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-data-to-deck",
          demoLabel: "deck.finako.me",
          metrics: [
            { label: "Layout", value: "17" },
            { label: "Tema", value: "10" },
            { label: "SQL Engine", value: "DuckDB" },
          ],
        },
      ],
    },
    pos: {
      title: "Teruji di operasional fisik setiap pagi.",
      subtitle:
        "Di luar ekosistem AI enterprise, Finako juga membangun dan mengoperasikan Sarapan Kilat POS — platform konsinyasi multi-cabang yang menggantikan rekap WhatsApp manual dan Excel 365 tab.",
      modeStaff: "Mode Kasir Cabang",
      modeOwner: "Mode Owner BI",
      staffNote: "Kasir hanya melihat stok titipan, bayar penitip, dan audit kas shift — margin Owner tersembunyi.",
      ownerNote: "Owner memantau omzet real-time, margin bersih lintas 4 cabang, dan mengirim slip WA 1 klik.",
      highlights: [
        { value: "4", label: "Cabang aktif" },
        { value: "120+", label: "Penitip konsinyasi" },
        { value: "bcrypt", label: "PIN & lockout 5x" },
      ],
      bullets: [
        "Rekonsiliasi laci kas otomatis (Tunai, QRIS, Transfer, Bayar Penitip, Kas Keluar) hingga kunci shift permanen.",
        "Slip tagihan penitip WhatsApp 1 klik (wa.me) dan laporan ExcelJS berformula dinamis.",
        "Isolasi hak akses berbasis peran serta bucket bukti foto penutupan shift di Supabase Storage.",
      ],
      openLive: "Buka Aplikasi Live",
      viewRepo: "Kode GitHub",
      liveUrl: "https://sarapan-kilat-pos.vercel.app",
      repoUrl: "https://github.com/KillerGenX/sarapan-kilat-pos",
    },
    principles: {
      title: "Prinsip rekayasa yang saya pegang.",
      items: [
        {
          title: "Angka deterministik, bukan tebakan LLM",
          body: "Total BoQ, margin, agregasi DuckDB SQL, hingga selisih kas shift selalu dihitung oleh kode teruji — AI hanya menyusun narasi dan keputusan.",
        },
        {
          title: "Privasi UU PDP sejak desain awal",
          body: "Identitas sensitif Indonesia (NIK, NPWP, rekening, HP, IP, API key) terdeteksi, disensor, atau diblokir sebelum keluar dari perimeter.",
        },
        {
          title: "Keamanan multi-tenant & RLS bawaan",
          body: "Row-Level Security di PostgreSQL Supabase, enkripsi AES-256 Fernet untuk kredensial BYOK, serta proteksi SSRF pada setiap probe keluar.",
        },
        {
          title: "Keluaran nyata siap ruang rapat",
          body: "Bukan sekadar paragraf teks panjang, melainkan file editable .pptx, .xlsx, .pdf, dan aplikasi web responsif yang langsung dipakai bekerja.",
        },
      ],
      stackTitle: "Tumpukan teknologi yang dipakai di produksi",
      stackRows: [
        {
          layer: "AI & Data",
          tech: "Python, LangGraph, DuckDB, Google Vertex AI, Gemini, OpenAI-Compatible API, Hybrid RAG, ReportLab, python-pptx",
        },
        {
          layer: "Backend & API",
          tech: "FastAPI, Pydantic, httpx, Reverse Proxy OpenAI /v1, SSE Streaming, pytest",
        },
        {
          layer: "Frontend & Visual",
          tech: "Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion, Recharts, ExcelJS",
        },
        {
          layer: "Cloud & Keamanan",
          tech: "Cloudflare Pages, Hugging Face Spaces, Vercel, Supabase (PostgreSQL, Auth, Storage, RLS), pgcrypto, Fernet AES-256, SQLite WAL",
        },
      ],
    },
    founder: {
      title: "Mari bangun sistem yang benar-benar dipakai.",
      name: "Teguh Prasetyo",
      role: "Founder Finako · Enterprise Solutions Architect & Applied AI Builder",
      bio: "Berpengalaman 9+ tahun di infrastruktur Cloud, Network, IoT, dan IT Security B2B. Di luar peran enterprise, saya mendirikan Finako untuk membangun sistem AI terukur dan software operasional end-to-end.",
      primaryCta: "Hubungi via LinkedIn",
      secondaryCta: "Lihat GitHub KillerGenX",
      linkedinUrl: "https://www.linkedin.com/in/teguhpraasetyo",
      companyLinkedinUrl: "https://linkedin.com/company/finako-ai",
      companyLinkedinLabel: "Finako LinkedIn",
      githubUrl: "https://github.com/KillerGenX",
      credentials: [
        { value: "9+ thn", label: "B2B Solutions, Cloud, Network & IT Security" },
        { value: "Google Cloud", label: "Google for Startups Cloud Program (2025)" },
        { value: "Sertifikasi", label: "IBM Enterprise Design Thinking · ISC2 · Fortinet" },
      ],
      footerNote: "Dibangun statis untuk Cloudflare Pages · Siap tayang di finako.me",
      rights: "© 2026 Finako. Seluruh hak cipta dilindungi.",
    },
  },
  en: {
    meta: { langLabel: "EN" },
    nav: {
      systems: "Systems",
      architecture: "Architecture",
      simulator: "Simulator",
      contact: "Contact",
      cta: "Explore Demos",
      toggleTheme: "Toggle theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      headlineStart: "Enterprise AI systems that are ",
      headlineAccent: "governed, grounded, and shipped.",
      subtitle:
        "Finako builds multi-agent AI platforms, Indonesian UU PDP privacy proxies, zero-hallucination DuckDB analytics, and operational SaaS engineered from scratch to production.",
      primaryCta: "Explore 5 Live Systems",
      secondaryCta: "Try Simulator",
      proof: [
        { value: "5", label: "Active & demo-ready systems" },
        { value: "38/38", label: "Automated backend tests passing" },
        { value: "4 branches", label: "120+ consignors live on POS" },
        { value: "UU PDP", label: "7 PII entities masked live" },
      ],
      stageTabs: [
        {
          id: "gateway",
          short: "AI Gateway",
          status: "200 REDACTED",
          caption: "NIK, NPWP, bank numbers, and IPv4 are masked before reaching upstream LLMs.",
        },
        {
          id: "rfp",
          short: "RFP → BoQ",
          status: "37.4% Margin",
          caption: "Multi-document RFP/TOR packages turn into compliance matrices and BoQs.",
        },
        {
          id: "account",
          short: "AccountPilot",
          status: "Readiness 82",
          caption: "KYC, Strategy, and Red-Team agents critique each other autonomously.",
        },
        {
          id: "deck",
          short: "Data → Deck",
          status: "SQL Grounded",
          caption: "Raw spreadsheets flow through DuckDB SQL into editable 16:9 consulting slides.",
        },
        {
          id: "pos",
          short: "Sarapan Kilat",
          status: "Rp 0 Variance",
          caption: "Shift cash reconciliation across 4 branches with 1-click WhatsApp slips.",
        },
      ],
    },
    architecture: {
      title: "One cloud backbone, four connected systems.",
      subtitle:
        "No disconnected demos duplicating credentials. Three solution apps share a single Supabase Cloud backbone and route centrally through Enterprise AI Gateway.",
      hint: "Click any node to inspect protocols, safeguards, and test coverage.",
      inspectorTitle: "Node Technical Inspector",
      nodes: {
        rfp: {
          title: "RFP Architect v6.0",
          role: "RFP/KAK/TOR Shredder & BoQ",
          endpoint: "https://rfp.finako.me · /api/v1",
          detail:
            "Extracts lengthy tender documents into compliance matrices, interactive strategy discussions, deterministic margin math, and boardroom-ready proposals.",
          guards: ["Hybrid RAG + Pinned Memory", "BoQ margin guardrails", "8/8 pytest passing"],
        },
        account: {
          title: "AccountPilot v4.5",
          role: "LangGraph Account Strategist",
          endpoint: "https://account.finako.me · /api/v1",
          detail:
            "Self-critiquing multi-agent orchestration: KYC research, MEDDPICC qualification, CIO/CFO Red-Team review, 90-day roadmap, and commercial deal builder.",
          guards: ["Self-critique LangGraph loop", "SSRF harvester guard", "11/11 pytest passing"],
        },
        deck: {
          title: "DeckArchitect v3.0",
          role: "Data-to-Deck 16:9 Engine",
          endpoint: "https://deck.finako.me · /api/v1",
          detail:
            "Aggregates metrics inside DuckDB SQL instead of guessing with an LLM, rendering 17 consulting layouts and cloned corporate PPTX Master DNA.",
          guards: ["Zero-hallucination DuckDB SQL", "Client-Safe / Internal export", "15/15 pytest passing"],
        },
        gateway: {
          title: "Enterprise AI Gateway v1.0",
          role: "OpenAI Proxy & UU PDP Firewall",
          endpoint: "https://gateway.finako.me · /v1/chat/completions",
          detail:
            "Single control plane for the entire suite: per-app virtual keys, Rupiah budget caps, Law No. 27/2022 PII redaction, TTL prompt caching, and auto-failover.",
          guards: ["UU PDP 7-entity + Injection Guard", "Failover chain & SQLite cache", "4/4 pytest passing"],
        },
        supabase: {
          title: "Shared Supabase Cloud",
          role: "Auth, RLS & Cross-App Memory",
          endpoint: "PostgreSQL · pgvector · Storage",
          detail:
            "One database hosts user identity, Fernet AES-256 encrypted BYOK credentials, Hybrid RAG knowledge bases, product catalogs, and immutable audit ledgers.",
          guards: ["Per-user Row-Level Security", "Fernet AES-256 at rest", "Tenant data isolation"],
        },
        llms: {
          title: "Upstream LLM Pool",
          role: "Vertex AI, Gemini & OpenAI-Compatible",
          endpoint: "Multi-provider routing aliases",
          detail:
            "Maps virtual aliases gateway-auto, gateway-fast, gateway-deep, and gateway-cost with automatic failover when a primary provider slows down or fails.",
          guards: ["Sovereign / SEA residency filter", "Chained auto-failover", "IDR cost tracking"],
        },
      },
    },
    playground: {
      title: "Test the mechanics right here.",
      subtitle:
        "Two live browser simulators running the same rules shipped inside Enterprise AI Gateway.",
      tabPrivacy: "UU PDP Redactor",
      tabFinops: "FinOps Simulator",
      privacy: {
        title: "UU PDP Privacy Firewall (Law No. 27/2022)",
        desc: "Edit the text or pick a realistic preset to watch 7 sensitive Indonesian entities get detected and handled before leaving the perimeter.",
        modeLabel: "Policy mode",
        modes: [
          { id: "auto_redact", label: "Auto-Redact" },
          { id: "hard_block", label: "Hard Block" },
          { id: "audit_only", label: "Audit Only" },
        ],
        presets: [
          {
            id: "vendor",
            label: "Vendor Onboarding",
            text: "Draft a summary for vendor Budi Santoso (NIK 3174012305890004, NPWP 09.254.294.3-407.000). Reach demo.user@example.co.id or 0812-3456-7890. Transfer to BCA 1234567890, webhook callback server 10.24.8.15.",
          },
          {
            id: "secret",
            label: "Leaked API Secret",
            text: "Debug this script using sk-proj-DEMO00000000000000 on staging node 192.168.10.42. Mail results to ops@company.id.",
          },
          {
            id: "clean",
            label: "Clean Prompt",
            text: "Summarize three 99.95% SLA checkpoints for managed SD-WAN across 20 regional branches with no personal customer data.",
          },
        ],
        inputLabel: "Incoming prompt (simulated)",
        outputLabel: "Outbound LLM payload",
        blockedBanner: "HTTP 403 BLOCKED — Request stopped by Hard Block policy due to sensitive UU PDP entities.",
        auditBanner: "HTTP 200 AUDIT — Sensitive entities logged to the audit ledger without modification.",
        cleanBanner: "HTTP 200 CLEAN — No sensitive entities detected. Safe to forward upstream.",
        detectedLabel: "Entities detected",
      },
      finops: {
        title: "Rupiah FinOps & Cache Simulator",
        desc: "Adjust traffic volume and cache hit rate to model how prompt caching and smart routing impact monthly LLM spend.",
        requestsLabel: "AI requests / month",
        cacheLabel: "Target cache hit rate",
        routingLabel: "Enable smart routing (fast vs deep)",
        routingHint: "Routes 65% of lightweight prompts to fast/economy models without degrading complex deliverables.",
        withoutLabel: "Without Gateway",
        withLabel: "With Finako Gateway",
        annualSavedLabel: "Projected savings / year",
        monthlySpendLabel: "Spend / month",
        savedPctLabel: "Cost reduction",
        assumptionNote:
          "Synthetic model at Rp 16,200/USD: deep Rp 280/req vs routed blend Rp 98/req and Rp 0 on cache hits.",
        chartMonths: ["Mo 1", "Mo 2", "Mo 3", "Mo 4", "Mo 5", "Mo 6"],
      },
    },
    showcase: {
      title: "Four Enterprise AI apps in one cohesive suite.",
      subtitle:
        "Scroll or select any application to inspect the problem solved, core architecture, and live links.",
      openLive: "Open Live Demo",
      viewRepo: "GitHub Source",
      testsLabel: "Backend Tests",
      apps: [
        {
          id: "gateway",
          name: "Enterprise AI Gateway",
          version: "v1.0",
          tag: "Governance & FinOps",
          tests: "4/4 PASS",
          summary:
            "OpenAI-compatible reverse proxy governing Apps #1–#3 or any SDK: virtual keys, Rupiah budgets, UU PDP firewall, prompt caching, and auto-failover.",
          outcomes: [
            "Automatic detection for NIK, NPWP, bank/card, email, ID phone, IPv4, and API secrets",
            "Chained failover across Vertex AI, Gemini, and OpenAI-compatible endpoints",
            "Formula-safe CSV audit ledger and executive A4 compliance PDF reports",
          ],
          outputs: "OpenAI /v1 Proxy · Compliance PDF · CSV",
          demoUrl: "https://gateway.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-ai-gateway",
          demoLabel: "gateway.finako.me",
          metrics: [
            { label: "PII Entities", value: "7" },
            { label: "Policy Modes", value: "3" },
            { label: "Router Aliases", value: "4" },
          ],
        },
        {
          id: "rfp",
          name: "RFP Architect",
          version: "v6.0",
          tag: "Pre-Sales & Bidding",
          tests: "8/8 PASS",
          summary:
            "Dissects multi-document RFP, KAK, and TOR files into win strategies, compliance matrices, margin-checked BoQs, and presentation-ready proposals.",
          outcomes: [
            "Interactive AI strategy discussion grounded in Hybrid RAG before generation",
            "Automated margin guardrails tied to a structured product pricing catalog",
            "Exports editable PowerPoint (.pptx), executive PDF briefs, and Excel BoQs",
          ],
          outputs: "PPTX Proposal · PDF Bid Brief · Excel BoQ",
          demoUrl: "https://rfp.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-rfp-architect",
          demoLabel: "rfp.finako.me",
          metrics: [
            { label: "Pipeline", value: "Multi-Doc" },
            { label: "Memory", value: "2-Way RAG" },
            { label: "Output", value: "3 Formats" },
          ],
        },
        {
          id: "account",
          name: "AccountPilot",
          version: "v4.5",
          tag: "Strategic Sales AI",
          tests: "11/11 PASS",
          summary:
            "Autonomous LangGraph account planner: enter a target company and let KYC, Strategy, and Red-Team agents produce an executive account plan.",
          outcomes: [
            "Automatic self-critique revision loop whenever readiness falls below threshold",
            "Interactive deal builder linked directly to your seller product catalog",
            "Generates Account Plan PDF, Pitch Deck PPTX, and .ics automation reminders",
          ],
          outputs: "Account Plan PDF · Pitch Deck · ICS",
          demoUrl: "https://account.finako.me",
          repoUrl: "https://github.com/KillerGenX/autonomous-account-strategy-agent",
          demoLabel: "account.finako.me",
          metrics: [
            { label: "AI Agents", value: "4 Stages" },
            { label: "Scoring", value: "MEDDPICC" },
            { label: "Automation", value: "Scheduler" },
          ],
        },
        {
          id: "deck",
          name: "DeckArchitect",
          version: "v3.0",
          tag: "Analytics & Storytelling",
          tests: "15/15 PASS",
          summary:
            "Turns Excel, CSV, PDF, or meeting notes into consulting-grade decks. Metrics compute in DuckDB SQL, then render to native editable layouts.",
          outcomes: [
            "Zero-hallucination analytics with Rupiah parsing and automatic total-row stripping",
            "17 consulting layouts, 10 executive themes, and corporate PPTX Master DNA clone",
            "Dual-mode export: Client-Safe vs Internal Presenter (.pptx, 16:9 PDF, HTML)",
          ],
          outputs: "Editable PPTX · 16:9 PDF · Offline HTML",
          demoUrl: "https://deck.finako.me",
          repoUrl: "https://github.com/KillerGenX/enterprise-data-to-deck",
          demoLabel: "deck.finako.me",
          metrics: [
            { label: "Layouts", value: "17" },
            { label: "Themes", value: "10" },
            { label: "SQL Engine", value: "DuckDB" },
          ],
        },
      ],
    },
    pos: {
      title: "Proven in daily physical retail operations.",
      subtitle:
        "Beyond enterprise AI, Finako also ships and runs Sarapan Kilat POS — a multi-branch consignment platform replacing WhatsApp closing chats and a 365-tab Excel workbook.",
      modeStaff: "Branch Cashier View",
      modeOwner: "Owner BI View",
      staffNote: "Staff only see stock in, consignor payouts, and shift drawer reconciliation — owner margins stay hidden.",
      ownerNote: "Owners monitor live revenue, net margin across 4 branches, and send 1-click WhatsApp slips.",
      highlights: [
        { value: "4", label: "Active branches" },
        { value: "120+", label: "Consignors served" },
        { value: "bcrypt", label: "PIN & 5x lockout" },
      ],
      bullets: [
        "Automated cash-drawer audit (Cash, QRIS, Transfer, Consignor Payouts, Petty Cash) with immutable shift locking.",
        "1-click WhatsApp consignor slips (wa.me) and styled ExcelJS .xlsx reports with live formulas.",
        "Strict role-based isolation plus closing proof photos stored in Supabase Storage.",
      ],
      openLive: "Open Live App",
      viewRepo: "GitHub Source",
      liveUrl: "https://sarapan-kilat-pos.vercel.app",
      repoUrl: "https://github.com/KillerGenX/sarapan-kilat-pos",
    },
    principles: {
      title: "Engineering principles behind every build.",
      items: [
        {
          title: "Deterministic math, never LLM guesses",
          body: "BoQ totals, margins, DuckDB SQL aggregations, and shift cash variances are always calculated in verified code — AI handles reasoning and narrative.",
        },
        {
          title: "UU PDP privacy built into the wire",
          body: "Indonesian sensitive identifiers (NIK, NPWP, bank accounts, phone, IP, API secrets) are scanned, redacted, or blocked before leaving the perimeter.",
        },
        {
          title: "Multi-tenant RLS security by default",
          body: "PostgreSQL Row-Level Security on Supabase, Fernet AES-256 encryption for BYOK secrets, and SSRF protection across outbound probes.",
        },
        {
          title: "Boardroom-ready deliverables",
          body: "Real editable .pptx, .xlsx, .pdf files and responsive production web apps built for daily work — never raw text dumps.",
        },
      ],
      stackTitle: "Production technology stack",
      stackRows: [
        {
          layer: "AI & Data",
          tech: "Python, LangGraph, DuckDB, Google Vertex AI, Gemini, OpenAI-Compatible API, Hybrid RAG, ReportLab, python-pptx",
        },
        {
          layer: "Backend & APIs",
          tech: "FastAPI, Pydantic, httpx, OpenAI /v1 Reverse Proxy, SSE Streaming, pytest",
        },
        {
          layer: "Frontend & Visuals",
          tech: "Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion, Recharts, ExcelJS",
        },
        {
          layer: "Cloud & Security",
          tech: "Cloudflare Pages, Hugging Face Spaces, Vercel, Supabase (PostgreSQL, Auth, Storage, RLS), pgcrypto, Fernet AES-256, SQLite WAL",
        },
      ],
    },
    founder: {
      title: "Let us build systems teams actually run.",
      name: "Teguh Prasetyo",
      role: "Founder, Finako · Enterprise Solutions Architect & Applied AI Builder",
      bio: "9+ years designing B2B Cloud, Network, IoT, and IT Security infrastructure. Through Finako, I build governed enterprise AI systems and operational SaaS end to end.",
      primaryCta: "Connect on LinkedIn",
      secondaryCta: "Explore KillerGenX GitHub",
      linkedinUrl: "https://www.linkedin.com/in/teguhpraasetyo",
      companyLinkedinUrl: "https://linkedin.com/company/finako-ai",
      companyLinkedinLabel: "Finako LinkedIn",
      githubUrl: "https://github.com/KillerGenX",
      credentials: [
        { value: "9+ yrs", label: "B2B Solutions, Cloud, Network & IT Security" },
        { value: "Google Cloud", label: "Google for Startups Cloud Program (2025)" },
        { value: "Credentials", label: "IBM Enterprise Design Thinking · ISC2 · Fortinet" },
      ],
      footerNote: "Static export built for Cloudflare Pages · Ready for finako.me",
      rights: "© 2026 Finako. All rights reserved.",
    },
  },
};
