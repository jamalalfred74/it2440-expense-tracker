import { toCents } from "./money.js";
import { renderRows, renderSummary } from "./render.js";
import expenses from "./state.js";

document.querySelector("#addBtn").addEventListener("click", () => {
  const message = document.querySelector("#message");
  try {
    const description = document.querySelector("#desc").value.trim();
    if (description === "") {
      throw new Error("Please enter a description.");
    }
    const cents = toCents(document.querySelector("#amount").value);
    const category = document.querySelector("#category").value;
    expenses.push({ description, cents, category });
    renderRows(expenses);
    renderSummary(expenses);
    document.querySelector("#desc").value = "";
    document.querySelector("#amount").value = "";
    message.textContent = "";
    message.classList.remove("err");
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("err");
  }
});
