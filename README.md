# ctrl-obsc-portfolio
Personal graphic design portfolio of Carlo Bascuña.

## GitHub Pages

Use a GitHub repository named `ctrl-obsc-portfolio` to match the Vite base path. In **Settings → Pages**, set **Source** to **GitHub Actions**. Push to `main` or run **Deploy portfolio to GitHub Pages** from the Actions tab. The workflow checks lint, builds the site with Node.js 24, and publishes `dist/` to `https://<owner>.github.io/ctrl-obsc-portfolio/`.

## Inquiry email delivery

The portfolio stays on GitHub Pages. Google Apps Script sends the React Email brief to `ctrl.obsc@gmail.com` using the Google account that deploys the web app.

1. Sign in to [Google Apps Script](https://script.google.com/) with Carlo’s Gmail account and create a new project. Replace its `Code.gs` with [the generated script](apps-script/Code.gs) and save. To regenerate the script after changing the template or inquiry questions, run `npm run prepare:inquiry-email`.
2. Select **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Authorize MailApp when prompted. Copy the deployed URL ending in `/exec`.
3. The portfolio uses Carlo’s deployed Apps Script URL by default. To use a different deployment, set `VITE_INQUIRY_ENDPOINT` in the Vite build environment and rebuild.
4. Submit a sample brief from the portfolio in a signed-out browser. The sending result opens in a new tab. Confirm receipt in Carlo’s Gmail inbox.

Opening the `/exec` URL directly shows instructions. Run the delivery test from **Submit Creative Brief** on the portfolio. To update the Google script and keep the existing URL, replace `Code.gs`, save, then use **Deploy → Manage deployments → Edit → New version → Deploy**.

The email includes answers, contact information, and reference links. Use a Google Drive sharing link for image files. Visitors can submit without signing in, and the script only sends to Carlo’s fixed address. Google’s sending quota applies.
