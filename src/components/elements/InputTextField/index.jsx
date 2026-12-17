import { TextField } from "@mui/material";
import PropTypes from "prop-types";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import {useTheme} from '../../../context/theme'

export default function InputTextField({
  name,
  control,
  label,
  placeholder,
  error,
  rules = {},
  required = false,
  disable = true,
  sx = {},
  defaultValues = "",
  type = "text",
}) {

  const theme = useTheme();
  const themeMode = theme.themeMode;
  console.log(disable, "disabled")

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
          type={type}
          disabled={disable}
          placeholder={placeholder}
          value={field.value || defaultValues}
          fullWidth
          size="small"
          sx={{ marginBottom: "30px", backgroundColor: themeMode === "light" ? "white" : "#E5F2FF05", ...sx }}
          error={!!error}
          helperText={error ? error.message : ""}
        />
      )}
    />
  );
}
InputTextField.propTypes = {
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
  type: PropTypes.string,
};
