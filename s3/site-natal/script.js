// This file draws the page from the data in config.js.
// To change the band, the songs or the concert details, edit config.js (not this file).

{
  const C = (typeof CONFIG === "object" && CONFIG) ? CONFIG : {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const filled = v => typeof v === "string" && v.trim() !== "";

  // Puts the value in the element, or a grey placeholder when the value is empty.
  const show = (id, value, placeholder) => {
    const el = $(id);
    if (!el) return;
    if (filled(value)) { el.textContent = value; el.classList.remove("ph"); }
    else { el.textContent = placeholder; el.classList.add("ph"); }
  };

  // ---- Band name and tagline ----
  show("band-name", C.bandName, "Nome da banda");
  show("tagline", C.tagline, "tocam o Natal");
  document.title = filled(C.bandName) ? `${C.bandName} · Concerto de Natal` : "Concerto de Natal";

  // ---- Date, time and place ----
  const when = filled(C.date) ? new Date(C.date) : null;
  const okDate = when && !isNaN(when);
  const dayText = okDate ? when.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }) : "";
  const timeText = okDate ? when.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }).replace(":", "h") : "";
  show("when", okDate ? `${dayText[0].toUpperCase()}${dayText.slice(1)}, ${timeText}` : "", "Data por anunciar");
  show("where", C.venue, "Local por anunciar");
  show("f-date", okDate ? when.toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" }) : "", "Por anunciar");
  show("f-time", okDate ? timeText + (filled(C.doors) ? ` (portas às ${C.doors})` : "") : "", "Por anunciar");
  show("f-venue", C.venue, "Por anunciar");
  show("f-entry", C.entry, "Por anunciar");

  // ---- Setlist ----
  const songs = Array.isArray(C.setlist) ? C.setlist.filter(s => s && filled(s.title)) : [];
  if (songs.length) {
    $("setlist").innerHTML = songs.map(s =>
      `<li><span class="t">${esc(s.title)}<span class="o">${esc(s.origin || "")}</span></span><span class="d">${esc(s.length || "")}</span></li>`
    ).join("");
    const secs = songs.reduce((sum, s) => {
      const [m, x] = String(s.length || "0:0").split(":").map(Number);
      return sum + (m || 0) * 60 + (x || 0);
    }, 0);
    $("total").textContent = `${songs.length} ${songs.length === 1 ? "música" : "músicas"}` + (secs ? ` · cerca de ${Math.round(secs / 60)} minutos` : "");
  } else {
    $("setlist").innerHTML = `<li class="ph"><span class="t">Ainda não há músicas<span class="o">Junta-as em config.js, na lista setlist</span></span><span class="d">--:--</span></li>`;
    $("total").textContent = "";
  }

  // ---- Band members ----
  const icons = ["♪", "♫", "♬", "♩"];
  const people = Array.isArray(C.members) ? C.members.filter(p => p && filled(p.name)) : [];
  $("members").innerHTML = people.length
    ? people.map((p, i) =>
        `<div><span class="ic" aria-hidden="true">${icons[i % icons.length]}</span><b>${esc(p.name)}</b><span>${esc(p.instrument || "")}</span></div>`
      ).join("")
    : `<p class="empty">Ainda não há músicos. Junta-os em config.js, na lista members.</p>`;

  // ---- Countdown ----
  const two = n => String(n).padStart(2, "0");
  const tick = () => {
    if (!okDate) return false;
    let left = Math.max(0, when - new Date());
    if (left === 0) {
      $("count").innerHTML = '<div><b>É hoje!</b><small>até já</small></div>';
      return false;
    }
    const d = Math.floor(left / 864e5); left -= d * 864e5;
    const h = Math.floor(left / 36e5); left -= h * 36e5;
    const m = Math.floor(left / 6e4); left -= m * 6e4;
    $("d").textContent = d;
    $("h").textContent = two(h);
    $("m").textContent = two(m);
    $("s").textContent = two(Math.floor(left / 1e3));
    return true;
  };
  if (tick()) { const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000); }

  // ---- Falling snow ----
  const snow = $("snow");
  if (snow && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let flakes = "";
    for (let i = 0; i < 40; i++) {
      const size = 2 + Math.random() * 5;
      flakes += `<i style="left:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
                `animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 18}s"></i>`;
    }
    snow.innerHTML = flakes;
  }
}
