import expenses from "./state.js";
import { toCents } from "./money.js";
import { renderRows, renderSummary } from "./render.js";

    document.querySelector("#addBtn").addEventListener("click", () => {
      const description = document.querySelector("#description").value.trim();
      const cents = toCents(document.querySelector("#amount").value);
      const category = document.querySelector("#category").value;
      expenses.push({ description, cents, category });
      renderRows(expenses);
      renderSummary(expenses);
      document.querySelector("#message").textContent = "Expense added.";
    });
    renderRows(expenses);
    renderSummary(expenses);
  