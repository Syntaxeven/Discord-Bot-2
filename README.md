# Discord Suggestion Bot

A simple Discord suggestion bot that turns messages into clean embeds with your avatar, name, timestamp, and voting reactions. Perfect for keeping suggestion channels tidy.

---

## Setup

1. Copy `.env.example` and rename it to `.env`
2. Open `.env` and add your bot token and suggestion channel ID:

> ⚠️ Don't use quotes or spaces around the `=` sign.

3. Install dependencies:

```bash
npm install

Run the bot:
||||||||||||
node src/index.js


```
## How it works

- Any message in the suggestion channel will be deleted automatically.

- The bot reposts it as a clean embed.

- Shows the author's avatar, username, and timestamp.

- Adds ✅ and ❌ reactions for voting.


## Tips

Make sure .env is not pushed to GitHub (it's in .gitignore).

Users should copy .env.example and fill in their own token and channel ID.

You can customize embed colors and styles in src/events/messageCreate.js
