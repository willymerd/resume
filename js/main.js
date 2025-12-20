// ============================================
// KONTEN WEBSITE - EDIT BAGIAN INI SAJA
// ============================================
const content = {
    en: {
        nav_home: "INTRO",
        nav_story: "STORY",
        nav_expertise: "EXPERTISE",
        nav_experience: "EXPERIENCES",
        nav_skills: "TOOLS",
        nav_portfolio: "PARTNERSHIP",
        nav_contact: "CONNECT",
        expertise_title: "Core Expertise",
        expertise_subtitle: "I'm a firm believer that while technical skills are essential, it's the high-level strategy and the team behind it that really drive growth. Beyond my hands-on experience with performance marketing, I specialize in building self-sustaining ecosystems where strategy, people, and platforms click together to hit those big-picture business goals.",
        exp_item_1_title: "Strategy & Vision",
        exp_item_1_desc: "Crafting and executing long-term, full-funnel digital strategies that actually move the needle for the business.",
        exp_item_2_title: "Customer Journey Mastery",
        exp_item_2_desc: "Mapping out and fine-tuning the customer journey from the first \"hello\" to turning users into die-hard brand advocates.",
        exp_item_3_title: "Remote Team Leadership",
        exp_item_3_desc: "Building and leading high-performing remote teams that stay sharp, productive, and aligned, regardless of location.",
        exp_item_4_title: "Performance Marketing & ROI",
        exp_item_4_desc: "Utilizing Paid Ads (Meta, Google, TikTok) for rapid testing and large-scale scaling with a focus on ROI and healthy margins.",
        hero_role: "10+ Years Digital Marketing Manager",
        hero_name: "Willy Merdiansyah",
        hero_tagline: "Digital Marketer with a Co-founder mindset. I bridge technical execution and business goals to drive sustainable profit.",
        hero_contact_btn: "Let's Work Together",
        story_p2_prefix: "I have been",
        story_roles: ["part of the team", "a founder", "an agency owner", "a business partner"],
        story_p1: "Building End-to-End Digital Marketing Systems for SMBs for over 9 years.",
        btn_story: "Read Full Story",
        story_paragraphs: [
            "My career began with developing digital strategies for niche products in Indonesia, leveraging product uniqueness to dominate SEO.",
            "Based in Malang, I educated local youth to establish digital marketing agencies, serving 1,700+ SMB clients.",
            "I emphasize the evolution of business models into Strategic Partnerships (Co-founder & CMO) for sustainable brand development.",
            "Collaboration in the Muslim fashion sector resulted in a major brand surviving over 7 years with an international market.",
            "I remain proficient in using the latest tools, including a Team Operating System for remote team management.",
            "Now I am looking for opportunities as a Remote Digital Marketing Manager in global companies with a business-level perspective."
        ],
        exp_title: "Professional Experience",
        exp_bana_role: "Consultant & Team Builder",
        exp_bana_company_desc: "Largest snack manufacturer in East Java, 200+ staff.",
        exp_bana_desc: "Driving B2C revenue growth through multi-channel funnel execution.",
        exp_bana_channels: ["Meta Ads", "Shopee CPAS", "Marketplace", "TikTok Ads", "Affiliates"],
        exp_alibaba_role: "Social Media Consultant",
        exp_alibaba_company_desc: "Largest gadget distributor with 23 branches in East Java.",
        exp_alibaba_desc: "Revitalizing social media performance and driving conversions through short interactions.",
        exp_alibaba_channels: ["TikTok Organic", "TikTok Live Stream"],
        exp_maghfirah_role: "Remote Digital Marketing Manager",
        exp_maghfirah_company_desc: "Major subsidiary specializing in Islamic literature.",
        exp_maghfirah_desc: "Liquidating IDR 3 Billion inventory through value proposition overhaul.",
        exp_maghfirah_channels: ["Meta Ads", "Shopee Marketplace", "Live Streaming", "KOL"],
        exp_pricilla_role: "Co-founder & CMO",
        exp_pricilla_company_desc: "Pioneer of innovative design Muslim fashion brand.",
        exp_pricilla_desc: "Total digital transformation, migrating 100% marketing to online systems.",
        exp_pricilla_channels: ["Google Ads", "SEO", "Meta Ads", "CRM"],
        exp_pricilla_stat_adopt: "Online System",
        exp_pricilla_stat_agent: "Elite Agents",
        exp_ideexe_role: "Founder & CEO",
        exp_ideexe_company_desc: "Full-service agency for Indonesian SMBs.",
        exp_ideexe_desc: "Rapid client acquisition through digital marketing performance for the SMB segment.",
        exp_ideexe_channels: ["SEO", "Google Ads", "Facebook Ads", "CRM"],
        exp_ideexe_stat_clients: "clients in 2 yrs",
        exp_ideexe_stat_web: "webs & landings",
        exp_nda_title: "Additional Portfolio",
        exp_nda_desc: "Private consulting projects under NDA. Details available upon request.",
        exp_nda_1_title: "Sharia Cooperative",
        exp_nda_1_desc: "Managing public trust digital campaigns and investor funnels.",
        exp_nda_2_title: "High-Velocity Dropship",
        exp_nda_2_desc: "Executing rapid product testing frameworks.",
        exp_nda_3_title: "Affiliate Studio Ops",
        exp_nda_3_desc: "Building high-performance ecosystems for third-party monetization.",
        exp_nda_4_title: "Creator Management",
        exp_nda_4_desc: "Leading digital infrastructure for content creators.",
        skills_title: "Tools & Technologies",
        skills_desc: "My digital ecosystem: essential software and platforms that power my daily creative and operational processes.",
        cat_ads: "Advertising Platforms",
        cat_analytics: "Tracking & Analytics",
        cat_automation: "Automation",
        cat_db: "Database",
        cat_creative: "Creative & Content Production",
        cat_research: "Research Tools",
        cat_builders: "Page Builders",
        port_title: "Partnership",
        port_item_1_role: "Manager",
        port_item_1_title: "Full-Time / Fractional Remote Role",
        port_item_1_desc: "Strategic leadership to manage your marketing ecosystem. I take full responsibility for daily operations, long-term strategy, and cross-divisional coordination remotely.",
        port_item_2_role: "Auditor",
        port_item_2_title: "Audit & ROI Optimization",
        port_item_2_desc: "In-depth funnel analysis to identify conversion bottlenecks and discover optimization opportunities for maximum marketing budget efficiency.",
        port_item_3_role: "Consultant",
        port_item_3_title: "Strategic Consultancy",
        port_item_3_desc: "Intensive sessions for management or business owners to dissect campaign strategies, team structures, and the most relevant marketing technology stack.",
        port_subtitle: "Available for collaboration through several flexible models tailored to your business growth.",
        contact_title: "Let's Work Together"
    },
    id: {
        nav_home: "AWAL",
        nav_story: "KISAH",
        nav_expertise: "KEAHLIAN",
        nav_experience: "PENGALAMAN",
        nav_skills: "TOOLS",
        nav_portfolio: "KEMITRAAN",
        nav_contact: "KONEKSI",
        expertise_title: "Keahlian Utama",
        expertise_subtitle: "Saya percaya bahwa meskipun keterampilan teknis itu krusial, strategi tingkat tinggi dan tim yang solidlah penggerak utama pertumbuhan. Lebih dari sekadar eksekusi teknis, saya ahli dalam membangun ekosistem mandiri di mana strategi, SDM, dan teknologi bersinergi mencapai tujuan bisnis makro.",
        exp_item_1_title: "Strategi & Visi",
        exp_item_1_desc: "Merancang dan mengeksekusi strategi digital jangka panjang full-funnel yang memberikan dampak nyata bagi bisnis.",
        exp_item_2_title: "Penguasaan Customer Journey",
        exp_item_2_desc: "Memetakan dan menyempurnakan perjalanan pelanggan dari sapaan pertama hingga menjadi pendukung setia brand.",
        exp_item_3_title: "Kepemimpinan Tim Remote",
        exp_item_3_desc: "Membangun dan memimpin tim remote berkinerja tinggi yang tetap tajam, produktif, dan selaras, di mana pun lokasinya.",
        exp_item_4_title: "Performance Marketing & ROI",
        exp_item_4_desc: "Memanfaatkan Iklan Berbayar (Meta, Google, TikTok) untuk pengujian cepat dan skala besar dengan fokus pada ROI dan margin yang sehat.",
        hero_role: "10+ Tahun Digital Marketing Manager",
        hero_name: "Willy Merdiansyah",
        hero_tagline: "Digital Marketer dengan mindset Co-founder. Saya menjembatani eksekusi teknis dan tujuan bisnis untuk mendorong profit berkelanjutan.",
        hero_contact_btn: "Mari Bekerja Sama",
        story_p2_prefix: "Saya pernah menjadi",
        story_roles: ["bagian dari tim", "seorang founder", "pemilik agensi", "mitra bisnis"],
        story_p1: "Membangun Sistem Pemasaran Digital End-to-End untuk UMKM selama lebih dari 9 tahun.",
        btn_story: "Baca Cerita Lengkap",
        story_paragraphs: [
            "Karir saya dimulai dengan mengembangkan strategi digital untuk produk niche di Indonesia, memanfaatkan keunikan produk untuk mendominasi SEO.",
            "Berbasis di Malang, saya mengedukasi pemuda setempat untuk mendirikan agensi pemasaran digital, melayani 1.700+ klien UMKM.",
            "Saya menonjolkan evolusi model bisnis menjadi Kemitraan Strategis (Co-founder & CMO) untuk pengembangan brand berkelanjutan.",
            "Kolaborasi di sektor fashion Muslim menghasilkan brand utama yang bertahan lebih dari 7 tahun dengan pasar internasional.",
            "Saya tetap mahir menggunakan alat terbaru, termasuk Team Operating System untuk manajemen tim remote.",
            "Kini saya mencari peluang sebagai Remote Digital Marketing Manager di perusahaan global dengan perspektif tingkat bisnis."
        ],
        exp_title: "Pengalaman Profesional",
        exp_bana_role: "Consultant & Team Builder",
        exp_bana_company_desc: "Produsen snack terbesar di Jawa Timur, 200+ staf.",
        exp_bana_desc: "Mendorong pertumbuhan pendapatan B2C melalui eksekusi funnel multi-channel.",
        exp_bana_channels: ["Meta Ads", "Shopee CPAS", "Marketplace", "TikTok Ads", "Affiliates"],
        exp_alibaba_role: "Social Media Consultant",
        exp_alibaba_company_desc: "Distributor gadget terbesar dengan 23 cabang di Jawa Timur.",
        exp_alibaba_desc: "Merevitalisasi performa media sosial dan mendorong konversi melalui video pendek.",
        exp_alibaba_channels: ["TikTok Organic", "TikTok Live Stream"],
        exp_maghfirah_role: "Remote Digital Marketing Manager",
        exp_maghfirah_company_desc: "Anak perusahaan utama spesialis literatur Islam.",
        exp_maghfirah_desc: "Melikuidasi inventaris senilai Rp 3 Miliar melalui perombakan proposisi nilai produk.",
        exp_maghfirah_channels: ["Meta Ads", "Shopee Marketplace", "Live Streaming", "KOL"],
        exp_pricilla_role: "Co-founder & CMO",
        exp_pricilla_company_desc: "Pelopor merek fashion Muslim desain inovatif.",
        exp_pricilla_desc: "Transformasi digital total, migrasi 100% pemasaran ke sistem online.",
        exp_pricilla_channels: ["Google Ads", "SEO", "Meta Ads", "CRM"],
        exp_pricilla_stat_adopt: "Sistem Online",
        exp_pricilla_stat_agent: "Agen Elit",
        exp_ideexe_role: "Pendiri & CEO",
        exp_ideexe_company_desc: "Agensi layanan lengkap untuk UMKM Indonesia.",
        exp_ideexe_desc: "Akuisisi klien cepat melalui performa pemasaran digital segmen UMKM.",
        exp_ideexe_channels: ["SEO", "Google Ads", "Facebook Ads", "CRM"],
        exp_ideexe_stat_clients: "klien dlm 2 thn",
        exp_ideexe_stat_web: "website & landing",
        exp_nda_title: "Portfolio Tambahan",
        exp_nda_desc: "Proyek konsultasi privat di bawah NDA. Detail tersedia jika diminta.",
        exp_nda_1_title: "Koperasi Syariah",
        exp_nda_1_desc: "Mengelola kampanye digital kepercayaan publik dan funnel investor.",
        exp_nda_2_title: "Dropship High-Velocity",
        exp_nda_2_desc: "Eksekusi framework pengujian produk cepat.",
        exp_nda_3_title: "Affiliate Studio Ops",
        exp_nda_3_desc: "Membangun ekosistem performa tinggi untuk monetisasi pihak ketiga.",
        exp_nda_4_title: "Creator Management",
        exp_nda_4_desc: "Memimpin infrastruktur digital untuk content creator.",
        skills_title: "Tools & Technologies",
        skills_desc: "Ekosistem digital saya: perangkat lunak dan platform penting yang mendukung proses kreatif dan operasional harian saya.",
        cat_ads: "Platform Iklan",
        cat_analytics: "Pelacakan & Analitik",
        cat_automation: "Otomasi",
        cat_db: "Database",
        cat_creative: "Produksi Kreatif & Konten",
        cat_research: "Alat Riset",
        cat_builders: "Page Builder",
        port_title: "Kemitraan",
        port_item_1_role: "Manajer",
        port_item_1_title: "Posisi Remote Penuh Waktu / Parsial",
        port_item_1_desc: "Kepemimpinan strategis untuk mengelola ekosistem pemasaran Anda. Saya bertanggung jawab penuh atas operasional harian, strategi jangka panjang, dan koordinasi lintas divisi secara remote.",
        port_item_2_role: "Auditor",
        port_item_2_title: "Audit & Optimasi ROI",
        port_item_2_desc: "Analisis funnel mendalam untuk mengidentifikasi hambatan konversi dan menemukan peluang optimasi demi efisiensi anggaran pemasaran yang maksimal.",
        port_item_3_role: "Konsultan",
        port_item_3_title: "Konsultansi Strategis",
        port_item_3_desc: "Sesi intensif bagi manajemen atau pemilik bisnis untuk membedah strategi kampanye, struktur tim, dan stack teknologi pemasaran yang paling relevan.",
        port_subtitle: "Tersedia untuk kolaborasi melalui beberapa model fleksibel yang disesuaikan dengan pertumbuhan bisnis Anda.",
        contact_title: "Mari Bekerja Sama"
    }
};

