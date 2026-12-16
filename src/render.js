import { formatCurrency } from "./money.js";
import { total, totalsByCategory, largest } from "./analysis.js";

export function renderRows(list) {
  document.querySelector("#rows").innerHTML = "";
  for (const e of list) {
    const tr = document.createElement("tr");
    const d = document.createElement("td"); d.textContent = e.description;
    const c = document.createElement("td"); c.textContent = e.category;
    const a = document.createElement("td"); a.textContent = formatCurrency(e.cents);
    tr.append(d, c, a);
    document.querySelector("#rows").append(tr);
  }
}

export function renderSummary(list) {
  const byCat = totalsByCategory(list);
  const biggest = largest(list);
  let text = "Total: " + formatCurrency(total(list)) + "\n";
  for (const cat in byCat) {
    text += cat + ": " + formatCurrency(byCat[cat]) + "\n";
  }
  if (biggest) text += "Largest: " + biggest.description + " (" + formatCurrency(biggest.cents) + ")";
  const el = document.querySelector("#summary");
  el.textContent = text;
  el.style.whiteSpace = "pre-line";
}
