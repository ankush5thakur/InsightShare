// AIService.js
import apiService from "./apiService.js";

const fetchData = async (url) => {
  try {
    const res = await apiService.request(url);
    return res.data;
  } catch (err) {
    console.error("AIService error:", err);
    throw err;
  }
};

const getCompanySummary = (company) =>
  fetchData(`/ai/company/${encodeURIComponent(company)}/summary`);

const getCompanyInsights = (company) =>
  fetchData(`/ai/company/${encodeURIComponent(company)}/insights`);

const getPreparationTips = (company, role) =>
  fetchData(
    `/ai/company/${encodeURIComponent(company)}/role/${encodeURIComponent(
      role
    )}/tips`
  );

const AIService = {
  getCompanySummary,
  getCompanyInsights,
  getPreparationTips,
};

export default AIService;
