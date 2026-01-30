// // require('dotenv').config()
// // const express = require('express');
// // const cors = require('cors');
// // const {GoogleGenAI} = require('@google/genai');

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

// // app.post('/chat', async (req, res) => {
// //   try {
// //     const { message } = req.body;

// //     if (!message?.trim()) {
// //       return res.status(400).json({ error: "Message is required" });
// //     }

// //     const response = await ai.models.generateContent({
// //       model: "gemini-1.5-flash",
// //       contents: message,
// //     });

// //     const reply =
// //       response?.candidates?.[0]?.content?.parts?.[0]?.text ||
// //       response.text?.() ||
// //       "No response from AI";

// //     res.json({ reply });
// //   } catch (e) {
// //     console.error("Gemini error:", e);
// //     res.status(500).json({ error: "AI failed" });
// //   }
// // });

// // app.listen(4000,()=>{
// //     console.log("Server Running At 4000 Port");
// // })

// // // The client gets the API key from the environment variable `GEMINI_API_KEY`.
// // // const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

// // // async function main() {
// // //   const response = await ai.models.generateContent({
// // //     model: "gemini-3-flash-preview",
// // //     contents: "Explain how AI works in a few words",
// // //   });
// // //   console.log(response.text);
// // // }

// // // main();



// require('dotenv').config()
// const express = require('express');
// const cors = require('cors');
// const {GoogleGenAI} = require('@google/genai');

// const app = express();
// app.use(cors());
// app.use(express.json());

// const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

// app.post('/chat', async (req, res) => {
//   try {
//     const { message } = req.body;

//     if (!message?.trim()) {
//       return res.status(400).json({ error: "Message is required" });
//     }

//     const response = await ai.models.generateContent({
//       model: "gemini-1.5-flash",
//       contents: message,
//     });

//     const reply =
//       response?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       response.text?.() ||
//       "No response from AI";

//     res.json({ reply });
//   } catch (e) {
//     console.error("Gemini error:", e);
//     res.status(500).json({ error: "AI failed" });
//   }
// });

// app.listen(4000,()=>{
//     console.log("Server Running At 4000 Port");
// })

// // The client gets the API key from the environment variable `GEMINI_API_KEY`.
// // const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

// // async function main() {
// //   const response = await ai.models.generateContent({
// //     model: "gemini-3-flash-preview",
// //     contents: "Explain how AI works in a few words",
// //   });
// //   console.log(response.text);
// // }

// // main();


require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini SDK with your API key
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  console.log("Incoming message:", message);

  if (!message?.trim()) {
    return res.status(400).json({ error: "Message required" });
  }

  try {
    // Generate content using Gemini (default model)
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // default model you requested
      contents: message,
    });

    console.log("Gemini FULL response:", JSON.stringify(result, null, 2));

    const reply =
      result?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from AI";

    res.json({ reply });
  } catch (error) {
    console.error("Gemini error FULL:", error);
    // Send back the error message for debugging
    res.status(500).json({ error: "AI failed", details: error.message });
  }
});

app.listen(4000, () => {
  console.log("✅ Server running on http://localhost:4000");
});
