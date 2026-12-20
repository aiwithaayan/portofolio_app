# Ayan Shahid — Portfolio

A responsive, single-page portfolio based on the public, portfolio-appropriate details in `Profile.pdf`. The browser app uses plain HTML, CSS, and JavaScript. A small Node server serves the page and keeps the OpenRouter credential on the server.

## Run locally

Install Node.js, then run `npm install` once. Use `npm run dev` or `npm start` to launch the local server. It uses port 3000, then tries the next available port if 3000 is already occupied; use the URL printed by the server. The chat endpoint needs the `OPENROUTER_API_KEY` variable in the existing `.env` file. Set it there as `OPENROUTER_API_KEY=your_key`; do not paste the key into source files or share it. `.env.example` is a placeholder template only. The project ignores `.env` in Git.

## Chatbot

The portfolio streams answers from OpenRouter using the `@openrouter/sdk` and the `nvidia/nemotron-3.5-super-vl:free` model. The server sends a short system instruction, a curated set of public profile facts, and the visitor's recent chat messages. The API key stays server-side. The site does not save messages, but requests are processed by OpenRouter and its selected model provider; visitors are told not to enter private information. If the key is missing or the provider is unavailable, the chat shows an error and can be retried.

## Updating profile content

Edit `profile-data.js` to update approved public details. The browser uses it to render skills and contact links, and the server uses its curated facts for chatbot answers. The page's prose and timeline are in `index.html`.

The source PDF contains personal profile details. Only portfolio-appropriate details are included here; private contact data and precise location details should not be added without explicit intent to publish them.
