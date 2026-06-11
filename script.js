// ========== DATA GEJALA ==========
const gejalaData = [
    { id: 1, kode: 'G01', nama: 'Daun menguning dan rontok', bobot: 3 },
    { id: 2, kode: 'G02', nama: 'Bercak hitam pada buah', bobot: 4 },
    { id: 3, kode: 'G03', nama: 'Batang layu dan busuk', bobot: 5 },
    { id: 4, kode: 'G04', nama: 'Buah kecil dan keriting', bobot: 3 },
    { id: 5, kode: 'G05', nama: 'Ujung daun terbakar seperti tersiram air panas', bobot: 4 },
    { id: 6, kode: 'G06', nama: 'Bercak putih seperti tepung pada daun', bobot: 3 },
    { id: 7, kode: 'G07', nama: 'Tanaman tumbuh kerdil', bobot: 4 },
    { id: 8, kode: 'G08', nama: 'Buah berlubang-lubang', bobot: 5 },
    { id: 9, kode: 'G09', nama: 'Daun menggulung ke bawah', bobot: 3 },
    { id: 10, kode: 'G10', nama: 'Akar membusuk berwarna coklat', bobot: 5 }
];

// ========== DATA SOLUSI ==========
const solusiData = {
    1: { kode: 'S01', desk: 'Aplikasi fungisida mankozeb 2g/L air, semprot 3 hari sekali. Perbaiki sistem saluran drainase.', urg: 'Berat' },
    2: { kode: 'S02', desk: 'Pangkas bagian tanaman yang terserang. Semprot bakterisida tembaga 1.5g/L seminggu sekali.', urg: 'Berat' },
    3: { kode: 'S03', desk: 'Sanitasi lahan secara total, aplikasikan agens hayati Trichoderma 10g/tanaman. Kurangi kelembaban.', urg: 'Berat' },
    4: { kode: 'S04', desk: 'Semprot insektisida sistemik untuk vektor kutu. Tambah asupan pupuk Kalsium 5g/tanaman.', urg: 'Sedang' },
    5: { kode: 'S05', desk: 'Pasang mulsa plastik hitam perak pada bedengan. Atur jadwal penyiraman pada pagi hari saja.', urg: 'Ringan' },
    6: { kode: 'S06', desk: 'Semprot belerang larut 3g/L air tiap 4 hari. Jaga sirkulasi udara mikro vegetasi tanaman.', urg: 'Sedang' },
    7: { kode: 'S07', desk: 'Aplikasi kombinasi pupuk hayati cair dan pengocoran NPK Mutiara 16-16-16 sebanyak 5g/tanaman.', urg: 'Sedang' },
    8: { kode: 'S08', desk: 'Semprot insektisida berbahan aktif abamektin 2ml/L. Pasang perangkap kuning (Yellow Sticky Trap).', urg: 'Berat' },
    9: { kode: 'S09', desk: 'Semprot akarisida dosis minimal 1ml/L. Segera pangkas daun bergejala tinggi kemudian bakar.', urg: 'Sedang' },
    10: { kode: 'S10', desk: 'Rendam / kocor perakaran tanaman dengan fungisida metalaksil. Ganti media tanah steril bila pada pot.', urg: 'Berat' }
};

// ========== ATURAN FORWARD CHAINING ==========
const aturan = [
    { g: 1, s: 1 }, { g: 2, s: 2 }, { g: 3, s: 3 }, { g: 4, s: 4 }, { g: 5, s: 5 },
    { g: 6, s: 6 }, { g: 7, s: 7 }, { g: 8, s: 8 }, { g: 9, s: 9 }, { g: 10, s: 10 },
    { g: 1, s: 3 }, { g: 2, s: 1 }, { g: 3, s: 10 }, { g: 5, s: 6 }, { g: 9, s: 4 }
];

