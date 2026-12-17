import { TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import {useTheme} from '../../../context/theme'


const StyledTextField = ({
  name,
  control,
  label,
  value,
  error,
  placeholder,
  required = false,
  disabled = false,
  rules = {},
  sx = {},
  type = "text",
}) => {
  const theme = useTheme();
  const themeMode = theme.themeMode;
  return (
    <div
      className="file-uploader"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        marginBottom: "16px",

      }}
    >
      <span style={{ fontSize: "16px", fontWeight: 500, marginBottom: "8px" }}>
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </span>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <TextField
            {...field}
            value={value ?? field.value}
            type={type}
            placeholder={placeholder}
            variant="outlined"
            fullWidth
            size="small"
            disabled={disabled || true}
            error={!!error}
            helperText={error?.message}
            InputLabelProps={{ shrink: true }}
            sx={{
              backgroundColor: themeMode === "dark" ? "#E5F2FF05": "#ffffff",
              marginBottom: "23px",
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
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
              ...sx,
            }}
          />
        )}
      />
    </div>
  );
};

StyledTextField.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
  error: PropTypes.object,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  rules: PropTypes.object,
  sx: PropTypes.object,
  type: PropTypes.string,
};
export default StyledTextField;
