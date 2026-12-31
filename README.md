# 🤖 jarvis-starter

> A mini Jarvis for your mornings, inspired by Iron Man's AI assistant. Your iPhone checks the weather and talks you through it, in the style you choose. ☀️

## 🎬 Demo
<table>
<tr>
<td width="50%" valign="top">

https://github.com/user-attachments/assets/9889b202-3ed4-4ca3-93d5-ff64a6534b73

</td>
<td width="50%" valign="top">

<img src="https://github.com/user-attachments/assets/cfaef204-2981-47f4-8ff2-ee4924d6aed4g" alt="Jarvis briefing on iPhone" width="100%">

</td>
</tr>
</table>

## 🚀 Get your own

**What you'll need:** an iPhone with the Shortcuts app and three free accounts.

| Service | What it does here |
|---|---|
| [GitHub](https://github.com) | Holds your copy of the code |
| [Vercel](https://vercel.com) | Runs the code online, so you don't need a server |
| [OpenRouter](https://openrouter.ai) | Gives the code access to AI models that write the briefing |

### 1. Get an AI key 🔑

1. Sign up at [openrouter.ai](https://openrouter.ai).
2. Go to [Keys](https://openrouter.ai/settings/keys) and create one. The credit limit is optional.
3. Copy it right away, as you may not be able to see it again.

### 2. Put your copy online ▲

1. Make up a password for your Jarvis. Don't reuse a real one.
2. Click the button and sign in with GitHub.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Olukemi/jarvis-starter&env=JARVIS_PASSWORD,OPENROUTER_API_KEY&project-name=jarvis-starter&repository-name=jarvis-starter)

3. Paste your password into `JARVIS_PASSWORD` and your key into `OPENROUTER_API_KEY`, then deploy.
4. Copy your project's address from Vercel. It ends in `.vercel.app`.

A "not found" page at that address is normal. There is no website, only the service your shortcut talks to.

### 3. Add the shortcut 📱

1. On your iPhone, open [Jarvis Starter](https://www.icloud.com/shortcuts/dae96ab7310b44048d3679a1cdb6bb62) and add it.
2. Fill in your details: replace the address placeholder in **Get Contents of URL** with `https://YOUR-PROJECT.vercel.app/api/briefing`, put your password in **Headers** as `x-jarvis-password`, and edit `preferences` under **Request Body** to say how Jarvis should talk to you.
3. **Set your location.** The **weather** block at the top starts as **Time Square**. Tap it and choose your preferred city, or **Current Location**.
4. Press play and allow the permissions it asks for. You should hear your briefing with the weather.

### 4. Wake up with it ⏰

Add an **Alarm → Is Stopped** automation that runs the shortcut without asking. Test it with your phone locked before relying on it.

## 🩹 Troubleshooting

To see errors, open your project in Vercel and check **Logs**.

| What happens | What to try |
|---|---|
| "Sorry, wrong password" | Make sure the shortcut and Vercel have exactly the same password, with no extra spaces. The header name is `x-jarvis-password`. |
| Changed a key or password and nothing happens | In Vercel, open **Deployments**, then **⋯** on the latest one and **Redeploy**. |
| "I couldn't reach my brain" | Check Logs. Your OpenRouter key may be wrong, or you may have hit the daily limit. |
| "Not found" or "method not allowed" | The address should end in `/api/briefing` and the method should be `POST`. |
| Temperature shows twice | The Weather variable already includes it, so use that one variable on its own. |
| Nothing happens after the alarm | Check the automation uses **Is Stopped** with a Clock app alarm and runs without asking. |

## ⚙️ How it works

```mermaid
flowchart LR
    A[⏰ Alarm stopped] --> B[📱 iPhone Shortcut]
    B -->|preferences + weather| C[▲ Vercel function]
    C -->|prompt| D[🧠 Free model on OpenRouter]
    D --> C
    C -->|script| B
    B --> E[🔊 Spoken aloud]
```

## 🧩 Design decisions

- **Everyone runs their own copy**, so there are no shared keys or hosting costs for me.
- **API keys stay on the server**, never in the shortcut.
- **The prompt is split:** fixed rules live in the code, personal taste lives in the shortcut.
- **No database:** preferences travel with each request.

## 🔒 Good to know

Your preferences and weather are sent to outside AI services, so leave out anything sensitive. Free models have daily request limits.

## ✏️ Where it started

![Original sketch of Jarvis](jarvis_sketch.png)

Ideas not built yet: calendar, stocks, messages, opening the blinds and talking back.
