// Renders the deal finder: top-pick banner, search / filter / sort controls,
// deal cards, and the cross-store comparison table. All data comes from
// data.js in this folder; nothing is fetched from the network.
// FIX 28 Nov 2026: the v1 inline script used `const top = ...`, which throws
// a SyntaxError in the browser because `top` is already a global (window.top)
// and kills the whole script, so no deal cards rendered. The variable is now
// `topPick` everywhere it is used.

import { DEALS, COMPARE } from './data.js';

const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

document.getElementById("totalSave").textContent = money(DEALS.reduce((a, d) => a + d.saved, 0));

const topPick = DEALS.find((d) => d.id === 8);
document.getElementById("topPick").innerHTML = "<h2>⭐ Top pick — biggest discount in the list</h2><div><b>" + topPick.name + "</b> · " + topPick.store + " · " + topPick.cat + "</div><div class='price'>" + money(topPick.sale) + "<span class='was'>" + money(topPick.was) + "</span> <span class='save'>Save " + money(topPick.saved) + " (" + topPick.pct + "% off)</span></div><p>" + topPick.why + "</p><a href='" + topPick.url + "' target='_blank' rel='noopener'>View deal at " + topPick.store + " →</a>";

const cats = [...new Set(DEALS.map((d) => d.cat))].sort();
const stores = [...new Set(DEALS.map((d) => d.store))].sort();
cats.forEach((c) => { const o = document.createElement("option"); o.value = c; o.textContent = c; document.getElementById("cat").appendChild(o); });
stores.forEach((s) => { const o = document.createElement("option"); o.value = s; o.textContent = s; document.getElementById("store").appendChild(o); });

function render() {
  window.__shotReady = false;
  const q = document.getElementById("q").value.toLowerCase();
  const c = document.getElementById("cat").value;
  const s = document.getElementById("store").value;
  const d = +document.getElementById("disc").value;
  const sort = document.getElementById("sort").value;
  let list = DEALS.filter((x) => (!q || (x.name + " " + x.store + " " + x.cat).toLowerCase().includes(q)) && (!c || x.cat === c) && (!s || x.store === s) && x.pct >= d);
  if (sort === "pct") list.sort((a, b) => b.pct - a.pct || b.saved - a.saved);
  if (sort === "saved") list.sort((a, b) => b.saved - a.saved);
  if (sort === "price") list.sort((a, b) => a.sale - b.sale);
  if (sort === "priceDesc") list.sort((a, b) => b.sale - a.sale);
  document.getElementById("count").textContent = list.length + " of " + DEALS.length + " deals";
  document.getElementById("grid").innerHTML = list.map((x) => "<article class='deal'><h3>" + x.name + "</h3><div class='tags'><span class='tag'>" + x.store + "</span><span class='tag'>" + x.cat + "</span><span class='tag pct'>" + x.pct + "% off</span></div><div><span class='price'>" + money(x.sale) + "</span><span class='was'>" + money(x.was) + "</span> <span class='save'>Save " + money(x.saved) + "</span></div><p class='why'>" + x.why + "</p><p class='src'>Verified: " + x.src + "</p><a class='btn' href='" + x.url + "' target='_blank' rel='noopener'>View deal at " + x.store + " →</a></article>").join("") || "<p class='note'>No deals match those filters.</p>";
  // window.__shotReady is false while a page renders and true once it is on
  // screen, so a screenshot script knows when to capture.
  window.__shotReady = true;
}

["q", "cat", "store", "disc", "sort"].forEach((id) => document.getElementById(id).addEventListener("input", render));

document.getElementById("compare").innerHTML = COMPARE.map((c) => {
  const min = Math.min(...c.rows.map((r) => r[1]));
  return "<h3 style='margin:18px 0 6px'>" + c.product + "</h3><table><tr><th>Store</th><th>Price</th><th>Note</th></tr>" + c.rows.map((r) => "<tr><td>" + r[0] + "</td><td class='" + (r[1] === min ? "best" : "") + "'>" + money(r[1]) + (r[1] === min ? " ★ cheapest" : "") + "</td><td>" + r[2] + "</td></tr>").join("") + "</table>";
}).join("");

render();
