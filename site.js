const CFG = {"start": "2027-01-01", "startText": "1 января 2027 года", "lessons": [{"n": 1, "word": "그림", "meaning": "Картина"}, {"n": 2, "word": "뭐", "meaning": "Что"}, {"n": 3, "word": "산", "meaning": "Гора"}, {"n": 4, "word": "숲", "meaning": "Лес"}, {"n": 5, "word": "강", "meaning": "Река"}, {"n": 6, "word": "옆", "meaning": "Рядом, возле"}, {"n": 7, "word": "나무", "meaning": "Дерево"}, {"n": 8, "word": "누구", "meaning": "Кто"}, {"n": 9, "word": "고양이", "meaning": "Кот"}, {"n": 10, "word": "개", "meaning": "Собака, пёс"}, {"n": 11, "word": "친구", "meaning": "Друг, друзья"}, {"n": 12, "word": "걷다", "meaning": "Ходить пешком"}, {"n": 13, "word": "많이", "meaning": "Много"}, {"n": 14, "word": "보다", "meaning": "Смотреть"}, {"n": 15, "word": "새", "meaning": "Птица"}, {"n": 16, "word": "작다", "meaning": "Маленький"}, {"n": 17, "word": "물고기", "meaning": "Рыба"}, {"n": 18, "word": "크다", "meaning": "Большой"}, {"n": 19, "word": "역", "meaning": "Станция"}, {"n": 20, "word": "가다", "meaning": "Идти, направляться"}, {"n": 21, "word": "기차", "meaning": "Поезд"}, {"n": 22, "word": "타다", "meaning": "Садиться, ехать"}, {"n": 23, "word": "도시", "meaning": "Город"}, {"n": 24, "word": "자동차", "meaning": "Машина, автомобиль"}, {"n": 25, "word": "오다", "meaning": "Приходить, приезжать"}, {"n": 26, "word": "가게", "meaning": "Магазин"}, {"n": 27, "word": "책", "meaning": "Книга"}, {"n": 28, "word": "사다", "meaning": "Покупать"}, {"n": 29, "word": "살다", "meaning": "Жить, проживать"}, {"n": 30, "word": "집", "meaning": "Дом"}, {"n": 31, "word": "공원", "meaning": "Парк"}, {"n": 32, "word": "오늘", "meaning": "Сегодня"}, {"n": 33, "word": "연못", "meaning": "Пруд"}, {"n": 34, "word": "다리", "meaning": "Мост"}, {"n": 35, "word": "오래되다", "meaning": "Старый, давний"}, {"n": 36, "word": "아름답다", "meaning": "Красивый"}, {"n": 37, "word": "꽃", "meaning": "Цветок, цветы"}, {"n": 38, "word": "지저귀다", "meaning": "Щебетать (о птицах)"}, {"n": 39, "word": "바다", "meaning": "Море"}, {"n": 40, "word": "근처", "meaning": "Поблизости, рядом"}, {"n": 41, "word": "물", "meaning": "Вода"}, {"n": 42, "word": "마시다", "meaning": "Пить"}, {"n": 43, "word": "해변", "meaning": "Морской берег"}, {"n": 44, "word": "배", "meaning": "Лодка, корабль"}, {"n": 45, "word": "돌아가다", "meaning": "Возвращаться"}, {"n": 46, "word": "고기", "meaning": "Мясо"}, {"n": 47, "word": "자르다", "meaning": "Резать"}, {"n": 48, "word": "요리하다", "meaning": "Готовить еду"}, {"n": 49, "word": "먹다", "meaning": "Есть, кушать"}, {"n": 50, "word": "맛있다", "meaning": "Вкусный"}]};
const pad = n => String(n).padStart(4, "0");
const urlDate = () => new URLSearchParams(location.search).get("date");
function isoToday() {
  const q = urlDate(); if (q) return q;
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dayIndex(iso) {
  const a = iso.split("-").map(Number), b = CFG.start.split("-").map(Number);
  return Math.round((Date.UTC(a[0], a[1] - 1, a[2]) - Date.UTC(b[0], b[1] - 1, b[2])) / 86400000) + 1;
}
function started() { return dayIndex(isoToday()) >= 1 && CFG.lessons.length > 0; }
function todayNo() { return Math.min(dayIndex(isoToday()), CFG.lessons[CFG.lessons.length - 1].n); }
function link(href) { const q = urlDate(); return q ? href + "?date=" + q : href; }
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a[data-l]").forEach(a => a.href = link(a.dataset.l));
  const n = +document.body.dataset.n, has = k => CFG.lessons.some(l => l.n === k);
  if (n) {
    if (has(n - 1)) { const p = document.getElementById("prev"); p.href = link("lesson_" + pad(n - 1) + ".html"); p.hidden = false; }
    if (has(n + 1) && n + 1 <= todayNo()) { const x = document.getElementById("next"); x.href = link("lesson_" + pad(n + 1) + ".html"); x.hidden = false; }
  }
  const grid = document.getElementById("grid");
  if (grid) {
    if (!started()) { document.getElementById("msg").textContent = "Карточки появятся " + CFG.startText + "."; return; }
    CFG.lessons.filter(l => l.n <= todayNo()).reverse().forEach(l => {
      const a = document.createElement("a"); a.className = "tile"; a.href = link("lesson_" + pad(l.n) + ".html");
      a.innerHTML = "<i>№" + l.n + "</i><b lang='ko'></b><span></span>";
      const b = a.querySelector("b"); b.textContent = l.word;
      b.style.fontSize = Math.max(18, Math.min(40, Math.floor(116 / [...l.word].length))) + "px";
       a.querySelector("span").textContent = l.meaning; grid.appendChild(a);
    });
  }
  if (document.body.dataset.home && started()) location.replace(link("lesson_" + pad(todayNo()) + ".html"));
});

function previewOn() { try { return sessionStorage.getItem("preview") === "1"; } catch (e) { return false; } }
function isoToday() {
  const q = urlDate(); if (q) return q;
  if (previewOn() && CFG.lessons.length) {
    const s = CFG.start.split("-").map(Number), last = CFG.lessons[CFG.lessons.length - 1].n;
    return new Date(Date.UTC(s[0], s[1] - 1, s[2] + last - 1)).toISOString().slice(0, 10);
  }
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
document.addEventListener("DOMContentLoaded", () => {
  const img = document.body.dataset.home && document.querySelector("img");
  if (!img) return;
  let taps = 0, last = 0;
  img.addEventListener("click", () => {
    const now = Date.now();
    taps = now - last < 1000 ? taps + 1 : 1; last = now;
    if (taps === 5) { try { sessionStorage.setItem("preview", "1"); } catch (e) {} location.reload(); }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  if (!+document.body.dataset.n) return;
  let x = null, y = 0;
  addEventListener("touchstart", e => {
    x = e.touches.length === 1 && !document.querySelector("details[open]") ? e.touches[0].clientX : null;
    y = e.touches[0].clientY;
  }, {passive: true});
  addEventListener("touchmove", e => { if (e.touches.length > 1) x = null; }, {passive: true});
  addEventListener("touchend", e => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    x = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    const a = document.getElementById(dx > 0 ? "prev" : "next");
    if (a && !a.hidden) location.href = a.href;
  });
});