// ============================================
// JANGAN EDIT BAGIAN DI BAWAH INI
// ============================================
let currentLang = 'en';
let roleIndex = 0;
let roleInterval;

function startRoleAnimation() {
    if (roleInterval) clearInterval(roleInterval);
    const roleEl = document.getElementById('dynamic-role');
    const roles = content[currentLang].story_roles;
    roleEl.textContent = roles[roleIndex];
    roleEl.classList.add('text-enter');
    roleInterval = setInterval(() => {
        roleEl.classList.remove('text-enter');
        roleEl.classList.add('text-exit');
        setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            roleEl.textContent = roles[roleIndex];
            roleEl.classList.remove('text-exit');
            roleEl.classList.add('text-enter');
        }, 500);
    }, 2500);
}

function updateContent(lang) {
    currentLang = lang;
    const data = content[lang];

    // Navigation
    document.querySelectorAll('[data-nav]').forEach(el => el.textContent = data[el.getAttribute('data-nav').replace('-', '_')]);

    // Hero
    document.getElementById('hero-role').textContent = data.hero_role;
    document.getElementById('hero-name').textContent = data.hero_name;
    document.getElementById('hero-tagline').textContent = data.hero_tagline;
    document.getElementById('hero-contact-btn').textContent = data.hero_contact_btn;

    // Story
    document.getElementById('story-p2-prefix').textContent = data.story_p2_prefix;
    document.getElementById('story-p1').textContent = data.story_p1;
    document.getElementById('btn-text-story').textContent = data.btn_story;
    document.getElementById('story-full-content').innerHTML = data.story_paragraphs.map(p => `<p>${p}</p>`).join('');

    // Experience
    document.getElementById('exp-title').textContent = data.exp_title;
    const keys = ['bana', 'alibaba', 'maghfirah', 'pricilla', 'ideexe'];
    keys.forEach(k => {
        document.getElementById(`exp-${k}-role`).textContent = data[`exp_${k}_role`];
        document.getElementById(`exp-${k}-desc`).textContent = data[`exp_${k}_desc`];
        document.getElementById(`exp-${k}-company-desc`).textContent = data[`exp_${k}_company_desc`];
        const container = document.getElementById(`exp-${k}-chan-list`);
        container.innerHTML = data[`exp_${k}_channels`].map(c => `<div class="channel-item"><div class="channel-dot"></div><span>${c}</span></div>`).join('');
    });
    document.getElementById('exp-nda-title').textContent = data.exp_nda_title;
    document.getElementById('exp-nda-desc').textContent = data.exp_nda_desc;
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exp-nda-${i}-title`).textContent = data[`exp_nda_${i}_title`];
        document.getElementById(`exp-nda-${i}-desc`).textContent = data[`exp_nda_${i}_desc`];
    }
    document.getElementById('exp-pricilla-obj-label').textContent = lang === 'en' ? 'Objective' : 'Tujuan';
    document.getElementById('exp-pricilla-stat-adopt').textContent = data.exp_pricilla_stat_adopt;
    document.getElementById('exp-pricilla-stat-agent').textContent = data.exp_pricilla_stat_agent;
    document.getElementById('exp-ideexe-obj-label').textContent = lang === 'en' ? 'Objective' : 'Tujuan';
    document.getElementById('exp-ideexe-stat-clients').textContent = data.exp_ideexe_stat_clients;
    document.getElementById('exp-ideexe-stat-web').textContent = data.exp_ideexe_stat_web;

    // Skills
    document.getElementById('skills-title').textContent = data.skills_title;
    document.getElementById('skills-desc').textContent = data.skills_desc;

    // Tools Categories
    document.getElementById('cat-ads').textContent = data.cat_ads;
    document.getElementById('cat-analytics').textContent = data.cat_analytics;
    document.getElementById('cat-automation').textContent = data.cat_automation;
    document.getElementById('cat-db').textContent = data.cat_db;
    document.getElementById('cat-creative').textContent = data.cat_creative;
    document.getElementById('cat-research').textContent = data.cat_research;
    document.getElementById('cat-builders').textContent = data.cat_builders;

    // Expertise
    document.getElementById('expertise-title').textContent = data.expertise_title;
    document.getElementById('expertise-desc').textContent = data.expertise_subtitle;
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exp-item-${i}-title`).textContent = data[`exp_item_${i}_title`];
        document.getElementById(`exp-item-${i}-desc`).textContent = data[`exp_item_${i}_desc`];
    }

    // Portfolio & Contact
    document.getElementById('port-title').textContent = data.port_title;
    document.getElementById('port-subtitle').textContent = data.port_subtitle;
    for (let i = 1; i <= 3; i++) {
        document.getElementById(`port-item-${i}-role`).textContent = data[`port_item_${i}_role`];
        document.getElementById(`port-item-${i}-title`).textContent = data[`port_item_${i}_title`];
        document.getElementById(`port-item-${i}-desc`).textContent = data[`port_item_${i}_desc`];
    }
    document.getElementById('contact-title').textContent = data.contact_title;

    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    lucide.createIcons();
    startRoleAnimation();
}

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            const id = entry.target.id;
            document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
            document.querySelectorAll('.mobile-nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('data-section') === id));
        }
    });
}, { threshold: 0.1 });