const deskripsiGejala = {
    1: 'Daun mengalami klorosis merata, menguning, kemudian gugur sebelum waktunya akibat patogen atau defisiensi hara.',
    2: 'Timbul lesi atau noktah hitam melingkar pada dinding buah cabai, memicu pembusukan kering (Antraknosa).',
    3: 'Batang kehilangan turgor, layu mendadak, berwarna coklat kehitaman, lunak, dan busuk basah akibat Phytophthora.',
    4: 'Distorsi morfologi buah tanaman; ukuran kerdil ekstrem disertai permukaan mengkerut/keriting masif.',
    5: 'Nekrosis marginal (ujung daun hangus gosong) menyerupai gejala terbakar akibat minimnya unsur hara Kalium (K).',
    6: 'Lapisan miselium putih menyerupai bedak bubuk tepung menutupi permukaan daun, mengganggu proses fotosintesis.',
    7: 'Stunting kronis, tinggi tanaman jauh di bawah rerata pertumbuhan usia normal, dipicu infeksi internal nematoda.',
    8: 'Perforasi (lubang bekas gigitan) pada organ buah cabai akibat penetrasi ulat gerayak atau komoditas hama penggerek.',
    9: 'Helaian daun melengkung/menggulung ke arah bawah akibat isapan cairan sel seluler oleh serangan koloni kutu.',
    10: 'Kerusakan korteks akar, berubah warna menjadi coklat gelap, membusuk rapuh, dan tanaman ambruk dari perakarannya.'
};

// ========== STATE ==========
let selectedGejala = new Set();
let riwayat = [];
let currentPage = 'beranda';

// Load riwayat
try {
    const saved = localStorage.getItem('riwayatCabai');
    if (saved) riwayat = JSON.parse(saved);
} catch(e) { riwayat = []; }

// ========== UTILITY ==========
function showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.style.cssText = `position:fixed; bottom:20px; left:50%; transform:translateX(-50%); z-index:10000; display:flex; flex-direction:column; gap:8px; pointer-events:none;`;
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.style.cssText = `background:${type==='success'?'#059669':type==='error'?'#DC2626':'#2D6A4F'}; color:white; padding:12px 20px; border-radius:12px; font-size:0.85rem; font-weight:500; box-shadow:0 4px 12px rgba(0,0,0,0.15); animation:slideUp 0.3s ease; pointer-events:auto; max-width:90vw; text-align:center;`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function showLoadingSpinner(elementId, show) {
    const el = document.getElementById(elementId);
    if (!el) return;
    if (show) {
        el.setAttribute('data-original', el.innerHTML);
        el.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        el.disabled = true;
    } else {
        const orig = el.getAttribute('data-original');
        if (orig) el.innerHTML = orig;
        el.disabled = false;
    }
}

function showSkeletonLoading() {
    document.getElementById('rekomendasiBox').innerHTML = `
        <div class="skeleton" style="height:80px; margin-bottom:12px;"></div>
        <div class="skeleton" style="height:80px; margin-bottom:12px;"></div>
        <div class="skeleton" style="height:80px;"></div>
    `;
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navHeight = document.querySelector('nav')?.offsetHeight || 70;
        window.scrollTo({ top: section.offsetTop - navHeight - 10, behavior: 'smooth' });
    }
}

function updateActiveNavLink(pageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) link.classList.add('active');
    });
}

function showPageAndScroll(pageId, sectionId) {
    currentPage = pageId;
    updateActiveNavLink(pageId);
    scrollToSection(sectionId);
}

function loadInfoGejala() {
    const grid = document.getElementById('infoGejalaGrid');
    if (grid) {
        grid.innerHTML = gejalaData.map(g => `
            <div class="info-card">
                <h4>${g.kode} - ${g.nama}</h4>
                <p>${deskripsiGejala[g.id]}</p>
            </div>
        `).join('');
    }
}

