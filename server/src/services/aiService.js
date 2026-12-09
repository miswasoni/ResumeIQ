
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.AI_API_KEY,
});

const analyzeResume = async (resumeText) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: `
      Analyze the following resume.

      Provide:
      1. Overall resume score out of 100
      2. Detected skills
      3. Strengths
      4. Weaknesses
      5. Suggestions for improvement

      Resume:
      ${resumeText}
    `,
  });

  return response.text;
};

module.exports = { analyzeResume };

