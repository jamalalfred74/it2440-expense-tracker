import { formatCurrency } from "./money.js";
import { total, totalsByCategory, largest } from "./analysis.js";

export function renderRows(items) {
      const list = document.querySelector("#expenseList");
      list.replaceChildren();
      items.forEach(item => {
        const row = document.createElement("li");
        row.textContent = `${item.description} — ${item.category}: ${formatCurrency(item.cents)}`;
        list.appendChild(row);
      });
    }
export function renderSummary(items) {
      const best = largest(items);
      const categories = Object.entries(totalsByCategory(items)).map(([name, cents]) => `${name}: ${formatCurrency(cents)}`).join(" | ");
      document.querySelector("#summary").textContent = `Total: ${formatCurrency(total(items))}. Largest: ${best ? best.description + " " + formatCurrency(best.cents) : "None"}. ${categories}`;
    }
