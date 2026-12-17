import {
  FormControl,
  FormHelperText,
  MenuItem,
  Select
} from "@mui/material";
import PropTypes from "prop-types";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";

const StyledSelectField = ({
  name,
  control,
  label,
  options = [],
  placeholder = "Select...",
  error,
  rules = {},
  sx = {},
  required = false,
  disable = false,
}) => {
  return (
    <div
      className="file-uploader"
      style={{
        display: "flex",
        flexDirection: "column",
        marginBottom: "16px",
      }}
    >
      <span style={{ fontSize: "16px", fontWeight: 500, marginBottom: "8px" }}>
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </span>
      <FormControl
        fullWidth
        error={!!error}
        disabled={disable || true}
        sx={{
          backgroundColor: "#f8f8f8",
          mb: "23px",
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            fontWeight: 500,
            fontSize: "16px",
            color: "#000",
            px: 2,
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
          "& .MuiSelect-select": {
            padding: "0 !important",
            height: "100%",
            display: "flex",
            alignItems: "center",
          },
          ...sx,
        }}
      >
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => (
            <Select
              {...field}
              displayEmpty
              size="small"
              notched
              renderValue={(selected) => {
                if (!selected) {
                  return <span style={{ color: "#aaa" }}>{placeholder}</span>;
                }
                const selectedOption = options.find(
                  (opt) => opt.value === selected
                );
                return selectedOption?.label || "";
              }}
            >
              <MenuItem value="" disabled>
                {placeholder}
              </MenuItem>
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          )}
        />

        {error && <FormHelperText>{error.message}</FormHelperText>}
      </FormControl>
    </div>
  );
};

StyledSelectField.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  placeholder: PropTypes.string,
  error: PropTypes.object,
  rules: PropTypes.object,
  sx: PropTypes.object,
  required: PropTypes.bool,
  disable: PropTypes.bool,
};
export default StyledSelectField;
