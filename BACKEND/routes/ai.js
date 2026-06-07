import dotenv from "dotenv";
dotenv.config();
import express from "express";
import OpenAI from "openai";

const router = express.Router();
console.log("KEY:", process.env.OPENAI_API_KEY);
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant for a College ERP system."
        },
       {
  role: "system",
  content: `
  You are an AI assistant for College ERP.
  You help students, faculty, and admins.
  You can guide about:
  - Admissions
  - Courses
  - Attendance
  - Fees
  - Dashboard navigation
  Keep answers short and helpful.
  `
}
      ],
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "AI error 😅" });
  }
});

export default router;