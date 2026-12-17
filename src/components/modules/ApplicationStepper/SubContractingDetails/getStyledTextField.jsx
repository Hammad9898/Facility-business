export const withBG = (customSx = {}) => ({
  marginBottom: "23px",
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#f8f8f8",
    height: "48px",
    px: 2,
    fontWeight: 500,
    fontSize: "16px",
    color: "#000",
    "& fieldset": {
      borderColor: "#ccc",
    },
    "&:hover fieldset": {
      borderColor: "#aaa",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#aaa",
    },
  },
  "& .MuiInputBase-input": {
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  ...customSx,
});
export const withoutBG = (customSx = {}) => ({
  marginBottom: "23px",
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#fff",
    height: "48px",
    px: 2,
    fontWeight: 500,
    fontSize: "16px",
    color: "#000",
    "& fieldset": {
      borderColor: "#ccc",
    },
    "&:hover fieldset": {
      borderColor: "#aaa",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#aaa",
    },
  },
  "& .MuiInputBase-input": {
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  ...customSx,
});
