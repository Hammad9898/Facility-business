import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Box, IconButton, Link, Typography } from "@mui/material";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Controller } from "react-hook-form";
import "./index.css";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { useTheme } from "../../../context/theme";

const FileUploaderWithForm = ({
  url,
  name,
  control,
  label,
  rules = {},
  required = false,
  accept,
  isMultipleFile = false,
  disable = true,
  sx = {}
}) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const getFileExtension = (filename) => {
    if (!filename) return "";
    if (typeof filename === "string") {
      return filename.substring(filename.lastIndexOf(".") + 1) || "";
    }
    if (filename.name) {
      return filename.name.substring(filename.name.lastIndexOf(".") + 1) || "";
    }
    return "";
  };
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const onDrop2 = useCallback(
          (acceptedFiles) => {
            let newFiles = [];
            if (Array.isArray(value) && value.length > 0) {
              newFiles = [...value, ...acceptedFiles].filter(
                (file) => file && !(Array.isArray(file) && file.length === 0)
              );
            } else if (value) {
              newFiles = [value, ...acceptedFiles];
            } else {
              newFiles = [...acceptedFiles];
            }
            onChange(newFiles);
          },
          [onChange, value]
        );

        // eslint-disable-next-line react-hooks/rules-of-hooks
        const onDrop1 = useCallback(
          (acceptedFiles) => {
            const uploadedFile = acceptedFiles[0];
            onChange(uploadedFile);
          },
          [onChange]
        );

        // eslint-disable-next-line react-hooks/rules-of-hooks
        const { getRootProps, getInputProps } = useDropzone({
          onDrop: isMultipleFile ? onDrop2 : onDrop1,
          accept: accept,
          maxSize: 30 * 1024 * 1024,
          multiple: isMultipleFile ? true : false,
        });

        // Single file upload
        const handleRemove = (e) => {
          e.stopPropagation();
          onChange(null);
        };

        const handleView = (e) => {
          e.stopPropagation();
          let fileUrl;
          if (value instanceof File) {
            fileUrl = URL.createObjectURL(value);
          } else if (url) {
            fileUrl = url;
          }
          if (fileUrl) {
            window.open(fileUrl, "_blank");
            if (value instanceof File) {
              URL.revokeObjectURL(fileUrl);
            }
          } else {
            console.warn("No file or URL available to view.");
          }
        };

        // Multiple file upload
        const handleRemove1 = (index) => {
          const updatedFiles = value.filter((_, i) => i !== index);
          onChange(updatedFiles.length ? updatedFiles : null);
        };

        const handleView1 = (file) => {
          let fileUrl;
          if (file instanceof File) {
            fileUrl = URL.createObjectURL(file);
          } else if (file?.url) {
            fileUrl = file.url;
          }
          if (fileUrl) {
            window.open(fileUrl, "_blank");
            if (file instanceof File) {
              setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
            }
          } else {
            console.warn("No file or URL available to view.");
          }
        };

        // Prepare files to display (handle both File objects and URLs)
        const filesToDisplay = isMultipleFile
          ? Array.isArray(value)
            ? value
            : Array.isArray(url)
              ? url.map((url, index) => ({
                name: `File ${index + 1}.${getFileExtension(url)}`,
                url,
              }))
              : url
                ? [{ name: `File.${getFileExtension(url)}`, url }]
                : []
          : value
            ? [value]
            : url
              ? [{ name: `File.${getFileExtension(url)}`, url }]
              : [];

        return (
          <div
            className="file-uploader"
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "16px",
            }}
          >
            {label !== "Financial Statements" && (
              <span className="upload-label" style={{ marginBottom: "8px", color: themeMode === "dark" ? "#f6f6f6" : "" }}>
                {label} {required && <span style={{ color: "red" }}>*</span>}
              </span>
            )}
            <Box
              className="file-upload"
              {...getRootProps()}
              sx={{
                padding: "6px",
                paddingLeft: "24px",
                paddingRight: "24px",
                textAlign: "center",
                cursor: disable ? "not-allowed" : "pointer",
                borderRadius: "8px",
                backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "transparent",
                display: "flex",
                gap: 1,
                justifyContent: "space-between",
                alignItems: "center",
                height: 80,
                border: "1px solid #ccc",
                position: "relative",
                ...sx,
              }}
            >
              {!disable && <input {...getInputProps()} />}
              <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    marginBottom: "7px",
                    cursor: "pointer",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="21"
                    viewBox="0 0 17 21"
                    fill="none"
                  >
                    <path
                      d="M10.5 0.777832H2.5C1.4 0.777832 0.51 1.67783 0.51 2.77783L0.5 18.7778C0.5 19.8778 1.39 20.7778 2.49 20.7778H14.5C15.6 20.7778 16.5 19.8778 16.5 18.7778V6.77783L10.5 0.777832ZM14.5 18.7778H2.5V2.77783H9.5V7.77783H14.5V18.7778ZM4.5 13.7878L5.91 15.1978L7.5 13.6178V17.7778H9.5V13.6178L11.09 15.2078L12.5 13.7878L8.51 9.77783L4.5 13.7878Z"
                      fill="#1976D2"
                    />
                  </svg>
                </span>
                {!isMultipleFile && (value || url) ? (
                  <div>
                    <Typography variant="body2">
                      {value instanceof File
                        ? value.name
                        : url
                          ? `File.${getFileExtension(url)}`
                          : ""}
                    </Typography>
                  </div>
                ) : (
                  <span
                    className="upload-size"
                    style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
                  >
                    {isMultipleFile ? "PDF only (max. 30MB each)" : "Drag & drop or click to upload"}
                  </span>
                )}
              </span>

              <div className="upload-drag">
                {!isMultipleFile && filesToDisplay.length > 0 && (
                  <div className="pdf-icon">
                    <IconButton
                      size="small"
                      sx={{
                        backgroundColor: themeMode === "dark" ? "transparent" : "white",
                        "&:hover": { backgroundColor: themeMode === "dark" ? "#23408E" : "#F0F0F0" },

                      }}
                      onClick={handleView}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </div>
                )}
              </div>
            </Box>
            {isMultipleFile && filesToDisplay.length > 0 && (
              <Box
                sx={{ display: "flex", flexWrap: "wrap", gap: 1, marginTop: 1 }}
              >
                {filesToDisplay.map((file, index) => (
                  <Box
                    key={index}
                    sx={{
                      p: 1,
                      border: themeMode === "dark" ? "" : "1px solid #ccc",
                      borderRadius: 2,
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      background: themeMode === "dark" ? "#E5F2FF05" : " #FAFBFC",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ flex: 1, fontWeight: 400 }}
                    >
                      {file.name || `File ${index + 1}`}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <IconButton
                        size="small"
                        sx={{
                          // backgroundColor: "white",
                          backgroundColor: themeMode === "dark" ? "transparent" : "white",
                          // boxShadow: 1,
                          "&:hover": { backgroundColor: themeMode === "dark" ? "#23408E" : "#F0F0F0" },
                        }}
                        onClick={() => handleView1(file)}
                      >
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                      {!disable && (
                        <IconButton
                          size="small"
                          sx={{
                            backgroundColor: "white",
                            boxShadow: 1,
                            "&:hover": { backgroundColor: "#F0F0F0" },
                          }}
                          onClick={() => handleRemove1(index)}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
            {error && (
              <Typography variant="caption" color="error">
                {error.message}
              </Typography>
            )}
          </div>
        );
      }}
    />
  );
};
FileUploaderWithForm.propTypes = {
  url: PropTypes.string,
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  rules: PropTypes.object,
  required: PropTypes.bool,
  accept: PropTypes.object,
  isMultipleFile: PropTypes.bool,
};

export default FileUploaderWithForm;
