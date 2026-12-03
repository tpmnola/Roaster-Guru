# Roaster Guru — ready for GitHub Pages

This is the browser version of the uploaded Roaster Guru Expo prototype.
No Node.js, npm, Git, Expo, paid developer membership, or laptop software installation is needed.
The website has no external script, font, API, or analytics dependency.

## What is included

- The original 4 articles and their source links, unchanged.
- Search, All / Metals / Mining / Fertilizers filters, News and Saved views.
- Bookmarks stored in this browser using localStorage.
- A web app manifest, iPhone icon, and offline app-shell caching.
- Relative file paths that work on both a username site and a repository site.

The original articles are a curated starter list prepared 2026-12-02, NOT an automatic news feed.
Their claims and source availability have not been independently reverified during conversion.
Opening a source website requires internet. Offline use becomes available only after the
published app has loaded successfully and shows “App saved for offline use.”
Browser/device storage policies can remove cached data.
Native Expo bookmarks do not transfer. Safari and the Home Screen app may use separate storage.

## Upload using only your browser

1. Download and extract `roaster-guru-github-ready.zip` using Windows File Explorer.
2. Sign in at https://github.com using an account you control.
3. Create a new PUBLIC repository named `roaster-guru`. Enable “Add README” to create the main branch.
   The free GitHub Pages route requires a public repository. Do not upload secrets or confidential work data.
   Only use external hosting if your employer permits it.
4. Open the repository, choose “Add file” > “Upload files”.
5. Upload ALL extracted files together, including the PNG icons. They must go directly into the
   repository root. Do not upload just the ZIP or an enclosing folder.
   The top level must contain `index.html`, `app.js`, `articles.js`, `styles.css`, `sw.js`,
   `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `README.md`, and `LICENSE`.
   Include `.nojekyll` too if shown. It is an empty marker; if Windows hides it, it is not essential
   for this plain-file website because no runtime files begin with an underscore.
6. Save/commit the upload to the main branch. If you choose a new branch, merge its pull request into main.
7. Open Settings > Pages.
8. Under Build and deployment, choose Source: “Deploy from a branch”.
9. Choose branch `main`, folder `/ (root)`, then Save.
10. Wait for the deployment. Open the website link shown in Settings > Pages:
    `https://YOURUSERNAME.github.io/roaster-guru/`
    Replace YOURUSERNAME with your GitHub username; this is a pattern, not a live deployment.

GitHub says publication can take up to 10 minutes.
If you see the README instead of the app, check that `index.html` is directly at the repository root.
If you see a 404, check the exact repository name, the Pages settings and the Actions deployment result.
Admin permissions on your OWN GitHub repository are different from administrator rights on your laptop.
Nothing is automatically uploaded by this ZIP.

## Add to iPhone

Open the published HTTPS address in Safari. Tap Share > Add to Home Screen.
Enable “Open as Web App” if shown, then Add. Launch Roaster Guru using its new icon.
This is a web app, not an App Store native app. No signing certificates are used.
The laptop can be turned off after publication.

## Test after publication

- All shows 4 articles; Metals 2; Mining 1; Fertilizers 1.
- Search for “Dangote”: 1 article.
- Save an article, reload the page, open Saved: the saved article remains.
- Clear search and choose All to reset combined filters.
- After offline setup succeeds, turn off the phone's internet and reopen the same app.
  The starter articles should remain available; source links still require internet.

## Update the articles later

Edit `articles.js` with GitHub's browser editor. Keep the existing JavaScript format and fields.
The values are displayed as text, not HTML. Use HTTPS source URLs.
Edit VERSION in `sw.js` for a new release, and commit all changed files together.
Existing tabs may need to be closed and reopened to activate a new service worker.
Do not delete the whole repository to update it; keep the same address to retain bookmarks.
An automated news feed would require a separate implementation and is not included.

## References

- GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Browser uploads: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- iPhone web apps: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios

The original Expo archive's license is retained in LICENSE.
