# UH Sugar Land Student Center Web App
A demo of what the website for a potential student center for the UH Sugar Land campus may look like.

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
│   └── script.js
├── backend/
│   └── app.js
├── package.json
└── README.md
```

## Below is an example of instruction on how to test/run the app (first-time setup). 
## You need to update it to reflect how to test/use your app.

In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser and test the interactive web app.

## Features

1. The home pages features some highlights of the student center.
2. The FAQ page answers the most important questions a visitor coming into the student center may want to know
3. The Booking page features a simple form for booking a study room
4. The Reference page provides the prompts, results and explanations.

