export const getStatusStyles = (status) => {
  switch (String(status || "").toLowerCase()) {
    case "pending":
    case "paymentpending":
    case "payment pending":
      return { color: "#087EA4", backgroundColor: "#E5F7FC" };
    case "submitted":
    case "underverification":
    case "under verification":
      return { color: "#23408E", backgroundColor: "#EAF0FF" };
    case "approved":
    case "verified":
      return { color: "#167A35", backgroundColor: "#E9F8ED" };
    case "rejected":
      return { color: "#C62828", backgroundColor: "#FDECEC" };
    case "returned":
      return { color: "#7A4B00", backgroundColor: "#FFF0D6" };
    case "cancelled":
    case "canceled":
      return { color: "#616161", backgroundColor: "#EEEEEE" };
    case "underinitialscrutiny":
    case "under initial scrutiny":
      return { color: "#8A5A00", backgroundColor: "#FFF4D6" };
    case "finalletterpreparation":
    case "final letter preparation":
      return { color: "#8A5A00", backgroundColor: "#FFF4D6" };
    case "finalletterreview":
    case "final letter review":
      return { color: "#23408E", backgroundColor: "#EAF0FF" };
    case "finalapprovalissued":
    case "final approval issued":
      return { color: "#167A35", backgroundColor: "#E9F8ED" };
    case "licenseagreement":
    case "license agreement":
    case "underlicenseagreement":
    case "under license agreement":
      return { color: "#23408E", backgroundColor: "#EAF0FF" };
    case "completed":
      return { color: "#167A35", backgroundColor: "#E9F8ED" };
    default:
      return { color: "#4F5D73", backgroundColor: "#EEF1F5" };
  }
};
