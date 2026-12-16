import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export const generateInterviewReport = (
  jobDescription,
  selfDescription,
  resumeFile,
) => {
  const formData = new formData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = api.post("/api/interview", formData, {
    headers: {
      "Content-Type": "multipart/formdata",
    },
  });
  return response.data
};
