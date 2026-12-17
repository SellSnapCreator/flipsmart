FLIPSMART v0.3 - ANDROID INSTALLABLE WEB APP + API STARTER

WHAT THIS BUILD DOES
- AI photo identification using the OpenAI Responses API (server-side only).
- Automatic filling of the item name from photo recognition.
- Manual selling-price entry in Australian dollars.
- Draft listing descriptions using your saved template.
- Search tags ready to copy and paste.
- PWA files so it can be installed from Chrome on Android when hosted over HTTPS.

PRICING
- eBay integration has been removed.
- FlipSmart does not automatically fetch marketplace prices in this build.
- Enter your own estimated selling price and check comparable local listings before advertising.

RUN LOCALLY (FOR TESTING)
1. Install Node.js 20 or later.
2. Extract this ZIP.
3. Open a terminal in the extracted FlipSmart folder.
4. Run: npm install
5. Copy .env.example to .env and fill in your OpenAI API key.
6. Run: npm start
7. Open http://localhost:3000

API KEY
- OPENAI_API_KEY: create an API key in your OpenAI developer account. API usage is billed separately from a ChatGPT subscription.
- Do not paste API keys into the app's HTML or share them in chat. Keep them as server environment variables. Never commit .env to a public repository.

DEPLOY / INSTALL ON ANDROID
1. Deploy this Node app to a host that supports Node.js and environment variables.
2. Set the start command to: npm start
3. Add OPENAI_API_KEY as an environment variable in the host dashboard.
4. Ensure the host provides HTTPS.
5. Open the HTTPS app URL in Chrome on your Android phone.
6. Chrome menu (three dots) > Install app / Add to Home screen > Install.

SECURITY / PRIVACY
- Uploaded photos are sent to your configured OpenAI API endpoint for analysis. Do not upload private or sensitive photos.
- This starter does not include user accounts, cloud listing history, billing, or a privacy policy. Before public release, add rate limits, abuse protection, privacy disclosures, data retention controls and proper production monitoring.
- Current preferences are stored in the browser on that device.

FILES
- server.js: backend API and static hosting
- public/: installable mobile app frontend, manifest, service worker and icon
- package.json: Node dependencies and start command
- .env.example: environment variable template