function renderGejala() {
    const container = document.getElementById('gejalaList');
    const keyword = document.getElementById('searchGejala')?.value.toLowerCase() || '';
    const filtered = gejalaData.filter(g => g.kode.toLowerCase().includes(keyword) || g.nama.toLowerCase().includes(keyword));
    if (!container) return;
    if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted);">Tidak ditemukan gejala</div>';
        return;
    }
    container.innerHTML = filtered.map(g => `
        <div class="gejala-item ${selectedGejala.has(g.id) ? 'selected' : ''}" data-id="${g.id}">
            <input type="checkbox" ${selectedGejala.has(g.id) ? 'checked' : ''}>
            <span class="kode-gejala">${g.kode}</span>
            <span>${g.nama}</span>
        </div>
    `).join('');
    document.querySelectorAll('.gejala-item').forEach(el => {
        const id = parseInt(el.dataset.id);
        const cb = el.querySelector('input');
        cb.addEventListener('change', (e) => { e.stopPropagation(); toggleGejala(id, cb.checked); });
        el.addEventListener('click', (e) => {
            if (e.target.tagName !== 'INPUT') {
                cb.checked = !cb.checked;
                toggleGejala(id, cb.checked);
            }
        });
    });
    const info = document.getElementById('infoTerpilih');
    if (info) info.innerHTML = `<i class="fas fa-check-circle"></i> ${selectedGejala.size} gejala terpilih${selectedGejala.size ? '' : ', silakan pilih gejala'}`;
    const btnDiag = document.getElementById('btnDiagnosa');
    if (btnDiag) btnDiag.disabled = selectedGejala.size === 0;
}

function toggleGejala(id, state) {
    if (state) selectedGejala.add(id);
    else selectedGejala.delete(id);
    renderGejala();
}

function resetPilihan() {
    if (selectedGejala.size === 0) return;
    selectedGejala.clear();
    renderGejala();
    document.getElementById('rekomendasiBox').innerHTML = '<div class="kosong"><i class="fas fa-seedling"></i><p>Hasil rekomendasi akan muncul di sini</p></div>';
    document.getElementById('confFill').style.width = '0%';
    document.getElementById('confValue').innerText = '0%';
    document.getElementById('confDesc').innerHTML = '<i class="fas fa-info-circle"></i> Pilih gejala untuk memulai diagnosa';
    showToast('Pilihan gejala telah direset', 'info');
}

function selectAllGejala() {
    gejalaData.forEach(g => selectedGejala.add(g.id));
    renderGejala();
    showToast(`${gejalaData.length} gejala telah dipilih`, 'success');
}

// ========== DIAGNOSA ==========
async function diagnosaForward() {
    if (selectedGejala.size === 0) {
        showToast('🌶️ Mohon pilih minimal satu gejala!', 'error');
        return;
    }
    showLoadingSpinner('btnDiagnosa', true);
    showSkeletonLoading();
    await new Promise(r => setTimeout(r, 800));
    const solusiMap = new Map();
    let totalBobot = 0;
    for (let idGejala of selectedGejala) {
        const gejala = gejalaData.find(g => g.id === idGejala);
        const bobot = gejala ? gejala.bobot : 1;
        const aturanCocok = aturan.filter(a => a.g === idGejala);
        for (let rule of aturanCocok) {
            const sol = solusiData[rule.s];
            if (sol) {
                if (!solusiMap.has(rule.s)) solusiMap.set(rule.s, { ...sol, bobot: 0 });
                solusiMap.get(rule.s).bobot += bobot;
                totalBobot += bobot;
            }
        }
    }
    let rekomendasi = Array.from(solusiMap.values()).sort((a,b) => b.bobot - a.bobot).slice(0,3);
    const maxBobot = selectedGejala.size * 5;
    let confidence = maxBobot > 0 ? Math.min(100, Math.round((totalBobot / maxBobot) * 100)) : 0;
    const confFill = document.getElementById('confFill');
    const confValue = document.getElementById('confValue');
    confFill.style.transition = 'width 0.5s ease';
    confFill.style.width = '0%';
    setTimeout(() => confFill.style.width = confidence + '%', 50);
    confValue.innerHTML = confidence + '%';
    let descText = confidence >= 70 ? 'Akurasi Tinggi - Penanganan direkomendasikan segera!' : (confidence >= 40 ? 'Akurasi Sedang - Validasi dengan kondisi cuaca riil' : 'Akurasi Rendah - Disarankan inspeksi laboratorium');
    let descIcon = confidence >= 70 ? '✅' : (confidence >= 40 ? '⚠️' : '🔴');
    document.getElementById('confDesc').innerHTML = `<i class="fas fa-chart-line"></i> ${descIcon} ${descText}`;
    const resultBox = document.getElementById('rekomendasiBox');
    if (rekomendasi.length === 0) {
        resultBox.innerHTML = '<div class="kosong"><i class="fas fa-search"></i><p>Tidak ditemukan solusi yang sesuai</p></div>';
    } else {
        resultBox.innerHTML = rekomendasi.map(s => {
            let urgStyle = '', urgText = '';
            if (s.urg === 'Berat') { urgStyle = 'background:#FEE2E2; color:#DC2626;'; urgText = '⚠️ Prioritas Tinggi'; }
            else if (s.urg === 'Sedang') { urgStyle = 'background:#FEF3C7; color:#D97706;'; urgText = '📋 Prioritas Sedang'; }
            else { urgStyle = 'background:#D1FAE5; color:#059669;'; urgText = '✅ Prioritas Ringan'; }
            return `
                <div class="solusi-item">
                    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; margin-bottom:12px; align-items:center;">
                        <strong>📌 Kode: ${s.kode}</strong>
                        <span style="${urgStyle} padding:4px 10px; border-radius:20px; font-size:0.7rem; font-weight:700;">${urgText}</span>
                    </div>
                    <div style="font-size:0.85rem; color: var(--text-dark); margin-bottom:8px;">💊 <strong>Tindakan:</strong> ${s.desk}</div>
                    <div style="font-size:0.7rem; color:var(--text-muted);">🎯 Kecocokan: ${Math.round((s.bobot / maxBobot) * 100)}%</div>
                </div>
            `;
        }).join('');
    }
    try {
        riwayat.unshift({ id: Date.now(), tanggal: new Date().toLocaleString('id-ID'), gejala: selectedGejala.size, confidence: confidence, solusi: rekomendasi.map(s => `${s.kode} (${s.urg})`).join(', ') });
        if (riwayat.length > 10) riwayat.pop();
        localStorage.setItem('riwayatCabai', JSON.stringify(riwayat));
    } catch(e) {}
    showLoadingSpinner('btnDiagnosa', false);
    showToast('Diagnosa selesai!', 'success');
}

