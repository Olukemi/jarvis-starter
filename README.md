# 🤖 jarvis-starter

> A mini Jarvis for your mornings, inspired by Iron Man's AI assistant. Your iPhone checks the weather and talks you through it, in the style you choose. ☀️

## 🎬 Demo

VIDEO GOES HERE

## 🚀 Get your own

**1. Deploy the service** (needs GitHub, Vercel and [OpenRouter](https://openrouter.ai) accounts)

Create an OpenRouter API key, make up a password, then click the button and paste both in:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Olukemi/jarvis-starter&env=JARVIS_PASSWORD,OPENROUTER_API_KEY&project-name=jarvis-starter&repository-name=jarvis-starter)

**2. Add the shortcut**

On your iPhone, open [Jarvis Starter](https://www.icloud.com/shortcuts/3857927ce0e744c1b522db4d54915073) and answer the setup questions. Your address looks like `https://YOUR-PROJECT.vercel.app/api/briefing`.

**3. Wake up with it** ⏰

Press play once to allow permissions. Then add an **Alarm → Is Stopped** automation that runs the shortcut without asking.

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
