import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import {
  Box,
  Grid2,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { useController } from "react-hook-form";
import { useSelector } from "react-redux";
import { useTheme } from '../../../context/theme'

const DropzoneBox = styled(Box)(
  ({ theme, isdragover, single, isdisabled }) => ({
    border: `2px dashed ${isdragover ? theme.palette.primary.main : theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    padding: single ? theme.spacing(1) : theme.spacing(3),
    textAlign: "center",
    backgroundColor: isdragover ? theme.palette.action.hover : "transparent",
    transition: "background-color 0.2s ease",
    cursor: isdisabled ? "not-allowed" : "pointer",
    "&:hover": {
      backgroundColor: isdisabled ? "transparent" : theme.palette.action.hover,
    },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: single ? 120 : 100,
  })
);

const PreviewBox = styled(Box)(({ theme, single }) => ({
  position: "relative",
  width: single ? 180 : 100,
  height: single ? 180 : 100,
  borderRadius: theme.shape.borderRadius,
  overflow: "hidden",
  boxShadow: theme.shadows[1],
  "&:hover .overlay": {
    opacity: 1,
  },
  margin: single ? "0 auto" : undefined,
}));

const Overlay = styled(Box)(() => ({
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  backgroundColor: "rgba(0,0,0,0.3)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  opacity: 0,
  transition: "opacity 0.2s ease",
}));

const ImageUpload = ({
  name,
  control,
  multiple = false,
  initialImage = [],
  label,
  required,
  accept,
  error = null,
}) => {

const theme = useTheme();
const themeMode =theme.themeMode

  const {
    field: { value, onChange },
  } = useController({
    name,
    control,
    defaultValue: multiple ? [] : null,
  });

  const [previews, setPreviews] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef();

  // derive data URL
  const deriveUrl = (item) => {
    if (!item) return null;
    if (item instanceof File) return URL.createObjectURL(item);
    if (typeof item === "string") return item;
    if (item.attachments) {
      const ext = item.fileName.split(".").pop().toLowerCase();
      const mime =
        ext === "png" ? "image/png" : ext.match(/jpe?g/) ? "image/jpeg" : null;
      return mime ? `data:${mime};base64,${item.attachments}` : null;
    }
    return null;
  };

  // update previews whenever initialImage prop changes
  useEffect(() => {
    const items = Array.isArray(initialImage) ? initialImage : [initialImage];
    if (!items.length) {
      setPreviews([]);
     // onChange(multiple ? [] : null);
      return;
    }
    const urls = items.map(deriveUrl).filter(Boolean);
    setPreviews(urls);

    onChange(multiple ? items : items[0]);
  }, [initialImage]);

  const handleFiles = (files) => {
    const list = Array.from(files);
    const urls = list.map((file) => URL.createObjectURL(file));
    if (multiple) {
      const mergedItems = Array.isArray(value) ? [...value, ...list] : list;
      onChange(mergedItems);
      setPreviews((prev) => [...prev, ...urls]);
    } else {
      onChange(list[0]);
      setPreviews(urls);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFiles(e.dataTransfer.files);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const onInputChange = (e) => handleFiles(e.target.files);

  const removeImage = (idx) => {
    const updatedPreviews = previews.filter((_, i) => i !== idx);
    setPreviews(updatedPreviews);
    if (multiple) {
      const updatedValue = Array.isArray(value)
        ? value.filter((_, i) => i !== idx)
        : [];
      onChange(updatedValue);
    } else {
      onChange(null);
    }
  };

  return (
    <Box>
      {label && (
        <span className="upload-label" style={{ marginBottom: "8px", color: themeMode === "dark" ? "#f6f6f6" : ""}}>
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </span>
      )}
      {/* Dropzone */}
      <DropzoneBox
        isdisabled={true ? 1 : 0}
        isdragover={isDragOver ? 1 : 0}
        single={!multiple}
        onDrop={true ? null : handleDrop}
        onDragOver={true ? null : handleDragOver}
        onDragLeave={true ? null : handleDragLeave}
        onClick={() => {
          if (!true) inputRef.current.click();
        }}
      >
        {!multiple && previews.length === 1 ? (
          // Single preview replaces the drop area when an image is present
          <PreviewBox single>
            <Box
              component="img"
              src={previews[0]}
              alt="selected"
              sx={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <Overlay className="overlay">
              <Tooltip title="Remove image">
                {!true && (
                  <IconButton onClick={() => removeImage(0)}>
                    <CloseIcon />
                  </IconButton>
                )}
              </Tooltip>
            </Overlay>
          </PreviewBox>
        ) : (
          <Stack direction="column" alignItems="center" spacing={1}>
            <CloudUploadIcon
              fontSize="large"
              color={error ? "error" : "primary"}
            />
            <Typography
              variant="body2"
              color={error ? "error" : "textSecondary"}
            >
              {multiple
                ? "Drag & drop, or click to upload multiple images"
                : "Drag & drop, or click to upload an image"}
            </Typography>
            {previews.length > 0 && (
              <Typography variant="caption" color="textSecondary">
                {previews.length} image{previews.length > 1 ? "s" : ""} selected
              </Typography>
            )}
          </Stack>
        )}
        {!true && (
          <input
            id={`${name}-input`}
            type="file"
            accept={accept || "image/png, image/jpeg, image/jpg"}
            style={{ display: "none" }}
            multiple={multiple}
            ref={(el) => {
              inputRef.current = el;
              if (el) el.onchange = onInputChange;
            }}
          />
        )}
      </DropzoneBox>

      {/* Validation Error */}
      {error && (
        <Typography variant="caption" color="error" sx={{ mt: 0.5 }}>
          {error.message}
        </Typography>
      )}

      {/* Multiple previews */}
      {multiple && (
        <Grid2
          container
          spacing={1}
          wrap="nowrap"
          sx={{
            mt: 2,
            overflowX: "auto",
            maxHeight: 150,
          }}
        >
          {previews.map((src, idx) => (
            <Grid2 item key={idx} sx={{ flex: "0 0 auto" }}>
              <PreviewBox
                sx={{
                  width: 100,
                  height: 100,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 1,
                  border: "1px solid #ccc",
                }}
              >
                <Box
                  component="img"
                  src={src}
                  alt={`upload-${idx}`}
                  sx={{
                    width: 100,
                    height: 100,
                    objectFit: "cover",
                    borderRadius: 1,
                    border: "1px solid #ccc",
                  }}
                />
                <Overlay className="overlay">
                  <Tooltip title="Remove image">
                    {!true && (
                      <IconButton onClick={() => removeImage(idx)}>
                        <CloseIcon />
                      </IconButton>
                    )}
                  </Tooltip>
                </Overlay>
              </PreviewBox>
            </Grid2>
          ))}
        </Grid2>
      )}
    </Box>
  );
};

ImageUpload.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  multiple: PropTypes.bool,
  initialImage: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.string, PropTypes.object])
    ),
    PropTypes.string,
    PropTypes.object,
  ]),
  label: PropTypes.string,
  required: PropTypes.bool,
  accept: PropTypes.string,
  error: PropTypes.object,
};

export default ImageUpload;
