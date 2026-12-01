# Sylvester Community Hub

## Run locally
Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Upload the contents of this folder to the root of your GitHub repository.
2. Make sure the folder structure stays exactly like this:

   - `index.html`
   - `css/style.css`
   - `js/app.js`
   - `README.md`

3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select your main branch and **/(root)**, then save.
5. Wait for GitHub Pages to finish deploying and open the published URL.

## Important demo limitations
This is a front-end demonstration, not a production community website:
- Events, submissions, saved items and moderation are stored in the visitor's browser only.
- There is no server, shared database, user login or secure administrator role.
- The administrator demo is not protected. Anyone who can open it can approve or reject submissions.
- Seeded events and many organization details are sample or unverified information.

Do not use this demo to collect sensitive information or represent sample listings as verified.
