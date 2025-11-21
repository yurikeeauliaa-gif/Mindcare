/* ===============================
   NAVBAR MOBILE TOGGLE
   =============================== */
const Navbar = (() => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');

  const init = () => {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  };

  return { init };
})();

/* ===============================
   HERO / TENTANG MindCare
   =============================== */
const Hero = (() => {
  const tentangSection = document.getElementById('tentang');
  const btnPelajari = document.querySelector('.btn-utama');

  const openTentang = (e) => {
    e.preventDefault();
    tentangSection.classList.add('show-modal');
    tentangSection.scrollIntoView({ behavior: "smooth" });
  };

  const closeTentang = () => {
    tentangSection.classList.remove('show-modal');
  };

  const init = () => {
    btnPelajari.addEventListener('click', openTentang);
    window.closeTentang = closeTentang; // supaya onclick HTML tetap jalan
  };

  tentangSection.addEventListener('click', e => {
    if (e.target === tentangSection) closeTentang();
});


  return { init };
})();

/* ===============================
   ARTIKEL DETAIL PANEL
   =============================== */
const ArtikelPanel = (() => {
  const artikel = {
    artikel1: `
      <h3>Belajar Mengenal Diri Sendiri</h3>
      <p>Mengenal diri membantumu memahami emosi, pola pikir, dan kebutuhanmu.</p>
      <p>Dengan mengenal diri, kamu dapat mengambil keputusan lebih tepat dan hidup lebih stabil.</p>
    `,
    artikel2: `
      <h3>Menangani Stres dengan Bijak</h3>
      <p>Stres tidak selalu buruk, tetapi jika tidak dikelola dapat mengganggu hidupmu.</p>
      <p>Cobalah tarik napas dalam, atur pola tidur, dan beri jeda istirahat.</p>
    `,
    artikel3: `
      <h3>Pentingnya Istirahat untuk Pikiran</h3>
      <p>Otak manusia bekerja tanpa henti, sehingga butuh waktu untuk pulih.</p>
      <p>Luangkan waktu untuk meditasi, tidur cukup, dan hindari penggunaan gadget berlebih.</p>
    `,
    artikel4: `
      <h3>Mengelola Overthinking</h3>
      <p>Overthinking membuatmu terjebak pada pikiran buruk yang belum tentu terjadi.</p>
      <p>Belajar fokus pada hal yang dapat kamu kendalikan adalah kunci meredakannya.</p>
    `
  };

  const showDetail = (id) => {
    const panel = document.getElementById("detailPanel");
    const content = document.getElementById("panelContent");
    content.innerHTML = artikel[id] || '';
    panel.classList.add("active");
  };

  const closeDetail = () => {
    document.getElementById("detailPanel").classList.remove("active");
  };

  window.showDetail = showDetail;
  window.closeDetail = closeDetail;

  return { showDetail, closeDetail };
})();

/* ===============================
   TES MENTAL
   =============================== */
const TestMental = (() => {
  const btnTest = document.querySelector('.btn-test');

  const calculateScore = () => {
    const selects = document.querySelectorAll('.test-form select');
    let score = 0;
    selects.forEach(select => {
      const val = select.value;
      if (val === 'Sangat sering') score += 3;
      else if (val === 'Sering') score += 2;
      else if (val === 'Kadang-kadang') score += 1;
    });

    if (score <= 2) return 'Kondisi mentalmu cukup stabil. 🌼';
    else if (score <= 4) return 'Kamu sedikit tertekan. 🌿';
    else return 'Tanda-tanda stres terlihat. 💬';
  };

  const init = () => {
    btnTest.addEventListener('click', () => {
      alert(calculateScore());
    });
  };

  return { init };
})();

/* ===============================
   CURHAT
   =============================== */
const Curhat = (() => {
  const form = document.getElementById("curhatForm");
  const curhatList = document.getElementById("curhatList");
  const btnClear = document.getElementById("clearHistory");

  const loadCurhat = () => {
    const data = JSON.parse(localStorage.getItem("curhatData")) || [];
    curhatList.innerHTML = data.map(item => `
      <div class="curhat-item">
        <small>${item.waktu}</small>
        <p>${item.isi}</p>
      </div>
    `).join('');
  };

  const saveCurhat = (e) => {
    e.preventDefault();
    const text = document.getElementById("curhatText").value.trim();
    if (!text) return alert("Curhatan tidak boleh kosong!");
    let data = JSON.parse(localStorage.getItem("curhatData")) || [];
    data.push({ isi: text, waktu: new Date().toLocaleString("id-ID") });
    localStorage.setItem("curhatData", JSON.stringify(data));
    document.getElementById("curhatText").value = "";
    loadCurhat();
  };

  const clearCurhat = () => {
    if (confirm("Yakin ingin menghapus semua curhatan?")) {
      localStorage.removeItem("curhatData");
      loadCurhat();
    }
  };

  const init = () => {
    form.addEventListener("submit", saveCurhat);
    btnClear.addEventListener("click", clearCurhat);
    loadCurhat();
  };

  return { init, loadCurhat };
})();

/* ===============================
   MOOD TRACKER
   =============================== */
const MoodTracker = (() => {
  const moodMsg = document.getElementById('mood-msg');

  const showMoodMsg = (v) => {
    const msg = {
      happy: 'Bagus! Tetap lakukan hal yang membuatmu bahagia hari ini.',
      okay: 'Biasa — jaga ritme, istirahat cukup.',
      sad: 'Sedih itu wajar. Coba bicara dengan teman atau tulis perasaanmu.',
      stressed: 'Coba tarik napas perlahan, istirahat sebentar. Jika sering, pertimbangkan bicara ke konselor.'
    }[v] || '';
    moodMsg.textContent = msg;
  };

  const init = () => {
    document.querySelectorAll('.mood').forEach(el => el.addEventListener('click', () => {
      const val = el.dataset.val;
      localStorage.setItem('mindcare_mood', JSON.stringify({ val, t: Date.now() }));
      showMoodMsg(val);
    }));

    const lastMood = JSON.parse(localStorage.getItem('mindcare_mood') || 'null');
    if(lastMood) showMoodMsg(lastMood.val);
  };

  return { init, showMoodMsg };
})();

/* ===============================
   INIT SEMUA MODULE
   =============================== */
document.addEventListener("DOMContentLoaded", () => {
  Navbar.init();
  Hero.init();
  TestMental.init();
  Curhat.init();
  MoodTracker.init();
});
