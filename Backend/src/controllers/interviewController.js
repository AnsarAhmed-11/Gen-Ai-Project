import { PDFParse } from "pdf-parse";
import {
  generateInterviewReport,
  generateResumePdf as generateResumePdfService,
} from "../services/ai.service.js";
import interviewReportModel from "../models/ineterviewReport.model.js";
import mongoose from "mongoose";
/**
 *
 * @description generate new interview report on the basis of user self description, resume pdf, self description
 * @access Private
 * @route POST /api/interview
 */
export async function interviewController(req, res) {
  try {
    const resumeFiles = req.file;
    const { selfDescription, jobDescription } = req.body;

    if (!resumeFiles || !selfDescription || !jobDescription) {
      return res.status(400).json({
        message: "resume, selfDescription, and jobDescription are required",
      });
    }
    const resumeContent = await new PDFParse({
      data: new Uint8Array(req.file.buffer),
    }).getText();

    const interviewReportByAi = await generateInterviewReport(
      resumeContent.text,
      selfDescription,
      jobDescription,
    );
    console.log("interviewReportByAi ->>>>", interviewReportByAi);
    const interviewReport = await interviewReportModel.create({
      user: req.user.id,
      resume: resumeContent.text, //for getting all pages content as text
      selfDescription,
      jobDescription,
      ...interviewReportByAi,
    });
    console.log("interviewReport saved in DB", interviewReport);
    return res.status(201).json({
      message: "interview report generate successfully",
      interviewReport,
    });
  } catch (err) {
    const parsedError = JSON.parse(err?.message);
    const message = parsedError?.error?.message;
    return res.status(400).json({
      message: message,
    });
  }
}

/**
 * @description get interview report by interview id
 * @access private
 * @route GET /api/interview/report/:interviewId
 */
export async function getInterviewReportById(req, res) {
  try {
    const { interviewId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(interviewId)) {
      return res.status(404).json({
        message: "Interview report not found",
        interviewReport: null,
      });
    }
    const interviewReport = await interviewReportModel.findOne({
      _id: interviewId,
      user: req.user.id,
    });
    if (!interviewReport) {
      return res.status(404).json({
        message: "interview Report not found",
        interviewReport,
      });
    }
    return res.status(200).json({
      message: "interview report fetch successfully",
      interviewReport,
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      message: "report not found",
      interviewReport: null,
    });
  }
}

/**
 * @description  get all the interview report by logged in user
 * @access private
 * @route GET /api/interview
 */
export async function getAllInterviewReportController(req, res) {
  const interviewReports = await interviewReportModel
    .find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .select(
      "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );
  return res.status(200).json({
    message: "All interview Data fetch Successfullt",
    interviewReports,
  });
}
/**
 * @description  generate resume pdf from interview report
 * @access private
 * @route GET /api/interview/resume/:interviewReportId
 */
export async function generateResumePdf(req, res) {
  try {
    const { interviewReportId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
      return res.status(400).json({ message: "Invalid interview report id" });
    }

    const interviewReport = await interviewReportModel.findOne({
      _id: interviewReportId,
      user: req.user.id,
    });
    if (!interviewReport) {
      return res.status(404).json({ message: "Interview report not found" });
    }

    const { resume, selfDescription, jobDescription } = interviewReport;
    const resumePdfBuffer = await generateResumePdfService(
      resume,
      selfDescription,
      jobDescription,
    );

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`,
    });
    return res.send(resumePdfBuffer);
  } catch (err) {
    console.error("Resume PDF generation failed:", err);
    return res.status(500).json({ message: "Unable to generate resume PDF" });
  }
}
