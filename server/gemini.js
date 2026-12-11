const { GoogleGenAI } = require('@google/genai');
let ai;
function getAI() {
  if (!process.env.GEMINI_API_KEY) throw new Error('Gemini API key is missing. Add GEMINI_API_KEY to your .env file.');
  if (!ai) ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  return ai;
}
async function generate(prompt) {
  const result = await getAI().models.generateContent({ model: process.env.GEMINI_MODEL || 'gemini-2.5-flash', contents: prompt });
  return result.text || '';
}
function parseJSON(text) {
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean.slice(clean.indexOf('{'), clean.lastIndexOf('}') + 1));
}
module.exports = { generate, parseJSON };
