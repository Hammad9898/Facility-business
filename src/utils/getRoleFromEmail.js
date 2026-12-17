export const getRoleFromEmail = (email) => {
  if (!email) return "";

  const emailMap = {
    "gm@epza.gov.pk": "gm",
    "am@epza.gov.pk": "am",
    "dm@epza.gov.pk": "dm",
    "manager@epza.gov.pk": "manager",
  };

  return emailMap[email.toLowerCase()] || "guest";
};
