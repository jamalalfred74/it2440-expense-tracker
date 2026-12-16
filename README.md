# Expense Tracker

This page adds expenses and shows the total, totals by category, and the largest expense. Amounts are stored as whole cents. The list resets when the page reloads.

## Run it

1. Download this branch with Code > Download ZIP, then extract it.
2. Open a terminal in the folder containing index.html.
3. Run `py -m http.server 8000` on Windows, or `python3 -m http.server 8000` on macOS or Linux. Python must be installed for this option.
4. Open http://localhost:8000 in your browser. Keep the terminal open while using the page.

VS Code Live Server is another option. The page must be served over HTTP because it uses JavaScript modules. Double-clicking index.html will not load the modules correctly.

There are no external packages to install. With Node.js 18 or newer, run `npm test` or `node --test` for the calculation and validation tests.

## Project structure

- `index.html`: the instructor's page layout, styles, and module script tag.
- `src/money.js`: converts dollar amounts to cents and formats currency.
- `src/analysis.js`: calculates the total, category totals, and largest expense.
- `src/render.js`: fills the table and summary.
- `src/state.js`: holds the shared expense array; it uses a default export because it provides one shared list.
- `src/main.js`: connects the Add button, checks input, and handles errors.
- `test/expense.test.js`: tests money conversion, rejected amounts, calculations, and module boundaries.

## Checks

Add Lunch for 12.50 in Food and Train for 3.00 in Transport. The table should contain two rows, the total should be $15.50, and the largest expense should be Lunch at $12.50. Both input fields clear after each successful add. Try an empty description, an empty amount, zero, and a negative amount; each should show a red message without adding a row. A valid add afterward should clear the message.

## Starter and history

The first commit preserves the exact Expense Tracker starter supplied in the updated Module 13 assignment. The later commits extract the modules, add validation on feature/validation, and merge that work back into the project. The starter layout and valid-input behavior are preserved.

The corrected version is on the `instructor-starter` branch:
https://github.com/jamalalfred74/it2440-expense-tracker/tree/instructor-starter

The earlier substitute version is preserved separately on `coursework`. This version uses the newly available instructor starter.
