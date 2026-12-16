import { createContext, useState } from "react";
export const useInterview = () => {
  const [report, setReport] = useState(null);
  const [getReportById, setReportById] = useState(null);
  const [loading, setLoading] = useState(null);
  const [getResumePdf, setResumePdf] = useState();
  return (report, getReportById, loading, getResumePdf);
};
