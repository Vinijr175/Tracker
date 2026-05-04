# Finance Tracker

A full-stack personal finance dashboard built to track income and expenses. This project features a custom-built data visualization engine and local JSON persistence.

##  Features
- **Real-time Dashboard:** Monitor total balance, income, and expenses at a glance.
- **Custom Charts:** Manual pie chart rendering using the HTML5 Canvas API (no external libraries).
- **Data Persistence:** Transactions are saved to a local `data.json` file via a Node.js/Express backend.
- **Automated History:** Transaction log with automated date stamps in `DD MMM YYYY` format.

##  Project Structure
- `server.js`: Node.js backend handling API requests and file system operations.
- `data.json`: Local database for storing transaction history.
- `public/index.html`: Main user interface and dashboard layout.
- `public/style.css`: Custom application styling and UI design.
- `public/script.js`: Frontend logic, calculations, and server communication.
- `public/chart.js`: Custom drawing logic for the pie chart.

##  Installation & Setup

1. Clone the project and open the folder in VS Code.

2. Install dependencies** by opening the terminal and running:
   bash
   npm install express

3. Start the application by running:
Bash
node server.js


4. View the app in your browser at: http://localhost:3000