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
        expertise_subtitle: "While I’m deep into the <b>technical side of performance marketing</b>, I know that true growth happens when you have a <b>clear vision</b> and a great team. I specialize in bridging that gap, building systems where your <i>strategy and platforms click together</i> to drive long-term, scalable profit.",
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
        hero_tagline: "Digital Marketer with a <b>Co-founder mindset</b>. I bridge <i>technical execution</i> and business goals to drive sustainable profit.",
        hero_contact_btn: "Let's Work Together",
        story_p2_prefix: "I have been",
        story_roles: ["part of the team", "a founder", "an agency owner", "a business partner"],
        story_p1: "Building End-to-End Digital Marketing Systems for SMBs for over 10 years.",
        btn_story: "Read Full Story",
        story_paragraphs: [
            "My career didn't start with a high-level master plan; it started with selling products online like <b>earthworms, mushrooms, goat’s milk soap</b>, and other 'un-sexy' niches.",
            "Back then, <i>SEO was the only tool in my belt</i>, and these niche markets were my only laboratory. I had to make them work. That 'survival mode' phase became the foundation of my career, teaching me how to build digital authority from absolute zero and find value in markets that everyone else ignored.",
            "Success in these niches quickly turned into local demand as business owners saw my results and wanted in on that digital growth.",
            "Operating from <b>Malang</b>—far from the hype of Jakarta or Bali—I faced a lot of skepticism. Back then, most people in my hometown didn't believe you could build a real career online.",
            "Instead of moving away, I decided to prove them wrong. I recruited and trained local talent, building a digital marketing agency with a lean team of fewer than 10 people. We didn't just survive; we <b>scaled fast</b>, managing over <b>1,700+ SME clients</b> across Indonesia in just two years. It was my first real lesson in building an efficient, high-volume operation with limited resources.",
            "But after serving a lot of clients, I hit a wall. I realized that chasing volume was holding me back from building something truly sustainable. I wanted to go deeper. So, I pivoted from being an agency owner to a <b>Strategic Partner (Co-founder & CMO)</b>.",
            "My first pilot project was with a Muslim fashion brand, <b>Pricilla.id</b>, which had previously been one of my clients. I took full ownership of the marketing and growth strategy, while my partner focused entirely on production and operations.",
            "Together, we didn't just build a store; we built a <b>7-year legacy</b>. We scaled to 25,000 pcs monthly sales, successfully penetrating markets across Southeast Asia, China, and as far as the U.S., all while providing jobs for <b>200+ local workers</b>. This journey proved that committing to a deep, long-term strategy creates far more impact than just chasing numbers.",
            "Success with one brand led to more partnerships, and that’s where the real education began.",
            "I noticed a pattern: many SMEs have great products and even better marketing, yet they still struggle to scale. It was a wake-up call for me. I realized that for a business to truly survive the long haul, <b>high sales aren't enough</b>. You need a solid financial map to keep the cash flowing and strong leadership to keep the team inspired.",
            "My journey has been about <b>impact</b>—creating sales, creating jobs, and creating digital presence. Now, I want to evolve by understanding the science of longevity. I am seeking a <b>Remote Digital Marketing Manager, Performance Marketer or Social Media Strategist</b> role where I can apply my end-to-end strategic skills to a global landscape. I bring a business-level perspective that treats every campaign as a growth investment.",
            "My mission is to help your company expand further, while I deeply study how you maintain culture and scale across borders over the long term. I’m not just looking for a job; I’m looking for the <b>missing pieces of my business education</b>."
        ],
        exp_title: "Professional Experience",
        exp_bana_role: "Consultant & Team Builder",
        exp_bana_company_desc: "The largest <b>high-growth SME</b> in East Java’s FMCG sector with 200+ staff. A regional B2B powerhouse in the wholesale market, defined by its legacy of <i>premium quality standards</i> and massive production capacity.",
        exp_bana_desc: "Driving <b>B2C revenue</b> and national brand awareness through digital optimization and the establishment of a <i>high-performing internal digital team</i>.",
        exp_bana_channels: ["Meta Ads", "Shopee CPAS", "Marketplace", "TikTok Ads", "Affiliates"],
        exp_alibaba_role: "Social Media Consultant",
        exp_alibaba_company_desc: "A high-growth enterprise and the <b>leading gadget distribution network</b> in East Java, operating 23 strategic retail branches. Distinguished by its <i>extensive product range</i> and modern store aesthetics.",
        exp_alibaba_desc: "Revitalizing social media performance—specifically on <b>TikTok</b>—to amplify local brand awareness across branch locations and drive retail conversions through <i>high-impact short-form content</i>.",
        exp_alibaba_channels: ["TikTok Organic", "TikTok Live Stream"],
        exp_maghfirah_role: "Remote Digital Marketing Manager",
        exp_maghfirah_company_desc: "A prominent subsidiary of <b>Maghfirah Group</b> specializing in licensed Quran distribution and <i>premium Islamic literature</i>. Recognized for its portfolio of national bestsellers and high-end production quality.",
        exp_maghfirah_desc: "Liquidating <b>IDR 3 Billion in deadstock inventory</b> by overhauling digital marketing strategies, redefining product value propositions, and building a <i>dedicated digital marketing team</i>.",
        exp_maghfirah_channels: ["Meta Ads", "Shopee Marketplace", "Live Streaming", "KOL"],
        exp_pricilla_role: "Co-founder & CMO",
        exp_pricilla_company_desc: "A pioneer in the Muslim fashion industry, renowned for its <b>innovative \"reversible hijab\"</b> design. Originally a B2B-focused brand, the company grew into a recognized <i>trendsetter in functional Islamic wear</i>.",
        exp_pricilla_desc: "Executing a <b>total digital transformation</b> by migrating 100% of marketing and partner acquisition from offline exhibitions to a <i>fully integrated online system</i>.",
        exp_pricilla_channels: ["Google Ads", "SEO", "Meta Ads", "CRM"],
        exp_pricilla_stat_adopt: "Online System",
        exp_pricilla_stat_agent: "Elite Agents",
        exp_ideexe_role: "Founder & CEO",
        exp_ideexe_company_desc: "A pioneering digital marketing agency dedicated to <b>empowering Indonesian SMEs</b>. Built on the vision of <i>strengthening the backbone</i> of the national economy.",
        exp_ideexe_desc: "Driving <b>rapid client acquisition</b> and business profitability by delivering <i>performance-based digital marketing services</i> tailored for the Indonesian SME segment.",
        exp_ideexe_channels: ["SEO", "Google Ads", "Facebook Ads", "CRM"],
        exp_ideexe_stat_clients: "clients in 2 yrs",
        exp_ideexe_stat_web: "webs & landings",
        exp_nda_title: "Additional Portfolio",
        exp_nda_desc: "Private consulting projects under NDA. Details available upon request.",
        exp_nda_1_title: "Sharia Cooperative",
        exp_nda_1_desc: "Managing <b>digital campaigns and investor funnels</b> to enhance public trust and secure capital growth through <i>online awareness</i>.",
        exp_nda_2_title: "High-Velocity Dropship",
        exp_nda_2_desc: "Executing <b>rapid product testing frameworks</b> and massive-scale Facebook Ads for SME-based products with a focus on <i>high-budget efficiency</i>.",
        exp_nda_3_title: "Affiliate Studio Ops",
        exp_nda_3_desc: "Building <b>high-performance ecosystems</b> for affiliate-based live commerce and <i>third-party monetization strategies</i>.",
        exp_nda_4_title: "Creator Management",
        exp_nda_4_desc: "Leading <b>digital infrastructure and growth strategies</b> for content creators, from ground-zero development to <i>IP/personal branding establishment</i>.",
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
        expertise_subtitle: "Meskipun saya sangat mendalami sisi <b>teknis performance marketing</b>, saya tahu bahwa pertumbuhan sejati terjadi ketika Anda memiliki <b>visi yang jelas</b> dan tim yang hebat. Saya spesialis dalam menjembatani kesenjangan tersebut, membangun sistem di mana <i>strategi dan platform Anda bersinergi</i> untuk menghasilkan profit yang terukur dan jangka panjang.",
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
        hero_tagline: "Digital Marketer dengan <b>mindset Co-founder</b>. Saya menjembatani <i>eksekusi teknis</i> dan tujuan bisnis untuk mendorong profit berkelanjutan.",
        hero_contact_btn: "Mari Bekerja Sama",
        story_p2_prefix: "Saya pernah menjadi",
        story_roles: ["bagian dari tim", "seorang founder", "pemilik agensi", "mitra bisnis"],
        story_p1: "Membangun Sistem Pemasaran Digital End-to-End untuk UMKM selama lebih dari 10 tahun.",
        btn_story: "Baca Cerita Lengkap",
        story_paragraphs: [
            "Karir saya tidak dimulai dengan master plan tingkat tinggi; ini dimulai dengan menjual produk online seperti <b>cacing tanah, jamur, sabun susu kambing</b>, dan niche 'tidak seksi' lainnya.",
            "Saat itu, <i>SEO adalah satu-satunya alat yang saya miliki</i>, dan pasar niche ini adalah satu-satunya laboratorium saya. Saya harus membuatnya berhasil. Fase 'mode bertahan hidup' itu menjadi fondasi karir saya, mengajarkan saya cara membangun otoritas digital dari nol mutlak dan menemukan nilai di pasar yang diabaikan orang lain.",
            "Kesuksesan di niche ini dengan cepat berubah menjadi permintaan lokal karena pemilik bisnis melihat hasil saya dan ingin ikut dalam pertumbuhan digital tersebut.",
            "Beroperasi dari <b>Malang</b>—jauh dari keriuhan Jakarta atau Bali—saya menghadapi banyak skeptisisme. Saat itu, kebanyakan orang di kampung halaman saya tidak percaya Anda bisa membangun karir nyata secara online.",
            "Alih-alih pindah, saya memutuskan untuk membuktikan bahwa mereka salah. Saya merekrut dan melatih talenta lokal, membangun agensi pemasaran digital dengan tim kecil kurang dari 10 orang. Kami tidak sekadar bertahan; kami <b>berkembang cepat</b>, mengelola lebih dari <b>1.700+ klien UMKM</b> di seluruh Indonesia hanya dalam dua tahun. Itu adalah pelajaran nyata pertama saya dalam membangun operasional bervolume tinggi yang efisien dengan sumber daya terbatas.",
            "Namun setelah melayani banyak klien, saya menemui jalan buntu. Saya menyadari bahwa mengejar volume menghambat saya untuk membangun sesuatu yang benar-benar berkelanjutan. Saya ingin masuk lebih dalam. Jadi, saya beralih dari pemilik agensi menjadi <b>Mitra Strategis (Co-founder & CMO)</b>.",
            "Proyek percontohan pertama saya adalah dengan brand fashion Muslim, <b>Pricilla.id</b>, yang sebelumnya merupakan salah satu klien saya. Saya mengambil tanggung jawab penuh atas strategi pemasaran dan pertumbuhan, sementara mitra saya fokus sepenuhnya pada produksi dan operasional.",
            "Bersama-sama, kami tidak hanya membangun toko; kami membangun <b>warisan selama 7 tahun</b>. Kami mencapai penjualan bulanan 25.000 pcs, berhasil menembus pasar di seluruh Asia Tenggara, Cina, dan sejauh AS, sambil menyediakan lapangan kerja bagi <b>200+ pekerja lokal</b>. Perjalanan ini membuktikan bahwa berkomitmen pada strategi jangka panjang yang mendalam menciptakan dampak yang jauh lebih besar daripada sekadar mengejar angka.",
            "Kesuksesan dengan satu brand menghasilkan lebih banyak kemitraan, dan di situ lah pendidikan yang sesungguhnya dimulai.",
            "Saya melihat sebuah pola: banyak UMKM memiliki produk hebat dan pemasaran yang lebih baik lagi, namun mereka tetap kesulitan untuk berkembang. Itu adalah teguran bagi saya. Saya menyadari bahwa agar bisnis benar-benar bertahan dalam jangka panjang, <b>penjualan tinggi saja tidak cukup</b>. Anda butuh peta keuangan yang solid untuk menjaga arus kas tetap mengalir dan kepemimpinan yang kuat untuk menjaga tim tetap terinspirasi.",
            "Perjalanan saya adalah tentang <b>dampak</b>—menciptakan penjualan, menciptakan lapangan kerja, dan menciptakan kehadiran digital. Kini, saya ingin berevolusi dengan memahami ilmu tentang keberlanjutan (longevity). Saya mencari peran sebagai <b>Remote Digital Marketing Manager, Performance Marketer, atau Social Media Strategist</b> di mana saya dapat menerapkan keterampilan strategis end-to-end saya ke kancah global. Saya membawa perspektif tingkat bisnis yang memperlakukan setiap kampanye sebagai investasi pertumbuhan.",
            "Misi saya adalah membantu perusahaan Anda berekspansi lebih jauh, sementara saya mempelajari secara mendalam bagaimana Anda menjaga budaya dan berkembang melintasi batas negara dalam jangka panjang. Saya tidak hanya mencari pekerjaan; saya mencari <b>kepingan teka-teki yang hilang dari pendidikan bisnis saya</b>."
        ],
        exp_title: "Pengalaman Profesional",
        exp_bana_role: "Consultant & Team Builder",
        exp_bana_company_desc: "UMKM dengan <b>pertumbuhan tinggi</b> yang terkemuka di sektor FMCG dan produsen camilan terbesar di Jawa Timur dengan 200+ staf. Sebagai kekuatan B2B regional yang memasok grosir utama, perusahaan ini unggul berkat <i>komitmen kualitas premium</i> dan kapasitas produksi besar.",
        exp_bana_desc: "Mendorong <b>pendapatan B2C</b> dan brand awareness nasional melalui optimalisasi digital dan pembentukan <i>tim digital internal yang berkinerja tinggi</i>.",
        exp_bana_channels: ["Meta Ads", "Shopee CPAS", "Marketplace", "TikTok Ads", "Affiliates"],
        exp_alibaba_role: "Social Media Consultant",
        exp_alibaba_company_desc: "Perusahaan dengan <b>pertumbuhan tinggi</b> dan jaringan distribusi gadget terkemuka di Jawa Timur, mengoperasikan 23 cabang ritel strategis. Unggul karena <i>rentang produk yang luas</i> dan estetika toko yang modern.",
        exp_alibaba_desc: "Merevitalisasi performa media sosial—khususnya di <b>TikTok</b>—untuk memperkuat brand awareness lokal di seluruh lokasi cabang dan mendorong konversi ritel melalui <i>konten singkat yang berdampak tinggi</i>.",
        exp_alibaba_channels: ["TikTok Organic", "TikTok Live Stream"],
        exp_maghfirah_role: "Remote Digital Marketing Manager",
        exp_maghfirah_company_desc: "Anak perusahaan terkemuka dari <b>Maghfirah Group</b> yang berspesialisasi dalam distribusi Al-Qur'an berlisensi dan <i>literatur Islam premium</i>. Dikenal karena portofolio buku terlaris nasional dan kualitas produksi kelas atas.",
        exp_maghfirah_desc: "Melikuidasi <b>inventaris stok mati senilai Rp3 Miliar</b> dengan merombak strategi pemasaran digital, mendefinisikan ulang proporsi nilai produk, dan membangun <i>tim pemasaran digital yang berdedikasi</i>.",
        exp_maghfirah_channels: ["Meta Ads", "Shopee Marketplace", "Live Streaming", "KOL"],
        exp_pricilla_role: "Co-founder & CMO",
        exp_pricilla_company_desc: "Pionir dalam industri busana Muslim, yang dikenal karena <b>desain inovatif \"jilbab bolak-balik\"</b>. Awalnya merupakan merek yang berfokus pada B2B, perusahaan ini berkembang menjadi <i>trendsetter busana Muslim fungsional</i>.",
        exp_pricilla_desc: "Mengeksekusi <b>transformasi digital total</b> dengan memigrasikan 100% pemasaran dan akuisisi mitra dari pameran offline ke <i>sistem online yang terintegrasi penuh</i>.",
        exp_pricilla_channels: ["Google Ads", "SEO", "Meta Ads", "CRM"],
        exp_pricilla_stat_adopt: "Sistem Online",
        exp_pricilla_stat_agent: "Agen Elit",
        exp_ideexe_role: "Pendiri & CEO",
        exp_ideexe_company_desc: "Agensi pemasaran digital pionir yang berdedikasi untuk <b>memberdayakan UMKM Indonesia</b>. Dibangun atas visi <i>memperkuat tulang punggung</i> perekonomian nasional.",
        exp_ideexe_desc: "Mendorong <b>akuisisi klien yang cepat</b> dan profitabilitas bisnis dengan menghadirkan <i>layanan pemasaran digital berbasis performa</i> yang disesuaikan untuk segmen UMKM Indonesia.",
        exp_ideexe_channels: ["SEO", "Google Ads", "Facebook Ads", "CRM"],
        exp_ideexe_stat_clients: "klien dlm 2 thn",
        exp_ideexe_stat_web: "website & landing",
        exp_nda_title: "Portfolio Tambahan",
        exp_nda_desc: "Proyek konsultasi privat di bawah NDA. Detail tersedia jika diminta.",
        exp_nda_1_title: "Koperasi Syariah",
        exp_nda_1_desc: "Mengelola <b>kampanye digital dan funnel investor</b> untuk meningkatkan kepercayaan publik dan pertumbuhan modal melalui <i>kesadaran online</i>.",
        exp_nda_2_title: "Dropship High-Velocity",
        exp_nda_2_desc: "Mengeksekusi <b>kerangka kerja pengujian produk cepat</b> dan Facebook Ads skala masif untuk produk UMKM dengan fokus pada <i>efisiensi anggaran tinggi</i>.",
        exp_nda_3_title: "Affiliate Studio Ops",
        exp_nda_3_desc: "Membangun <b>ekosistem berkinerja tinggi</b> untuk live commerce berbasis afiliasi dan <i>strategi monetisasi pihak ketiga</i>.",
        exp_nda_4_title: "Creator Management",
        exp_nda_4_desc: "Memimpin <b>infrastruktur digital dan strategi pertumbuhan</b> bagi kreator konten, mulai dari pengembangan nol hingga <i>pembentukan IP/personal branding</i>.",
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
    document.getElementById('hero-tagline').innerHTML = data.hero_tagline; // Changed to innerHTML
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
        document.getElementById(`exp-${k}-desc`).innerHTML = data[`exp_${k}_desc`]; // Changed to innerHTML
        document.getElementById(`exp-${k}-company-desc`).innerHTML = data[`exp_${k}_company_desc`]; // Changed to innerHTML
        const container = document.getElementById(`exp-${k}-chan-list`);
        container.innerHTML = data[`exp_${k}_channels`].map(c => `<div class="channel-item"><div class="channel-dot"></div><span>${c}</span></div>`).join('');
    });
    document.getElementById('exp-nda-title').textContent = data.exp_nda_title;
    document.getElementById('exp-nda-desc').innerHTML = data.exp_nda_desc; // Changed to innerHTML
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exp-nda-${i}-title`).textContent = data[`exp_nda_${i}_title`];
        document.getElementById(`exp-nda-${i}-desc`).innerHTML = data[`exp_nda_${i}_desc`]; // Changed to innerHTML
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
    document.getElementById('expertise-desc').innerHTML = data.expertise_subtitle; // Changed to innerHTML
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exp-item-${i}-title`).textContent = data[`exp_item_${i}_title`];
        document.getElementById(`exp-item-${i}-desc`).innerHTML = data[`exp_item_${i}_desc`]; // Changed to innerHTML
    }

    // Portfolio & Contact
    document.getElementById('port-title').textContent = data.port_title;
    document.getElementById('port-subtitle').textContent = data.port_subtitle;
    for (let i = 1; i <= 3; i++) {
        document.getElementById(`port-item-${i}-role`).textContent = data[`port_item_${i}_role`];
        document.getElementById(`port-item-${i}-title`).textContent = data[`port_item_${i}_title`];
        document.getElementById(`port-item-${i}-desc`).innerHTML = data[`port_item_${i}_desc`]; // Changed to innerHTML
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
