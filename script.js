const i18n = {
    id: {
        "nav-home": "Home", "nav-edu": "Pendidikan", "nav-exp": "Pengalaman",
        "nav-proj": "Proyek", "nav-cert": "Sertifikasi", "nav-resume": "Resume",
        "greeting": "Halo semuanya! 👋", "im-a": "Saya seorang",
        "resume-desc": "Unduh CV lengkap saya untuk melihat rincian pekerjaan dan keahlian teknis lainnya.",
        "download-btn": "Download Resume", "cta-btn": "Hubungi Saya", "footer-made": "Dibuat dengan",
        "edu-unilak": "Universitas Lancang Kuning", "edu-unilak-desc": "S1 Sistem Informasi - IPK 3.35",
        "edu-smk": "SMK Negeri 6 Pekanbaru", "edu-smk-desc": "Rekayasa Perangkat Lunak - Nilai 83.93",
        "exp-1-title": "IT Officer (UPPKB Tenayan Raya)", "exp-2-title": "Freelance Technical Support",
        "exp-3-title": "Admin HR (PT Sumatera Kemasindo)", "proj-1-title": "Refreshment Hardware Perbankan",
        "proj-1-desc": "Pembaruan infrastruktur IT di Bank Sinarmas Syaria.",
        "proj-2-title": "Sistem Pengarsipan Digital", "proj-2-desc": "Rancang bangun aplikasi arsip untuk tugas akhir.",
        "cert-1": "IT Support Google - Coursera", "cert-2": "Cybersecurity - Coursera", "cert-3": "Laravel Web Dev - Sanbercode"
    },
    en: {
        "nav-home": "Home", "nav-edu": "Education", "nav-exp": "Experience",
        "nav-proj": "Projects", "nav-cert": "Certifications", "nav-resume": "Resume",
        "greeting": "Hello everyone! 👋", "im-a": "I'm an",
        "resume-desc": "Download my full CV to see detailed job descriptions and technical skills.",
        "download-btn": "Download Resume", "cta-btn": "Get in Touch", "footer-made": "Made with",
        "edu-unilak": "Lancang Kuning University", "edu-unilak-desc": "Bachelor of Information Systems - GPA 3.35",
        "edu-smk": "Vocational High School 6 Pekanbaru", "edu-smk-desc": "Software Engineering - Grade 83.93",
        "exp-1-title": "IT Officer (UPPKB Tenayan Raya)", "exp-2-title": "Freelance Technical Support",
        "exp-3-title": "HR Admin (PT Sumatera Kemasindo)", "proj-1-title": "Banking Hardware Refreshment",
        "proj-1-desc": "IT infrastructure update at Bank Sinarmas Syaria.",
        "proj-2-title": "Digital Archiving System", "proj-2-desc": "Development of an archiving application for graduation thesis.",
        "cert-1": "Google IT Support - Coursera", "cert-2": "Cybersecurity - Coursera", "cert-3": "Laravel Web Dev - Sanbercode"
    }
};

const words = ["IT Support Specialist.", "Technical Admin.", "System Administrator.", "Network Technician.", "HR Admin Support."];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function type() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    const current = words[wordIndex];
    el.textContent = isDeleting ? current.substring(0, charIndex - 1) : current.substring(0, charIndex + 1);
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

    let speed = isDeleting ? 50 : 150;
    if (!isDeleting && charIndex === current.length) { isDeleting = true; speed = 2000; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; speed = 500; }
    setTimeout(type, speed);
}

document.getElementById('theme-toggle').onclick = () => {
    const body = document.body;
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.getElementById('theme-toggle').innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
};

document.getElementById('lang-toggle').onclick = () => {
    const body = document.body;
    const next = body.getAttribute('data-lang') === 'id' ? 'en' : 'id';
    body.setAttribute('data-lang', next);
    document.getElementById('lang-toggle').innerText = next.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.innerText = i18n[next][el.getAttribute('data-i18n')];
    });
};

function toggleSection(id) {
    document.querySelectorAll('.timeline-container, .resume-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    if (id !== 'home') document.getElementById(id).classList.add('active');
    const link = document.getElementById('link-' + id);
    if (link) link.classList.add('active');
    if (window.innerWidth <= 768) document.getElementById('nav-links').classList.remove('show');
}

document.getElementById('burger-menu').onclick = (e) => { e.stopPropagation(); document.getElementById('nav-links').classList.toggle('show'); };
document.getElementById('cta-button').onclick = (e) => { e.stopPropagation(); document.getElementById('social-options').classList.toggle('show'); };
document.addEventListener('click', () => { document.getElementById('nav-links').classList.remove('show'); });

document.addEventListener('DOMContentLoaded', () => { type(); toggleSection('home'); });