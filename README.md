# Expense Tracker

This page adds expenses and shows the total, totals by category, and the largest expense. Amounts are stored as whole cents.

## Starter note

The assignment asks for an Expense Tracker, but the available Coding Lesson contains a Recipe Scaler. The first commit here contains a separately written, working Expense Tracker, not the missing instructor starter. I cannot confirm that this substitution will be accepted. The original single-file version is preserved in the first commit.

## Run it

Open a terminal in this folder and run `python -m http.server 8000` (or `py -m http.server 8000`). Visit http://localhost:8000 in a browser. A local HTTP server is required for the JavaScript modules; do not double-click index.html. VS Code Live Server also works.

There are no external packages to install. With Node.js 18 or newer installed, run `npm test` or `node --test` for the calculation tests.

## Files

- `index.html`: page layout, styles, and module script tag.
- `src/money.js`: converts dollars to cents and formats currency.
- `src/analysis.js`: calculates the total, category totals, and largest expense.
- `src/render.js`: displays the rows and summary using textContent.
- `src/state.js`: holds the shared expense array. It uses a default export because it provides one shared list.
- `src/main.js`: connects the button, validates the description, and handles errors.
- `test/expense.test.js`: tests money conversion, validation, totals, and module boundaries.

## Validation and Git history

The `feature/validation` branch adds positive-amount validation in toCents and an error message for a blank description. The click handler catches errors and adds the err class to #message. That branch was merged into main with a merge commit. Run `git log --oneline --graph --all` to see the work.

## Quick check

Add Lunch for 12.50 in Food, then Train for 3.00 in Travel. The total should be $15.50 and the largest should be Lunch at $12.50. Try a blank description, zero, a negative amount, and letters; each should show a red message without adding an expense. Adding a valid expense afterward should clear the error styling. The list resets on reload.

## Repository

https://github.com/jamalalfred74/it2440-expense-tracker

The completed code opens on the default `coursework` branch on GitHub. It contains the original local main branch and its validation merge. The separate GitHub main branch keeps the browser-upload backup.
