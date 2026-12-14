# shihabp — personal website

Pages: Home, About, Journey, Skills, Gallery, Contact. Plain HTML, CSS and JavaScript, so it needs no build step.

## 1. Add your information
Open `js/data.js`. It is the "database" for every page. Change the text, links, skills, timeline and gallery list there.

## 2. Add your photos
Put your pictures in the `images/` folder:

- `images/profile.jpg` — your main photo (Home and About pages)
- `images/photo1.jpg` ... `photo6.jpg` — gallery photos
- `images/background.jpg` — optional custom background

Then list gallery photos in `js/data.js` under `gallery`, and to use a custom background set `background.image` to `"images/background.jpg"`.
Tip: resize photos to about 1600 px wide so the site loads fast.

Background themes: `aurora`, `sunset`, `ocean`, `forest`, `neon` (set `background.theme`).

## 3. Preview on your computer
Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000

## 4. Publish on GitHub Pages
1. Create a new repository on GitHub. For a free address of the form `https://USERNAME.github.io`, name it `USERNAME.github.io`.
2. Upload every file and folder from this project (drag them into the repo page, or use git).
3. Open the repo, then **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
5. Wait a minute or two. Your site is live at the address shown on that page.

To use your own domain, add it in the same Pages settings and point your DNS to GitHub.

## Privacy note
Everything in a GitHub Pages site is public. Do not put private details (home address, ID numbers, personal phone) in `data.js` or `images/` unless you want everyone to see them.
