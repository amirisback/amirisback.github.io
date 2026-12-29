export interface CvContactInfo {
  location: string;
  email: string;
  phone: string;
  phoneUrl: string;
  linkedIn: string;
  linkedInUrl: string;
  gitHub: string;
  gitHubUrl: string;
  portfolio: string;
  portfolioUrl: string;
  medium: string;
  mediumUrl: string;
}

export interface CvSkillCategory {
  category: string;
  skills: string;
}

export interface CvExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface CvProjectItem {
  title: string;
  role?: string;
  description: string;
  link?: string;
}

export interface CvEducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  highlights: string[];
}

export interface CvLanguageItem {
  name: string;
  proficiency: string;
}

export interface CvContentLocale {
  fullName: string;
  roleTitle: string;
  contact: CvContactInfo;
  summary: string;
  skills: CvSkillCategory[];
  experience: CvExperienceItem[];
  openSource: CvProjectItem[];
  publications: CvProjectItem[];
  education: CvEducationItem[];
  languages: CvLanguageItem[];
  staticPdfUrl: string;
}

export const cvData: Record<"en" | "id", CvContentLocale> = {
  en: {
    fullName: "Muhammad Faisal Amir",
    roleTitle: "Senior Software Engineer — Android, Web & AI-Assisted Development",
    contact: {
      location: "Jakarta / Remote (Indonesia) • Open to Relocation",
      email: "faisalamircs@gmail.com",
      phone: "+62 813-5710-8568",
      phoneUrl: "https://wa.me/6281357108568",
      linkedIn: "linkedin.com/in/faisalamircs",
      linkedInUrl: "https://www.linkedin.com/in/faisalamircs/",
      gitHub: "github.com/amirisback",
      gitHubUrl: "https://github.com/amirisback",
      portfolio: "amirisback.github.io",
      portfolioUrl: "https://amirisback.github.io",
      medium: "medium.com/@faisalamircs",
      mediumUrl: "https://medium.com/@faisalamircs",
    },
    summary:
      "Senior Android Developer and Software Engineer with 5+ years of professional experience (building native Android apps since 2019), specializing in Kotlin, Java, Jetpack Compose, and Clean Architecture (MVVM/MVI). Proven track record shipping production apps across fintech (KoinWorks), enterprise, journalism, healthcare, and messaging, alongside web apps with Next.js and TypeScript. Uses AI agents such as Claude, Codex, Antigravity, and Hermes Agent in day-to-day software development. Founder and maintainer of the Frogobox open-source ecosystem with 1,150+ GitHub stars across top repositories, 760+ followers, and 160+ public repositories. Focused on maintainable modular codebases, >99.5% crash-free stability, and automated Android CI/CD pipelines.",
    skills: [
      {
        category: "Android & Mobile Development",
        skills:
          "Kotlin, Java, Jetpack Compose, Android SDK, Android Jetpack (ViewModel, LiveData, StateFlow, Room, Navigation, WorkManager, Paging 3), XML Layouts, Material Design 3, Coroutines & Flow, Dependency Injection (Dagger Hilt, Koin), Retrofit2, OkHttp3, CameraX, InputMethodService, Play Store Publishing & Policy Compliance.",
      },
      {
        category: "AI-Assisted Development & AI Agents",
        skills:
          "AI agent tools (Claude, Codex, Antigravity, Hermes Agent), agent skills, AI model routing with 9Router.",
      },
      {
        category: "Architecture & Engineering Patterns",
        skills:
          "Clean Architecture, MVVM, MVI, Repository Pattern, Multi-Module Architecture, Library/SDK Authoring, SOLID Principles, Offline-First Caching, Reactive Programming.",
      },
      {
        category: "Testing, Performance & Quality",
        skills:
          "Unit Testing (JUnit, Mockito, Vitest, React Testing Library), TDD, Systematic Debugging, Android Profiler (Memory, CPU, Network), Leak Analysis, Lint & Static Checks.",
      },
      {
        category: "DevOps & Android Tooling",
        skills:
          "Git, GitHub Actions (Automated Android APK/AAB CI/CD & Signing), Gradle (Kotlin DSL & Groovy), Firebase (FCM, Crashlytics, Analytics), Android Studio, Postman, Vercel, Bun, ESLint.",
      },
      {
        category: "Web & Frontend Development",
        skills:
          "Next.js (App Router), React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Progressive Web Apps (PWA / Serwist).",
      },
      {
        category: "Ways of Working",
        skills:
          "Agile / Scrum, Cross-Functional Collaboration (Product, Backend, QA, Security), Technical Documentation, Code Reviews, Open-Source Maintenance.",
      },
    ],
    experience: [
      {
        company: "Qomunal (PT Qomunal / PT Aset Solusi Digital)",
        location: "Jakarta Selatan, Indonesia",
        role: "Staff Software Engineer — Android & Web (Full-time)",
        period: "September 2023 – December 2026 (Available for Next Opportunity)",
        bullets: [
          "Architected and delivered production Android apps across multiple business verticals: Qomunal Android App, Tokowibu (Android & Web), SJI (School of Journalism Indonesia), Hening (Mindfulness/Audio), and NewLife (Maternal Care Companion).",
          "Built one project from scratch using AI tools in 2 months against a 6-month timeline, and used AI tools to develop recent product features.",
          "Migrated legacy XML UI screens to Jetpack Compose and Kotlin Coroutines/Flow, cutting UI boilerplate by over 40% and improving rendering smoothness.",
          "Implemented modular Clean Architecture, token-based REST authentication, offline caching, and automated GitHub Actions CI/CD release pipelines.",
          "Collaborated closely with Product, UI/UX, and Backend squads to deliver stable Google Play Store releases adhering to Play Store policy requirements.",
        ],
      },
      {
        company: "KoinWorks (PT Lunaria Annua Teknologi)",
        location: "Jakarta Selatan, Indonesia",
        role: "Android Engineer (Full-time)",
        period: "June 2022 – March 2023",
        bullets: [
          "Engineered core P2P lending and financial modules on the KoinWorks Super Financial App serving millions of registered retail and business users.",
          "Refactored legacy Java modules into Kotlin with Clean Architecture and MVVM, contributing to >99.5% crash-free user sessions.",
          "Built KYC, digital onboarding, and automated payment flows alongside cross-functional Product, Backend, QA, and Security engineers.",
          "Optimized Retrofit networking layers and Room SQLite queries to reduce screen startup latency and list jank, supported by JUnit/Mockito unit tests.",
        ],
      },
      {
        company: "PT Rumahawan Karya Indonesia",
        location: "Jakarta Selatan, Indonesia",
        role: "Android Engineer (Short-Term Contract)",
        period: "June 2022 (1-Month Engagement)",
        bullets: [
          "Completed a focused 1-month mobile architecture audit and foundational Android prototype for residential property management workflows before joining KoinWorks full-time.",
        ],
      },
      {
        company: "ChatAja Messenger",
        location: "Bandung, West Java, Indonesia",
        role: "Android Programmer (Internship)",
        period: "July 2020 – December 2020",
        bullets: [
          "Built native Android instant messaging modules for an enterprise chat platform, including chat UI, Firebase Cloud Messaging (FCM), and SQLite/Room sync.",
          "Diagnosed and resolved threading bottlenecks and race conditions inside real-time socket messaging pipelines.",
        ],
      },
      {
        company: "GITS Indonesia",
        location: "Bandung, West Java, Indonesia",
        role: "Android Programmer (Full-time)",
        period: "June 2019 – September 2019",
        bullets: [
          "Delivered custom native Android client applications adhering to MVVM and Google Material Design guidelines.",
          "Integrated RESTful APIs, third-party authentication SDKs, and payment gateways under agile sprint cycles.",
        ],
      },
      {
        company: "Kodelokus",
        location: "Bandung, West Java, Indonesia",
        role: "Android Programmer (Internship)",
        period: "January 2019 – May 2019",
        bullets: [
          "Implemented responsive XML layouts and client feature modules across varied Android screen densities using Git-based agile workflows.",
        ],
      },
    ],
    openSource: [
      {
        title: "automated-build-android-app-with-github-action",
        role: "Author • 357+ GitHub Stars, 65+ Forks (Kotlin)",
        description:
          "Open-source Android CI/CD template automating Gradle builds, keystore signing, APK/AAB artifacts, and GitHub Release publishing via GitHub Actions.",
        link: "https://github.com/amirisback/automated-build-android-app-with-github-action",
      },
      {
        title: "Frogo-Recycler-View",
        role: "Founder & Maintainer • 162+ GitHub Stars, 16+ Forks (Kotlin)",
        description:
          "Adapter-free Android RecyclerView library that eliminates repetitive boilerplate and bridges cleanly with Jetpack Compose.",
        link: "https://github.com/amirisback/frogo-recycler-view",
      },
      {
        title: "Keyboard Like Google",
        role: "Author • 144+ GitHub Stars, 39+ Forks (Kotlin)",
        description:
          "Custom virtual Android keyboard exploring InputMethodService architecture, key handling, and responsive theming.",
        link: "https://github.com/amirisback/keyboard",
      },
      {
        title: "Frogo AdMob",
        role: "Founder & Maintainer • 91+ GitHub Stars, 29+ Forks (Kotlin)",
        description:
          "Android monetization helper library simplifying Google Mobile Ads banner, interstitial, and rewarded integration.",
        link: "https://github.com/amirisback/frogo-admob",
      },
      {
        title: "Frogo SDK (Frogobox Organization)",
        role: "Founder & Lead Maintainer • 26 Repos, 180+ Org Stars (Kotlin)",
        description:
          "Modular Android SDK suite (frogo-sdk, frogo-core, frogo-notification) providing reusable networking, UI, and utility layers.",
        link: "https://github.com/frogobox",
      },
      {
        title: "Nutrition Framework (Kemdiktisaintek Copyright)",
        role: "Author • 48+ GitHub Stars (Kotlin)",
        description:
          "Android framework generator for nutrition apps developed during S1 Informatics thesis and awarded official copyright certification.",
        link: "https://github.com/amirisback/nutrition-framework",
      },
      {
        title: "AI & Computer Vision Projects (Magic Clipper AI, Hobby Hands Recognition)",
        role: "Author • Personal Web Projects",
        description:
          "Web tool that trims and auto-processes video clips using AI, and a real-time hand gesture recognition web app built with MediaPipe and machine learning.",
        link: "https://amirisback.github.io/#service",
      },
      {
        title: "Selected Web Projects (Life Calculator Financial, KulaPOS)",
        role: "Author • Web Projects (Next.js, TypeScript)",
        description:
          "Financial and business calculators based on Indonesian regulations, and a point-of-sale app for coffee shops and culinary MSMEs.",
        link: "https://amirisback.github.io/#service",
      },
    ],
    publications: [
      {
        title: "Consumable Code by Amirisback (Part 1 & Part 2)",
        role: "Medium Technical Series (2020)",
        description:
          "Technical writing explaining modular Android library design, clean architecture abstractions, and reusable Kotlin components.",
        link: "https://medium.com/@faisalamircs",
      },
    ],
    education: [
      {
        institution: "Telkom University",
        location: "Bandung, Indonesia",
        degree: "Bachelor of Computer Science (S.Kom.) — S1 Informatics, School of Computing",
        period: "2019 – 2022",
        highlights: [
          "Graduated March 2, 2022 with Sarjana Komputer (S.Kom.) degree.",
          "Thesis: 'Framework Developer for Creating Nutrition-Related Applications based on Android Platform'.",
          "Intellectual Property: Official Copyright Certificate from Kemdiktisaintek for 'MicroNutrient Application Generator'.",
        ],
      },
      {
        institution: "Telkom University",
        location: "Bandung, Indonesia",
        degree: "Associate Degree in Software Engineering (D3 Rekayasa Perangkat Lunak Aplikasi)",
        period: "2016 – 2019",
        highlights: [
          "Key Project: Finpro (Final Project Guidance & Examination Management System) Android & web application.",
        ],
      },
    ],
    languages: [
      { name: "Indonesian", proficiency: "Native proficiency" },
      { name: "English", proficiency: "Professional working proficiency" },
    ],
    staticPdfUrl: "/docs/cv/cv-muhammad-faisal-amir-en.pdf",
  },
  id: {
    fullName: "Muhammad Faisal Amir",
    roleTitle: "Senior Software Engineer — Android, Web & AI-Assisted Development",
    contact: {
      location: "Jakarta / Remote (Indonesia) • Bersedia Relokasi",
      email: "faisalamircs@gmail.com",
      phone: "+62 813-5710-8568",
      phoneUrl: "https://wa.me/6281357108568",
      linkedIn: "linkedin.com/in/faisalamircs",
      linkedInUrl: "https://www.linkedin.com/in/faisalamircs/",
      gitHub: "github.com/amirisback",
      gitHubUrl: "https://github.com/amirisback",
      portfolio: "amirisback.github.io",
      portfolioUrl: "https://amirisback.github.io",
      medium: "medium.com/@faisalamircs",
      mediumUrl: "https://medium.com/@faisalamircs",
    },
    summary:
      "Senior Android Developer dan Software Engineer dengan 5+ tahun pengalaman profesional (mengembangkan aplikasi Android native sejak 2019), berfokus pada Kotlin, Java, Jetpack Compose, dan Clean Architecture (MVVM/MVI). Berpengalaman merilis aplikasi skala produksi di sektor fintech (KoinWorks), enterprise, media/jurnalisme, kesehatan, dan perpesanan, serta aplikasi web dengan Next.js dan TypeScript. Menggunakan AI agent seperti Claude, Codex, Antigravity, dan Hermes Agent dalam pengembangan perangkat lunak sehari-hari. Founder dan maintainer ekosistem open-source Frogobox dengan 1.150+ GitHub stars pada repositori utama, 760+ followers, dan 160+ repo publik. Berfokus pada codebase modular yang mudah dirawat, stabilitas crash-free >99,5%, dan pipeline CI/CD Android otomatis.",
    skills: [
      {
        category: "Pengembangan Android & Mobile",
        skills:
          "Kotlin, Java, Jetpack Compose, Android SDK, Android Jetpack (ViewModel, LiveData, StateFlow, Room, Navigation, WorkManager, Paging 3), XML Layouts, Material Design 3, Coroutines & Flow, Dependency Injection (Dagger Hilt, Koin), Retrofit2, OkHttp3, CameraX, InputMethodService, Publikasi & Kepatuhan Google Play Store.",
      },
      {
        category: "Pengembangan Berbantuan AI & AI Agent",
        skills:
          "Tools AI agent (Claude, Codex, Antigravity, Hermes Agent), agent skills, routing model AI dengan 9Router.",
      },
      {
        category: "Arsitektur & Pola Rekayasa",
        skills:
          "Clean Architecture, MVVM, MVI, Repository Pattern, Modularisasi Multi-Modul, Pembuatan Library/SDK, Prinsip SOLID, Offline-First Caching, Reactive Programming.",
      },
      {
        category: "Pengujian, Performa & Kualitas",
        skills:
          "Unit Testing (JUnit, Mockito, Vitest, React Testing Library), TDD, Debugging Sistematis, Android Profiler (Memory, CPU, Network), Analisis Leak, Lint & Static Checks.",
      },
      {
        category: "DevOps & Peralatan Android",
        skills:
          "Git, GitHub Actions (Automasi CI/CD APK/AAB Android & Signing), Gradle (Kotlin DSL & Groovy), Firebase (FCM, Crashlytics, Analytics), Android Studio, Postman, Vercel, Bun, ESLint.",
      },
      {
        category: "Pengembangan Web & Frontend",
        skills:
          "Next.js (App Router), React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Progressive Web Apps (PWA / Serwist).",
      },
      {
        category: "Pola Kerja",
        skills:
          "Agile / Scrum, Kolaborasi Lintas Fungsi (Produk, Backend, QA, Keamanan), Dokumentasi Teknis, Code Review, Pemeliharaan Open-Source.",
      },
    ],
    experience: [
      {
        company: "Qomunal (PT Qomunal / PT Aset Solusi Digital)",
        location: "Jakarta Selatan, Indonesia",
        role: "Staff Software Engineer — Android & Web (Penuh Waktu)",
        period: "September 2023 – Desember 2026 (Siap untuk Peluang Berikutnya)",
        bullets: [
          "Merancang dan merilis aplikasi Android produksi lintas lini produk: Qomunal Android App, Tokowibu (Android & Web), SJI (School of Journalism Indonesia), Hening (Mindfulness/Audio), dan NewLife (Pendamping Kesehatan Ibu Hamil).",
          "Membangun satu proyek dari nol menggunakan tools AI dalam 2 bulan dari timeline 6 bulan, serta memakai tools AI untuk mengembangkan fitur-fitur terbaru.",
          "Memigrasikan layar XML legacy ke Jetpack Compose dan Kotlin Coroutines/Flow, memangkas boilerplate UI lebih dari 40% serta meningkatkan kehalusan frame rate.",
          "Menerapkan Clean Architecture modular, autentikasi REST berbasis token, caching offline, serta pipeline CI/CD rilis otomatis via GitHub Actions.",
          "Berkolaborasi erat dengan tim Produk, UI/UX, dan Backend untuk merilis pembaruan Play Store yang stabil sesuai kebijakan Google Play.",
        ],
      },
      {
        company: "KoinWorks (PT Lunaria Annua Teknologi)",
        location: "Jakarta Selatan, Indonesia",
        role: "Android Engineer (Penuh Waktu)",
        period: "Juni 2022 – Maret 2023",
        bullets: [
          "Mengembangkan modul finansial inti dan pinjaman P2P pada KoinWorks Super Financial App yang melayani jutaan pengguna terdaftar.",
          "Melakukan refactoring modul Java legacy ke Kotlin berbasis Clean Architecture dan MVVM, berkontribusi menjaga stabilitas crash-free sessions >99,5%.",
          "Membangun alur KYC, onboarding digital, dan pembayaran otomatis bersama squad lintas fungsi Produk, Backend, QA, dan Security.",
          "Mengoptimalkan layer jaringan Retrofit dan query Room SQLite untuk menekan latensi layar dan lag daftar transaksi, disertai unit test JUnit/Mockito.",
        ],
      },
      {
        company: "PT Rumahawan Karya Indonesia",
        location: "Jakarta Selatan, Indonesia",
        role: "Android Engineer (Kontrak Jangka Pendek)",
        period: "Juni 2022 (Penugasan 1 Bulan)",
        bullets: [
          "Menyelesaikan kontrak fokus 1 bulan untuk audit arsitektur mobile dan prototipe awal aplikasi Android manajemen properti hunian sebelum bergabung penuh waktu di KoinWorks.",
        ],
      },
      {
        company: "ChatAja Messenger",
        location: "Bandung, Jawa Barat, Indonesia",
        role: "Android Programmer (Magang)",
        period: "Juli 2020 – Desember 2020",
        bullets: [
          "Mengembangkan modul perpesanan instan Android native untuk platform enterprise, meliputi UI chat, notifikasi push FCM, dan sinkronisasi SQLite/Room.",
          "Mendiagnosis dan menyelesaikan kendala threading serta race condition pada komunikasi socket real-time.",
        ],
      },
      {
        company: "GITS Indonesia",
        location: "Bandung, Jawa Barat, Indonesia",
        role: "Android Programmer (Penuh Waktu)",
        period: "Juni 2019 – September 2019",
        bullets: [
          "Membangun aplikasi Android native kustom sesuai standar MVVM dan Google Material Design.",
          "Mengintegrasikan RESTful API, SDK autentikasi pihak ketiga, dan payment gateway dalam siklus sprint agile.",
        ],
      },
      {
        company: "Kodelokus",
        location: "Bandung, Jawa Barat, Indonesia",
        role: "Android Programmer (Magang)",
        period: "Januari 2019 – Mei 2019",
        bullets: [
          "Mengembangkan tata letak XML responsif dan modul fitur klien pada berbagai kepadatan layar Android dengan alur kerja Git dan agile.",
        ],
      },
    ],
    openSource: [
      {
        title: "automated-build-android-app-with-github-action",
        role: "Author • 357+ GitHub Stars, 65+ Forks (Kotlin)",
        description:
          "Template CI/CD Android open-source yang mengotomatisasi build Gradle, signing keystore, artefak APK/AAB, dan publikasi GitHub Release.",
        link: "https://github.com/amirisback/automated-build-android-app-with-github-action",
      },
      {
        title: "Frogo-Recycler-View",
        role: "Founder & Maintainer • 162+ GitHub Stars, 16+ Forks (Kotlin)",
        description:
          "Library RecyclerView Android tanpa adapter boilerplate yang mendukung integrasi Jetpack Compose secara bersih.",
        link: "https://github.com/amirisback/frogo-recycler-view",
      },
      {
        title: "Keyboard Like Google",
        role: "Author • 144+ GitHub Stars, 39+ Forks (Kotlin)",
        description:
          "Implementasi keyboard virtual Android kustom berbasis InputMethodService dengan tema responsif.",
        link: "https://github.com/amirisback/keyboard",
      },
      {
        title: "Frogo AdMob",
        role: "Founder & Maintainer • 91+ GitHub Stars, 29+ Forks (Kotlin)",
        description:
          "Library utilitas monetisasi Android untuk integrasi cepat Google Mobile Ads (banner, interstitial, rewarded).",
        link: "https://github.com/amirisback/frogo-admob",
      },
      {
        title: "Frogo SDK (Frogobox Organization)",
        role: "Founder & Lead Maintainer • 26 Repo, 180+ Org Stars (Kotlin)",
        description:
          "Rangkaian SDK Android modular (frogo-sdk, frogo-core, frogo-notification) untuk utilitas jaringan, UI, dan pengembangan cepat.",
        link: "https://github.com/frogobox",
      },
      {
        title: "Nutrition Framework (Hak Cipta Kemdiktisaintek)",
        role: "Author • 48+ GitHub Stars (Kotlin)",
        description:
          "Generator framework aplikasi gizi berbasis Android dari penelitian Skripsi S1 Informatika dan bersertifikat HKI resmi.",
        link: "https://github.com/amirisback/nutrition-framework",
      },
      {
        title: "Proyek AI & Computer Vision (Magic Clipper AI, Hobby Hands Recognition)",
        role: "Author • Proyek Web Pribadi",
        description:
          "Alat web untuk memotong dan memproses klip video secara otomatis dengan AI, serta aplikasi web pengenalan gestur tangan realtime berbasis MediaPipe dan machine learning.",
        link: "https://amirisback.github.io/#service",
      },
      {
        title: "Proyek Web Pilihan (Life Calculator Financial, KulaPOS)",
        role: "Author • Proyek Web (Next.js, TypeScript)",
        description:
          "Kalkulator finansial dan bisnis sesuai regulasi Indonesia, serta aplikasi point of sale untuk kedai kopi dan UMKM kuliner.",
        link: "https://amirisback.github.io/#service",
      },
    ],
    publications: [
      {
        title: "Consumable Code by Amirisback (Part 1 & Part 2)",
        role: "Seri Artikel Medium (2020)",
        description:
          "Seri tulisan teknis mengenai perancangan library Android modular, abstraksi arsitektur bersih, dan pemakaian ulang komponen Kotlin.",
        link: "https://medium.com/@faisalamircs",
      },
    ],
    education: [
      {
        institution: "Universitas Telkom (Telkom University)",
        location: "Bandung, Indonesia",
        degree: "Sarjana Komputer (S.Kom.) — S1 Informatika, Fakultas Informatika",
        period: "2019 – 2022",
        highlights: [
          "Lulus Yudisium 2 Maret 2022 dengan gelar Sarjana Komputer (S.Kom.).",
          "Penelitian / Tugas Akhir: 'Pengembang Framework untuk Membuat Aplikasi Seputar Permasalahan Gizi berbasis Platform Android'.",
          "Hak Cipta / HKI: Sertifikat Hak Cipta resmi dari Kemdiktisaintek untuk 'Generator Aplikasi MicroNutrient'.",
        ],
      },
      {
        institution: "Universitas Telkom (Telkom University)",
        location: "Bandung, Indonesia",
        degree: "Ahli Madya Rekayasa Perangkat Lunak Aplikasi (D3 RPL Aplikasi)",
        period: "2016 – 2019",
        highlights: [
          "Proyek Kunci: Aplikasi Android & web Finpro (Sistem Manajemen Bimbingan & Sidang Tugas Akhir).",
        ],
      },
    ],
    languages: [
      { name: "Bahasa Indonesia", proficiency: "Penutur Asli (Native)" },
      { name: "Bahasa Inggris", proficiency: "Kemahiran Profesional (Professional Working)" },
    ],
    staticPdfUrl: "/docs/cv/cv-muhammad-faisal-amir-id.pdf",
  },
};
