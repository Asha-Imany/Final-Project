console.log("daerah.js jalan");
console.log(typeof daerah, typeof destinasi);
const app = document.getElementById("app");
const id = new URLSearchParams(location.search).get("id") || "labuan-bajo";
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

    <h2>Tentang destinasi</h2>
    <div class="grid">
      <p>${data.tentang}</p>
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
      <div class="kotak"><h3>Penginapan terdekat</h3><p>${data.penginapan}</p></div>
      <div class="kotak"><h3>Kuliner khas</h3><p>${data.kuliner}</p></div>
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