# Portfolio: setup notes

## 1. Put it on GitHub Pages
1. On GitHub create a **public** repo named exactly `shivamparth123.github.io`.
2. Upload everything in this folder (keep `index.html` at the top, next to the `src` folder and the resume PDF).
3. Settings -> Pages -> Source: branch `main`, folder `/ (root)`.
4. Wait 1-2 minutes. Your site: https://shivamparth123.github.io

## 2. Make the contact form send real email (EmailJS, free)
1. Create an account at emailjs.com.
2. Add an Email Service (connect your Gmail) and copy the **Service ID**.
3. Create an Email Template. In the template use these variables:
   `{{from_name}}`, `{{reply_to}}`, `{{message}}`. Set "To email" to your address. Copy the **Template ID**.
4. Account -> General -> copy your **Public Key**.
5. Open `src/js/main.js` and replace `YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, `YOUR_PUBLIC_KEY` near the top.
Until you do this, the form simply opens the visitor's email app. If EmailJS ever fails, it falls back to the email app too.

## 3. Things to replace later
- `Shivam_Kumar_Resume.pdf`: swap in your latest resume (same file name).
- Project cards: edit them in `index.html` (search for `project-card`).
- The OTFS card: once the notebook is fixed, update its numbers.
