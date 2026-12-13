import expenses from "./state.js";
import { toCents } from "./money.js";
import { renderRows, renderSummary } from "./render.js";

document.querySelector("#addBtn").addEventListener("click", () => {
  const message = document.querySelector("#message");
  try {
    const description = document.querySelector("#description").value.trim();
    if (description === "") throw new Error("Please enter a description.");
    const cents = toCents(document.querySelector("#amount").value);
    const category = document.querySelector("#category").value;
    expenses.push({ description, cents, category });
    renderRows(expenses);
    renderSummary(expenses);
    message.classList.remove("err");
    message.textContent = "Expense added.";
  } catch (error) {
    message.classList.add("err");
    message.textContent = error.message;
  }
});
renderRows(expenses);
renderSummary(expenses);
