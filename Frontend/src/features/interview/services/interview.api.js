import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * @description Service function to generate interview report by sending job description, self description, and resume file to the backend API.
 * @param {string} jobDescription - The job description provided by the user.
 * @param {string} selfDescription - The self description provided by the user.
 * @param {File} resumeFile - The resume file uploaded by the user.
 * @returns {Promise<Object>} - A promise that resolves to the response data from the backend API.
 */
export const generateInterviewReport = async (
  jobDescription,
  selfDescription,
  resumeFile,
) => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await api.post("/api/interview", formData);
  const data = await response.data;
  return data;
};
/**
 * @description Service function to retrieve all interview reports from the backend API.
 * @returns {Promise<Array>} - A promise that resolves to the response data from the backend API.
 */
export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview");
  return response.data;
};

/**
 * @description Service function to retrieve an interview report by its ID from the backend API.
 * @param {string} interviewId - The ID of the interview report to retrieve.
 * @returns {Promise<Object>} - A promise that resolves to the response data from the backend API.
 */
export const getInterviewreportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);
  const data = await response.data;
  return data;
};

/**
 * Download the generated resume PDF for an interview report.
 */
export const downloadResumePdf = async (interviewId) => {
  const response = await api.get(`/api/interview/resume/pdf/${interviewId}`, {
    responseType: "blob",
  });
  return response.data;
};
