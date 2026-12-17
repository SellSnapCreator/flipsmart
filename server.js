const express = require('express');
const OpenAI = require('openai');
const path = require('path');
const app = express();
app.use(express.json({ limit: '12mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'FlipSmart' }));

app.post('/api/analyse', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'The app owner still needs to add the OpenAI API key in the hosting settings.' });
    }
    const { image, template, location, askingPrice } = req.body || {};
    if (!image || typeof image !== 'string' || !image.startsWith('data:image/')) {
      return res.status(400).json({ error: 'Please choose a photo first.' });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = `You help an Australian person create an honest Facebook Marketplace listing. Examine the supplied item photo. Identify only what is reasonably visible; do not invent a brand, model, condition, specifications, age, or accessories. If uncertain, say so. Return a concise result with these headings: ITEM NAME, IDENTIFICATION NOTES, DESCRIPTION, SEARCH TAGS. Description template/instructions: ${template || 'Write a friendly, clear Marketplace description.'}. Location footer to include: ${location || 'Located in Boronia, 3155. Thanks 🤙'}. Asking price supplied by user: ${askingPrice || 'Not supplied'}. Do not claim to have checked live market prices. Do not mention eBay. Include search tags as comma-separated terms.`;
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      input: [{ role: 'user', content: [
        { type: 'input_text', text: prompt },
        { type: 'input_image', image_url: image }
      ] }]
    });
    res.json({ result: response.output_text || 'I could not generate a listing. Please try again.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong while analysing the photo. Please try again.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log(`FlipSmart running on port ${port}`));
