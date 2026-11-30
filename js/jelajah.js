(function () {
  const TAB_KEY = "nusaterra:jelajahTab";
  const PAGE_KEY = "nusaterra:jelajahPage";

  function read(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function write(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      /* storage diblokir, abaikan */
    }
  }

  const radios = document.querySelectorAll('input[name="tab"]');
  if (!radios.length) return;

  const saved = read(TAB_KEY);
  const savedRadio = saved ? document.getElementById(saved) : null;
  if (savedRadio && savedRadio.name === "tab") savedRadio.checked = true;

  const page = location.pathname.split("/").pop() || "all.html";
  if (page === "all.html" || page === "jelajah.html") write(PAGE_KEY, page);

  radios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      write(TAB_KEY, radio.id);
    });
  });

  if (location.hash === "#jelajah") {
    const section = document.getElementById("jelajah");
    if (section) section.scrollIntoView();
  }
})();