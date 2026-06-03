# 🎓 Student Management System (CRUD System)

A lightweight, full-stack student management application built using modern web development practices. This project demonstrates dynamic front-end data rendering, client-side form validation, and back-end persistent data storage using Node.js without relying on complex database setup overhead.

---

## 🚀 Features 

* **Data Persistence:** Data survives server restarts and system shutdowns by leveraging Node.js local file-system (`fs`) module with a dedicated JSON storage handler.
* **Full CRUD Operations :** Fast front-end dynamic mapping coupled with safe `POST` and `GET` server endpoints.
* **Smart Client-Side Validation :** * Real-time age criteria constraint (Only accepts students between 1 and 25 years old).
  * Dynamic regular expression (Regex) email structure pattern verification.
  * Instant visual indicators (`.warn` css states) for invalid inputs.
* **Image Upload Handler:** Modern processing of image files into `Base64` strings for reliable string storage.
* **Automatic ID Generation:** Quick client-side unique identifier generator for non-collision records.
* **Full CORS Configuration:** Node-level middleware setting enabled to prevent cross-origin response blocking.

---

## 🛠️ Tech Stack | 

### Front-End:
* Semantic HTML5 & Modern CSS3 styling.
* Vanilla JavaScript (ES6+ Module architecture with async/await operations).

### Back-End:
* **Node.js:** Core runtime environment.
* **Express.js:** Handling RESTful API route matching.
* **CORS:** Cross-Origin Resource Sharing enablement.

---

## 📁 Project Structure 
```text
├── frontend/
│   ├── index.html
│   ├── script.js        # Form controls, Input Validations, Async Fetching
│   └── styles.css
└── backend/
    ├── server.js        # Express application engine & File System CRUD operations
    ├── students.json    # The local JSON persistent storage block
    └── package.json     # Configuration file configured with "type": "module"