import * as Yup from "yup";

export const paragraphSchema = Yup.object({
  paragraph: Yup.string()
    .trim()
    .required("Remarks are required")
    .max(500, "Remarks must be less than 500 characters"),

  approvalAuthority: Yup.string()
    .required("Allocate user is required")
    .test(
      "valid-authority",
      "Invalid authority selected",
      (value) =>
        ["dm", "gm", "am", "manager", "director"].includes(value) ||
        /^\d+$/.test(value || "")
    ),
});
