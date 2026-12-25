import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();
import { json, z } from "zod";
import puppeteer from "puppeteer";
import {zodToJsonSchema} from "zod-to-json-schema"
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});
const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      "A score between 0 and 100 indicating how well the candidate's profile matches the job describe",
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention and how to answer them",
    ),
  behavioralQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe(
            "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances",
          ),
      }),
    )
    .describe(
      "List of skill gaps in the candidate's profile along with their severity",
    ),
  preparationPlan: z
    .array(
      z.object({
        day: z
          .number()
          .describe("The day number in the preparation plan, starting from 1"),
        focus: z
          .string()
          .describe(
            "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc.",
          ),
        tasks: z
          .array(z.string())
          .describe(
            "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.",
          ),
      }),
    )
    .describe(
      "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively",
    ),
  title: z
    .string()
    .describe(
      "The title of the job for which the interview report is generated",
    ),
});
export async function generateInterviewReport(
  resume,
  selfDescription,
  jobDescription,
) {
  const prompt = `Generate an interview report using the following data.
Return only JSON matching the provided response schema.

Resume:
${resume}

Self description:
${selfDescription}

Job description:
${jobDescription}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(interviewReportSchema),
    },
  });

  const outputText = response.text;
  if (!outputText) {
    throw new Error("Gemini returned no generated text");
  }
  return interviewReportSchema.parse(JSON.parse(outputText));
}

async function generatePdfFromHtmlContent(htmlContent) {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });
    return await page.pdf({ format: "A4", printBackground: true });
  } finally {
    await browser.close();
  }
}

export async function generateResumePdf(
  resume,
  selfDescription,
  jobDescription,
) {
  const resumePdfSchema = z.object({
    html: z
      .string()
      .describe(
        "The html content of the resume which can be converted into pdf using any library like puppeteer",
      ),
  });
  const prompt = `
  generate a resume for a candidate with the following detials: Resume ${resume},job description ${jobDescription} and self description ${selfDescription}
  the format should be a json object with a single field "html" which contain the html content of the resume which can be converted to pdf using any library like puppeteer`;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(resumePdfSchema),
    },
  });
  const outputText = response.text;
  if (!outputText) {
    throw new Error("Gemini returned no resume HTML");
  }

  const jsonContent = resumePdfSchema.parse(JSON.parse(outputText));
  const pdfBuffer = await generatePdfFromHtmlContent(jsonContent.html);
  return pdfBuffer;
}
