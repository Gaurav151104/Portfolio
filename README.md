# Gaurav Nalavade | Frontend & ML Developer

A personal portfolio focused on frontend development, machine learning and chatbots. It features Natyam AI, speech research and the [PDF RAG Assistant](https://github.com/Gaurav151104/PDF-RAG-Assistant), along with Gaurav’s CSESA leadership and papers presented at ADCIS and ICT4SD in 2026.

This site runs on HTML, CSS, JavaScript and Canvas. All artwork and scripts are local.

## Run locally

Open index.html for a quick look. For the full portrait animation, run the following command in this folder and open [localhost:8000](http://localhost:8000).

```sh
python -m http.server 8000
```

On Windows, `py -m http.server 8000` also works. A local server lets the canvas sample the portrait pixels. A browser that restricts file access displays a simpler effect when the HTML file is opened directly.

## Update the content

- **profile.js** holds the bio, education, leadership, conference presentations, skills, services, projects and contact information. Set a project's `url` to a public source or demo link to include it in the project dialog.
- **index.html** includes the page structure, search description and fallback title.
- **style.css** controls typography, layout and animation.
- **assets/portrait.webp** is a stylized AI edit based on Gaurav's photographs. For another portrait, use a square image on a black background.
- **assets/projects.webp** supplies the dance and speech illustrations. **assets/pdf-rag.png** is the project screenshot from the PDF RAG Assistant repository. To use another screenshot, add it to assets and set the project's `image` and `alt` in profile.js.
- **portrait.js** controls the particle animation. **arcade.js** contains the game. **main.js** handles the page interactions.

## Play

Move the paddle with a mouse, a finger or the arrow keys. Press Space to start or pause. You have three lives. Clear all the letters to win.

## Publish

The files can be served directly from the root of a static site. For GitHub Pages, use the main branch and its root folder as the source. The project uses relative paths so it also works at a repository subpath.
