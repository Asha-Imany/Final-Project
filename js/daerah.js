console.log("daerah.js jalan");
console.log(typeof daerah, typeof destinasi);
const app = document.getElementById("app");
const id = new URLSearchParams(location.search).get("id") 
const data = Object.hasOwn(daerah, id) ? daerah[id] : null;
const kembali = '<p><a href="all.html#destinasi">← Kembali ke Destinasi Unggulan</a></p>';

if (!data) {
  app.innerHTML = kembali + "<h1>Destinasi belum tersedia.</h1>";
} else {
  document.title = data.nama + " - NUSATERRA";

  app.innerHTML = `
    ${kembali}
    <header class="hero" style="background-image: linear-gradient(transparent 30%, rgba(5,15,40,.8)), url('${data.foto}')">
      <h1>${data.nama}</h1>
      <p>${data.deskripsi}</p>
    </header>

    <div class="tentang">
      <div>
        <h2>Tentang destinasi</h2>
        <p>${data.tentang}</p>
      </div>
      <div class="kotak"><h3>⭐ Fakta Menarik</h3><p>${data.fakta}</p></div>
    </div>

    <h2>Aktivitas yang bisa dilakukan</h2>
    <div class="grid">
      ${data.aktivitas.map((a) => `
        <div class="kartu">
          <img src="${a.foto}" alt="${a.judul}">
          <div class="isi"><h3>${a.judul}</h3><p>${a.teks}</p></div>
        </div>`).join("")}
    </div>

        <h2>Informasi penting</h2>
    <div class="grid">
      <div class="kotak info">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="#14246f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20V6M3 14h18v6M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/></svg>
          Penginapan terdekat
        </h3>
        <p>${data.penginapan}</p>
        <img src="${data.penginapanFoto}" alt="Penginapan terdekat">
        <span class="lihat">Lihat Rekomendasi →</span>
      </div>

      <div class="kotak info">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="#14246f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M17 3c-2 1-3 3.5-3 6s1 3 3 3v9"/></svg>
          Kuliner khas
        </h3>
        <p>${data.kuliner}</p>
        <img src="${data.kulinerFoto}" alt="Kuliner khas">
        <span class="lihat">Lihat Rekomendasi →</span>
      </div>
    </div>

    <h2>Jelajahi destinasi lainnya</h2>
    <div class="grid">
      ${data.lainnya.map((d) => `
        <a class="kartu" href="${d.link}">
          <img src="${d.foto}" alt="${d.nama}">
          <span class="isi"><h3>${d.nama}</h3>${d.daerah}</span>
        </a>`).join("")}
    </div>

    <div class="banner">
      <h2>Yuk, jelajahi ${data.nama}!</h2>
      <a class="tombol" href="${data.maps}" target="_blank" rel="noopener">Buka di Google Maps</a>
    </div>
  `;
}