window.onload = () => {
    updateContent('en');
    document.querySelectorAll('section').forEach(s => navObserver.observe(s));
    document.getElementById('lang-id-toggle').onclick = () => updateContent('id');
    document.getElementById('lang-en-toggle').onclick = () => updateContent('en');
    document.getElementById('toggle-story-btn').onclick = () => {
        const extra = document.getElementById('story-extra');
        extra.classList.toggle('open');
        document.querySelector('.arrow-btn').classList.toggle('rotate');
    };

    const sections = Array.from(document.querySelectorAll('section'));

    function getCurrentSectionIndex() {
        let maxVisible = 0;
        let activeIndex = 0;
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
            if (visibleHeight > maxVisible) {
                maxVisible = visibleHeight;
                activeIndex = index;
            }
        });
        return activeIndex;
    }

    function updateScrollButtons() {
        const currentIndex = getCurrentSectionIndex();
        const upBtn = document.getElementById('scroll-up');
        const downBtn = document.getElementById('scroll-down');
        upBtn.classList.toggle('hidden-btn', currentIndex === 0);
        downBtn.classList.toggle('hidden-btn', currentIndex === sections.length - 1);
    }

    updateScrollButtons();
    window.addEventListener('scroll', updateScrollButtons, { passive: true });

    document.getElementById('scroll-down').onclick = () => {
        const currentIndex = getCurrentSectionIndex();
        if (currentIndex < sections.length - 1) {
            sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
    };

    document.getElementById('scroll-up').onclick = () => {
        const currentIndex = getCurrentSectionIndex();
        if (currentIndex > 0) {
            sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
    };
};