// ========== CETAK PDF ==========
function cetakHasil() {
    let conf = document.getElementById('confValue').innerText;
    if (conf === '0%') { showToast('Belum ada hasil diagnosa untuk dicetak!', 'error'); return; }
    const resultHTML = document.getElementById('rekomendasiBox').innerHTML;
    const tanggal = new Date().toLocaleString('id-ID');
    const docId = 'CC-' + Date.now().toString().slice(-6);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html><head><title>Laporan Diagnosa CabaiCare</title><meta charset="UTF-8">
        <style>
            *{margin:0;padding:0;box-sizing:border-box;}
            body{font-family:'Plus Jakarta Sans',Arial,sans-serif; padding:40px; max-width:800px; margin:0 auto; color:#212529; background:#fff;}
            h1{color:#2D6A4F; border-bottom:3px solid #2D6A4F; padding-bottom:12px; margin-bottom:24px;}
            .header{text-align:center; margin-bottom:30px;}
            .logo{font-size:28px; font-weight:800; color:#2D6A4F;}
            .logo span{color:#E76F51;}
            .meta{background:#F8F9FA; padding:16px; border-radius:12px; margin-bottom:24px;}
            .confidence{background:#2D6A4F; color:white; padding:12px; border-radius:12px; margin-bottom:24px; text-align:center;}
            .confidence h3{font-size:28px;}
            .solusi-item{border:1px solid #E9ECEF; border-left:4px solid #2D6A4F; margin:16px 0; padding:16px; border-radius:8px;}
            .footer{margin-top:40px; text-align:center; font-size:11px; color:#6C757D; border-top:1px solid #E9ECEF; padding-top:20px;}
        </style>
        </head><body>
        <div class="header"><div class="logo">Cabai<span>Care</span></div><p>Sistem Pakar Mitigasi Gagal Panen Cabai</p></div>
        <div class="meta"><p><strong>ID Laporan:</strong> ${docId}</p><p><strong>Tanggal:</strong> ${tanggal}</p><p><strong>Jumlah Gejala:</strong> ${selectedGejala.size} gejala</p></div>
        <div class="confidence"><p>Tingkat Keyakinan Sistem</p><h3>${conf}</h3></div>
        <h3>📋 Hasil Rekomendasi Penanganan:</h3>
        ${resultHTML}
        <div class="footer"><p>Dokumen ini diterbitkan secara otomatis oleh CabaiCare Expert System</p><p>© 2026 CabaiCare - All Rights Reserved</p></div>
        </body></html>
    `);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 500);
}

function showRiwayat() {
    if (riwayat.length === 0) { showToast('📭 Belum ada riwayat diagnosa', 'info'); return; }
    let pesan = '📜 RIWAYAT DIAGNOSA CABAICARE 📜\n\n';
    riwayat.forEach((item, i) => { pesan += `${i+1}. 📅 ${item.tanggal}\n   📊 Akurasi: ${item.confidence}% | Gejala: ${item.gejala}\n   💊 Solusi: ${item.solusi}\n\n`; });
    alert(pesan);
}

function kembaliKeAwal() {
    showPageAndScroll('beranda', 'berandaSection');
    resetPilihan();
}

function animateLoading(callback) {
    const container = document.getElementById('loadingContainer');
    const fill = document.getElementById('loadingFill');
    const btn = document.getElementById('btnMulaiSistem');
    container.classList.add('active');
    btn.disabled = true;
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 10) + 5;
        if (progress >= 100) { progress = 100; clearInterval(interval); setTimeout(callback, 300); }
        fill.style.width = progress + '%';
    }, 120);
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', function() {
    // Splash
    const btnMulai = document.getElementById('btnMulaiSistem');
    const splash = document.getElementById('splashScreen');
    const mainContent = document.getElementById('mainContent');
    btnMulai.addEventListener('click', () => {
        animateLoading(() => {
            splash.style.opacity = '0';
            setTimeout(() => { splash.style.display = 'none'; mainContent.style.display = 'block'; scrollToSection('berandaSection'); }, 500);
        });
    });
    // Navigasi
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            let section = '';
            if (page === 'beranda') section = 'berandaSection';
            else if (page === 'info') section = 'infoSection';
            else if (page === 'diagnosa') section = 'diagnosaSection';
            else if (page === 'tentang') section = 'tentangSection';
            if (section) showPageAndScroll(page, section);
            document.getElementById('navMenu')?.classList.remove('active');
        });
    });
    // Tombol aksi
    document.getElementById('keDiagnosaBtn')?.addEventListener('click', () => showPageAndScroll('diagnosa', 'diagnosaSection'));
    document.getElementById('btnKembaliAwal')?.addEventListener('click', kembaliKeAwal);
    document.getElementById('btnDiagnosa')?.addEventListener('click', diagnosaForward);
    document.getElementById('btnReset')?.addEventListener('click', resetPilihan);
    document.getElementById('btnSelectAll')?.addEventListener('click', selectAllGejala);
    document.getElementById('btnCetak')?.addEventListener('click', cetakHasil);
    document.getElementById('riwayatBtn')?.addEventListener('click', (e) => { e.preventDefault(); showRiwayat(); document.getElementById('navMenu')?.classList.remove('active'); });
    document.getElementById('searchGejala')?.addEventListener('input', renderGejala);
    document.getElementById('menuToggle')?.addEventListener('click', () => document.getElementById('navMenu').classList.toggle('active'));
    // Scroll navbar effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
    // Ripple effect
    document.querySelectorAll('button').forEach(btn => btn.classList.add('ripple'));
    // Intersection Observer untuk animasi section
    const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: 0.1 });
    document.querySelectorAll('.page-section').forEach(section => observer.observe(section));
    // Load data awal
    loadInfoGejala();
    renderGejala();
    // Active nav based on scroll
    window.addEventListener('scroll', () => {
        const sections = ['berandaSection', 'infoSection', 'diagnosaSection', 'tentangSection'];
        const navHeight = document.querySelector('nav').offsetHeight;
        let current = '';
        for (let sec of sections) {
            const el = document.getElementById(sec);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= navHeight + 120 && rect.bottom >= navHeight + 120) {
                    if (sec === 'berandaSection') current = 'beranda';
                    else if (sec === 'infoSection') current = 'info';
                    else if (sec === 'diagnosaSection') current = 'diagnosa';
                    else if (sec === 'tentangSection') current = 'tentang';
                    break;
                }
            }
        }
        if (current) updateActiveNavLink(current);
    });
});