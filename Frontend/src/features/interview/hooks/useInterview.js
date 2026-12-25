import {
  generateInterviewReport,
  getAllInterviewReports,
  getInterviewreportById,
  downloadResumePdf,
} from "../services/interview.api";
import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useAuth } from "../../auth/hooks/useAuth";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("interview Context Error");
  }
  const { loading, setLoading, report, setReport, reports, setReports } =
    context;
  const { user } = useAuth();
  const interviewId = user?.interviewId?._id;

  const generateReport = async (
    jobDescription,
    selfDescription,
    resumeFile,
  ) => {
    setLoading(true);
    let response = null;
    try {
      response = await generateInterviewReport(
        jobDescription,
        selfDescription,
        resumeFile,
      );
      setReport(response.interviewReport);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    return response.interviewReport;
  };
  
  const getReportById = async (interviewId) => {
    setLoading(true);
    let response = null;
    try {
      response = await getInterviewreportById(interviewId);
      setReport(response.interviewReport);
    } catch (error) {
      setLoading(false);
      console.log(error);
    } finally {
      setLoading(false);
    }
    return response.interviewReport;
  };

  const getReports = async () => {
    let response = null;
    try {
      response = await getAllInterviewReports();
      setReports(response.interviewReports);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    return response.interviewReports;
  };

  const getResumePdf = async (interviewId) => {
    const pdfBlob = await downloadResumePdf(interviewId);
    const downloadUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `resume_${interviewId}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(downloadUrl);
  };
  
  useEffect(() => {
    getReports();
  }, []);

  return {
    loading,
    setLoading,
    report,
    setReport,
    reports,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
    interviewId,
  };
};
