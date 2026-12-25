import { Router } from "express";
import { authUser } from "../middleware/auth.middleware.js";
import { getAllInterviewReportController, getInterviewReportById, interviewController,generateResumePdf } from "../controllers/interviewController.js";
import upload from "../middleware/files.middleware.js";
const interviewRouter = Router();
/**
 * @route Post /api/interview
 * @desciption generate new interview report on the basis of user self description
 * ,resume pdf, self description
 * @access Private
 */
interviewRouter.post(
  "/",
  authUser,
  upload.single("resume"),
  interviewController,
);
/**
 * @route GET /api/intervie/report/:interviewID
 * @description interview report by interview id
 * @access private
 */
interviewRouter.get("/report/:interviewId",authUser,getInterviewReportById)

/**
 * @route GET api/interview
 * @description get all the interview report by logged in user 
 * @access private
 */
interviewRouter.get("/",authUser,getAllInterviewReportController)

/**
 * @route GET api/interview
 * @description get all the interview report by logged in user 
 * @access private
 */
interviewRouter.get("/resume/pdf/:interviewReportId", authUser, generateResumePdf);
export default interviewRouter;
