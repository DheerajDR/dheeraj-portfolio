# Dheeraj D R Portfolio

Modern single-page portfolio for a Java Backend Developer, built with React, Vite, Tailwind CSS, Framer Motion, lucide-react, react-icons, and EmailJS.

## Run Locally

```bash
npm install
npm run dev
```

To run the app on the same local URL every time:

```bash
npm run dev -- --port 5173
```

Then open:

```text
http://127.0.0.1:5173/
```

## Run From VS Code

Press `Ctrl+Shift+P`, choose `Tasks: Run Task`, then select `Run dheeraj-portfolio app`.

## Build

```bash
npm run build
```

## EmailJS Setup

The contact form is wired for EmailJS. Add these environment variables before deploying:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Without these values, the form shows a helpful configuration message instead of failing silently.
