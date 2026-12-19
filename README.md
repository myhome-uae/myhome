# My Home v0.7.0 RC — deployment source
NOT production approved. Scanner assets must be downloaded by the build. No private project seed is shipped; configure Settings > Project setup and Buildings locally or import an existing full .myhome backup. One project per database. Existing databases on the same origin remain intact. New origin requires backup transfer. Never upload backups, personal data, or original photos to GitHub.

## GitHub Pages (public repository, free tier)
1. Create a new public repository named my-home. Upload ONLY the contents of this source folder, including hidden .github/workflows/pages.yml and .gitignore. Prefer Git from Windows so hidden files are included. Do not upload the ZIP itself.
2. Settings > Pages > Build and deployment > Source: GitHub Actions.
3. Actions > Build and deploy My Home > Run workflow > main. The workflow installs dependencies, prepares local scanner assets, runs tests, validates required assets, and deploys only the allowlisted dist directory. If any step fails, do not bypass it. No GitHub account is needed by app users.
4. Open the URL shown by the successful deployment, normally https://USERNAME.github.io/my-home/. Keep the exact origin and path for updates. Wait for offline cache status, close/reopen and verify airplane mode.

## Local build on Windows (Node 22)
`npm install --ignore-scripts`, `npm run prepare-scanner`, `npm test`, `node build-pages.mjs`. Serve dist via `python -m http.server 8000 --directory dist` and open http://localhost:8000. Localhost and GitHub Pages databases are separate. The source archive is not a complete offline scanner build. Build was blocked here by npm DNS failure; workflow is unexecuted. Do not publish source directly as a substitute for the build.

## Devices
On iPad/iPhone use Safari > Share > Add to Home Screen (Open as Web App if shown). Open installed app, Settings > Device role: master on iPad only, capture elsewhere. Windows Edge: open URL > Apps > Install this site as an app (or install icon). Set capture. On iPad configure project and buildings, then export distribution to the other devices. If migrating existing data, first export a full backup from old app and restore on iPad instead of creating duplicate records. Use Files/AirDrop/USB to move .myhome files. Keep dated full backups on two devices. No automatic external background backup. Unencrypted files are readable; SHA-256 is integrity only. iPad role is operational, not authentication. Do not clear browser/site data.

## Acceptance
See DEVICE-CHECKLIST.md. Test OCR on real cards in all four languages, QR, original image restoration, transfer, duplicate detection, XLSX and print PDF, offline cold launch and upgrade. Test with dummy data first. Cross-device duplicate contacts with distinct IDs remain possible. Financial rates are estimates; shipping allocation by value. PDF uses browser printing. Browser/device tests and deployment are pending. No claim of production readiness.
