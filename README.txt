GALAXY POS - PWA package
========================
Files: index.html, manifest.webmanifest, sw.js, icon-*.png  (keep them together in ONE folder)

1. HOST (HTTPS is required for install + camera)
   Easiest: https://app.netlify.com/drop  -> drag this whole folder onto the page.
   You get a link like https://your-name.netlify.app  (free).
   Other options: GitHub Pages, Cloudflare Pages, any web hosting with HTTPS.

2. INSTALL
   Android (Chrome): open the link -> menu "Install app", or use the "Install app" button in POS Menu.
   iPhone/iPad (Safari): open the link -> Share -> "Add to Home Screen".
   It then opens full screen with its own icon and works offline.

3. CAMERA SCANNER
   POS: tap the camera button next to the search box. Known items are added; scanning continues.
   Add item / Quick add: tap the camera button beside the Barcode box.
   First use: allow camera permission. The scanner library loads from the internet once and is then cached.

4. UPDATE THE APP
   Replace index.html on your hosting with the new file. Open the app twice (online) to receive the update.

NOTE: Data is stored inside each phone/browser (not shared between devices).
      Use Admin -> Backup export / import to move data between devices.
