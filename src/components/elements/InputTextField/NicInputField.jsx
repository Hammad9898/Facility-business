import { TextField } from "@mui/material";
import PropTypes from "prop-types";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import { useTheme } from "../../../context/theme";

export default function NicInputField({
  name,
  control,
  label,
  placeholder = "00000-0000000-0",
  error,
  rules = {},
  required = false,
  disable = false,
  sx = {},
  defaultValues = "",
}) {
  const theme = useTheme();
  const themeMode = theme.themeMode

  // Function to format NIC number
  const formatNicNumber = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, "");

    // Apply formatting: xxxxx-xxxxxxx-x
    let formatted = "";
    if (digits.length > 0) {
      formatted = digits.substring(0, 5);
      if (digits.length > 5) {
        formatted += "-" + digits.substring(5, 12);
        if (digits.length > 12) {
          formatted += "-" + digits.substring(12, 13);
        }
      }
    }

    return formatted;
  };

  // Function to get raw value (digits only)
  const getRawValue = (formattedValue) => {
    return formattedValue.replace(/\D/g, "");
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <TextField
          variant="outlined"
          {...field}
          label={
            label ? (
              <span>
                {label} {required && <span style={{ color: "red" }}>*</span>}
              </span>
            ) : undefined
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
          type="text"
          disabled={disable || true}
          placeholder={placeholder}
          value={formatNicNumber(field.value || defaultValues)}
          onChange={(e) => {
            const formattedValue = formatNicNumber(e.target.value);
            // Only allow up to 13 digits (5 + 7 + 1)
            if (getRawValue(formattedValue).length <= 13) {
              field.onChange(formattedValue);
            }
          }}
          fullWidth
          size="small"
          sx={{ marginBottom: "30px",   backgroundColor: themeMode === "light" ? "white" : "#E5F2FF05", ...sx }}
          
          error={!!error}
          helperText={error ? error.message : ""}
          inputProps={{
            maxLength: 15, // 13 digits + 2 hyphens
          }}
        />
      )}
    />
  );
}

NicInputField.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  error: PropTypes.object,
  rules: PropTypes.object,
  required: PropTypes.bool,
  disable: PropTypes.bool,
  sx: PropTypes.object,
  defaultValues: PropTypes.string,
};
