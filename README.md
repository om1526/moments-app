<div align="center">

# ◆ MOMENT

### Software, created for the moment.

**Describe a task in plain words. Get a small, working app you can use right away.**<br/>
No code. No account. No cloud library.

<br/>

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Native Web](https://img.shields.io/badge/React_Native_Web-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Web-D85A36?style=for-the-badge)
![Safe by design](https://img.shields.io/badge/AI_writes_no_code-287A58?style=for-the-badge)

<br/>

[**▶ View the app**](#[-view-the-app-online](https://moments-app-nje9.vercel.app)) &nbsp;·&nbsp;
[**✨ Features**](#-what-you-can-do) &nbsp;·&nbsp;
[**🛡️ Why it's safe**](#%EF%B8%8F-why-moment-is-safe-by-design) &nbsp;·&nbsp;
[**🎤 Pitch**](#-the-pitch)

</div>

---

## 💡 The idea

Most everyday problems are too small for a "real" app and too annoying for a notebook:
*split this bill*, *am I about to drop below 75% attendance?*, *which laptop is the better deal?*, *help me write a polite reminder*.

**MOMENT turns that sentence into a tool.** Type what you need, and MOMENT builds a focused mini-app with the right inputs, live results, charts and even an **Ask AI** button, in seconds.

> **"What do you need a hand with?"** &nbsp;→&nbsp; a working app, made for right now.

---

## ⚡ How it works

```mermaid
flowchart LR
    A["💬 Describe a task<br/>+ optional photos or documents"] --> B["🤖 Gemini drafts a<br/>JSON blueprint"]
    B --> C{"🛡️ Strict<br/>validator"}
    C -- passes --> D["🧮 Safe formula<br/>engine"]
    C -- fails --> X["⛔ Rejected<br/>nothing runs"]
    D --> E["🧪 Calculation<br/>self-check"]
    E --> F["📱 Live mini-app<br/>edit · save · share"]
```

1. **You describe** the task (and can attach up to 3 images or documents as reference).
2. **Gemini plans** the app and returns a *blueprint*, which is plain JSON and **never code**.
3. **MOMENT validates** every field, type, limit and formula before anything is shown.
4. **MOMENT self-checks** every calculation with the default values.
5. **You get a live app.** Change any input and every result updates instantly.
6. **Keep improving it** by asking the AI for changes. Your entered data is preserved.

---

## ✨ What you can do

<table>
<tr>
<td width="50%" valign="top">

### 🗣️ Build from a sentence
Describe a task and get a purpose-built app with a visible build plan, so you can see how the AI understood your request.

### 📎 Build from your files
Attach up to **3 images or documents** (PDF, TXT, CSV, Markdown, JSON) as reference material. Files are only sent after you explicitly agree.

### 🔁 Improve with AI
Say *"add a GST field"* or *"split this into two screens"*. Matching fields **keep their data**, so you never start over.

</td>
<td width="50%" valign="top">

### 🤖 Built-in "Ask AI" actions
For open-ended work such as replies, plans and drafts, apps can include an **Ask AI** button. It runs **only when you tap it**, and never sends anything on its own.

### 📊 Live results & charts
Metrics, progress bars, text results and bar charts recalculate as you type.

### 💾 Save, share, import
Save apps locally, copy an app's configuration, and paste it on another device to import it. No account needed.

</td>
</tr>
</table>

### 🧩 The component toolkit

| Inputs | Results & guidance |
|---|---|
| Text · Multiline · Date | Metric (number / currency / percent) |
| Number · Slider · Toggle | Progress bar |
| Select · Checklist | Text result (live, formula-driven) |
| Editable **lists** (rows with text, number, toggle, select) | Bar **chart** |
| | **Ask AI** task · Notes · Sections |

Apps can have **up to 6 screens**, with shared state across screens, and calculations use **36 safe operations** (`add`, `if`, `sumField`, `dateDiff`, `percentOf`, `concat` and more).

---

## 🌐 Deploy and view the app on Vercel

**Live app URL:** Add your Vercel `*.vercel.app` URL here after deployment.

This repository is set up as a Vite web app. React Native Web renders the UI in the browser, browser file pickers handle attachments, and Gemini requests go through the server-side function in `api/gemini.js`.

1. Push the complete project to GitHub. Include `package.json`, `index.html`, `src/`, `api/`, `vite.config.js`, and `vercel.json`.
2. Sign in at **[Vercel](https://vercel.com/)** with GitHub and choose **Add New → Project**.
3. Import this repository. Use the repository root as the **Root Directory**, choose **Vite** if asked, and keep build command `npm run build` and output directory `dist`.
4. In the Vercel project, open **Settings → Environment Variables**. Add `GEMINI_API_KEY` with your Gemini key. Optionally add `GEMINI_MODEL`; otherwise the server uses `gemini-3.5-flash-lite`. Apply the variables to **Production** (and Preview if desired), then redeploy.
5. When deployment succeeds, select **Visit** in Vercel or copy the `*.vercel.app` URL shown in the project dashboard. That is the shareable link; future pushes to the connected branch deploy updates automatically.

Run `npm run build` locally to check the static app build. The Vercel API function requires Vercel's runtime; use `vercel dev` to test the complete app locally.

For a local frontend preview, run `npm install` and then `npm run dev`. To test Gemini locally as well, link the folder to Vercel, pull the environment variables with `vercel env pull .env.local`, and run `vercel dev`.

> **Key safety:** Never put `GEMINI_API_KEY` in `App.jsx`, a `VITE_` variable, or other browser code. Vercel keeps it server-side and `api/gemini.js` uses it when forwarding requests. A previously hardcoded key was exposed in the client source; revoke it in Google AI Studio and use a newly generated key in Vercel. Removing it from the current file does not erase it from Git history. Set a usage quota/restriction before sharing because the public AI endpoint can be called by visitors.

---

## 🔑 Turn on the AI (optional)

The app's AI features use the server-side Vercel function. To enable them:

1. Get a Gemini key from **[Google AI Studio](https://aistudio.google.com/app/apikey)**.
2. In Vercel, open the project's **Settings → Environment Variables** and add `GEMINI_API_KEY`. Optionally add `GEMINI_MODEL`; otherwise it defaults to `gemini-3.5-flash-lite`.
3. Apply the variables to Production and redeploy. App creation, improvements, and Ask AI will use the key through the server-side function. No key is required to view or use local starter apps.

Never add the key to `App.jsx`, `VITE_` variables, or GitHub. Set provider-side API restrictions and usage quotas before sharing the public link.

---

## 🎮 Prompts to try

| Without a key (instant local starters) | With a Gemini key (generated for you) |
|---|---|
| *Split a dinner bill between 5 people, with a 10% tip.* | *Plan a 3-day study schedule for my exams with a checklist per day.* |
| *Help me keep my overall attendance at or above 75%.* | *Build a tuition fee tracker with a list of students and total due.* |
| *Make a monthly savings planner using my income and expenses.* | *Compare three phone plans by cost and data using weighted scores.* |
| *Compare laptop prices that I enter manually.* | *Help me write a fresh reply from the situation and tone I enter.* |
| *Build a college app to check attendance and track assignments.* | *(Attach a photo of a price list)* *Turn this into a quote calculator.* |

---

## 🛡️ Why MOMENT is safe by design

AI-generated software usually means AI-generated **code**, and that is hard to trust. MOMENT takes a different route:

| | |
|---|---|
| 🚫 **No code from the AI** | The model only outputs a declarative JSON blueprint. No scripts, no HTML, no imports. |
| 🔒 **Whitelisted everything** | Only known component types, known properties and 36 known operations are accepted. Anything else is rejected. |
| 🧱 **Hard limits** | Max 6 screens, 48 components, 120 formula nodes, depth 12, bounded text and list sizes. |
| 🧠 **Type-checked formulas** | Every expression is type-checked before it can run (numbers vs. text vs. booleans, valid list fields, guarded division). |
| 🧪 **Self-check before showing** | Each calculation is evaluated with default values. Apps that fail are not opened. |
| 🙋 **You stay in control** | Ask AI runs only on tap. Files are sent only after explicit consent. Nothing is sent or submitted automatically. |
| 🧾 **Honest by prompt** | The AI is instructed not to invent personal data or claim features like live data, reminders or accounts. |

---

## 🧭 Privacy at a glance

- **No account** and **no cloud library**. A Vercel function proxies Gemini requests but does not store generated apps.
- Saved apps live **on your device**, in the browser's local storage.
- The Gemini key is stored in Vercel environment variables and is not included in the browser bundle.
- Prompts and attached files go to **Google Gemini only when you generate, update, or tap Ask AI**.
- Attachments need your **explicit agreement** first (max 3 files, 5 MB each, 2 MB total).

---

## 🏗️ Under the hood

The Vercel web project uses a small browser shell around the shared app UI:

```
index.html
src/
├── main.jsx                Vite/React browser entry point
└── styles.css              Browser base styles
App.jsx                     App UI, validator, formula engine and local starters
api/gemini.js               Server-side Gemini proxy
vite.config.js              React plugin and React Native Web alias
vercel.json                 Vercel build configuration
```

**Stack:** React · React Native Web · Vite · Vercel Functions · Google Gemini API.

<details>
<summary><b>📐 What a blueprint looks like</b></summary>

<br/>

```json
{
  "version": 2,
  "metadata": {
    "title": "Dinner bill splitter",
    "description": "Find a fair share in seconds."
  },
  "screens": [{
    "id": "overview",
    "title": "Overview",
    "components": [
      { "id": "bill",   "type": "number", "label": "Bill before tip", "defaultValue": 2500, "min": 0, "prefix": "₹" },
      { "id": "people", "type": "number", "label": "People sharing",  "defaultValue": 5, "min": 1 },
      { "id": "share",  "type": "metric", "label": "Each person pays", "format": "currency", "currency": "INR",
        "value": { "op": "divide", "args": [{ "input": "bill" }, { "input": "people" }] } }
    ]
  }]
}
```

Formulas are **data**, not strings of code. That is what makes them verifiable.

</details>

---

## 🎤 The pitch

<details open>
<summary><b>Elevator pitch (30 seconds)</b></summary>

<br/>

> Every day we hit small problems that deserve a tool: *splitting a bill, protecting our attendance, comparing prices, writing a tricky message.* They're too small for an app store and too fiddly for a notebook.
>
> **MOMENT turns one sentence into a working app.** It plans the app, builds it, checks its math, and lets you keep changing it by just asking.
>
> And unlike other AI builders, **the AI never writes code**. It writes a validated blueprint, so what you get is safe, predictable and private, with no account and no cloud.
>
> **MOMENT: software, created for the moment.**

</details>

<details>
<summary><b>Full pitch (about 2 minutes)</b></summary>

<br/>

**1. The problem.**
People solve small, personal problems with calculators, scattered notes and ten browser tabs. Building a proper tool would take hours and some coding, so nobody does.

**2. The solution.**
MOMENT: you describe the task, you get an app. Type *"help me keep my attendance above 75%"* and you get a calculator that shows your current rate, how many classes you must attend to recover, and how many you can still miss, with every input editable.

**3. It understands context.**
Attach a photo or a document as reference and MOMENT uses it to shape the app. Ask for changes in plain language, and your existing data is kept.

**4. It does more than math.**
Apps can include live charts, checklists, editable lists, multi-screen flows, and an **Ask AI** button for open-ended work like drafting a reply, which only runs when you tap it.

**5. Why you can trust it.**
Most AI app builders generate code and hope for the best. MOMENT's AI only produces a **blueprint**. We validate every field, type-check every formula, cap complexity, and self-test every calculation *before* you see it. Nothing the AI writes can execute.

**6. Private by default.**
No sign-up, no server of ours, no cloud library. Your apps live on your device. In private test builds, the configured API key is included in the app and is not secret.

**7. The vision.**
Software shouldn't be something only developers get to make, or something we wait for a company to ship. **Everyone should be able to make a tool the moment they need it.**

**MOMENT: software, created for the moment.**

</details>

<details>
<summary><b>One-liners</b></summary>

<br/>

- *"Describe it. Get a working app."*
- *"The AI builds the plan, not the code, so it's safe by design."*
- *"Small problems deserve real tools."*
- *"Software, created for the moment."*

</details>

---

## ⚠️ Good to know

- MOMENT builds **small, focused tools** (calculators, trackers, planners, comparisons, guided drafts). It does not connect to live data, send messages, set reminders or log in to services, and the AI is told to say so honestly.
- Saved apps persist in the **browser's local storage** on the device where they were created.
- Dates are entered as `YYYY-MM-DD`.
- AI output can be imperfect. Always sanity-check results that matter, especially financial ones.

---

<div align="center">

**◆ MOMENT**<br/>
*Software, created for the moment.*

<sub>Built with ❤️ using React Native Web, Vite, Vercel and Google Gemini.</sub>

</div>
