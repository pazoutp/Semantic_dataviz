BACHELOR THESIS – WEB VISUALIZATION PROJECT
README FILE
-----------

1. Project Title

---

Concept and Implementation of an Interactive
Visualization of Time-based Semantic Data for a
Web-based Teaching Unit

2. Author Information

---

Name: Patrik Pažout
University: TU Dresden
Faculty / Department: Computer Science
Supervisor: Dr. Annett Mitschick
Year: 2026

3. Project Description

---

This project is a web-based application developed as part of a bachelor thesis.
The main goal of the project is to visualize a semantic JSONLD dataset using interactive
graphics created with D3.js.

The application enables users to explore datasets through dynamic charts,
SVG-based visual elements, and responsive web design techniques.

4. Technologies Used

---

* HTML5 – structure of the web application
* CSS3 – styling and layout
* JavaScript – application logic
* D3.js – data visualization library
* SVG – rendering of vector graphics

5. Project Structure

---

/project-root
│
├── index.html          Main HTML file
├── /css
│   └── style.css     Application styles
│
├── /js
│   ├── script.js        Main script file with eventListeners
│   |── draw.js  D3 visualization logic
│	└── functions.js Helper Functions for the draw.js visualization logic
├── /data
│   └── data.jsonld  Input data files
│
│
└── README.txt         Project documentation

6. Requirements

---

To run the project, you need:

* Modern web browser (Chrome, Firefox, Edge, Safari)
* Local web server

Example:

* VS Code Live Server extension


7. How to Run the Project

---
Local server:

1. Open terminal in the project folder.

2. Run a local server, e.g.:

Press Go Live in VS-Code using the live server extension

3. Open browser and go to:
   http://localhost:5500 or http://127.0.0.1:5500/

4. Features

---

* Interactive charts created with D3.js
* Zoom-in/ Zoom-out (clicking the blue circle/ pressing undo button)
* Pop-Window with additional information (double click on one of the data point)
* Drag and drop (holding and dropping one of the data point)
* Responsive SVG graphics
* Dynamic data loading (JSONLD)

9. Data

---

Custom dataset for the history of video compression

Author: [Patrik Pažout]
Gitlab repository: https://gitlab.hrz.tu-chemnitz.de/papa302e-at-tu-dresden.de/ba_pazout

---

End of README
