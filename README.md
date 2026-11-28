# labmate. — Laboratory Equipment Borrowing System

A small, single-custodian web application built with HTML, CSS and JavaScript. No installation or external libraries required for the app.

## Screenshots

### Equipment inventory
View the five equipment types and their available stock.

![Labmate equipment inventory](screenshots/inventory.png)

### Borrow equipment
Record the student name, student ID, equipment, and quantity.

![Labmate borrowing form](screenshots/borrow.png)

### Borrowing transactions
Monitor active loans, view their status, and process full returns.

![Labmate transaction records](screenshots/records.png)

## Run
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox. For more predictable browser storage, open a terminal in the project folder and run `python3 -m http.server 8000`, then open http://localhost:8000.
3. Equipment shows the five starting records. Borrow Equipment records student name, ID, equipment and quantity. Transactions shows the history and enables full returns of active loans.

Browser localStorage stores all inventory and transaction data under `lab-borrowing-v1`. Use the same browser and address to access previous records. To reset the demo, clear the site's local storage (this deletes records). No login, cloud sync, or partial returns are included. Use fictional student details for the demo.

## Code
- `index.html`: three views and forms.
- `style.css`: pastel equipment cards, editorial typography, a computer illustration, and responsive layout.
- `app.js`: initial stock, borrowing/return rules, persistence and DOM rendering.
- `tests/test.js`: Node.js assertions for the five required cases and invalid quantities. Run `node tests/test.js`.
- `tests/results.txt`: actual test output. Browser DOM checks used an in-memory localStorage test double because direct navigation was blocked in the test environment.
- `diagrams/`: editable three-page diagrams.net file and corresponding image exports.

## Prototype
Figma: https://www.figma.com/design/dBl1dCx8tecOOsghQKwRmE
The prototype demonstrates screen navigation and an example record. The web application performs actual borrowing and returns.
