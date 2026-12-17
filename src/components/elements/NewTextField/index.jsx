import { TextField, InputAdornment, Tooltip } from "@mui/material";
import { Controller } from "react-hook-form";
import ErrorOutline from "@mui/icons-material/ErrorOutline";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import {useTheme} from '../../../context/theme'


const NewTextField = ({
  control,
  name,
  label,
  type = "text",
  required = false,
  disabled = false,
  error,
  InputProps = {},
  sx = {},
  ...props
}) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          label={label}
          type={type}
          required={required}
          disabled={disabled || true}
          fullWidth
          size="small"
          sx={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" :  "white", ...sx }}
          error={!!error}
          helperText={null} // Hide helperText to show error only in tooltip
          InputProps={{
            endAdornment: error ? (
              <InputAdornment position="end">
                <Tooltip title={error?.message || ""} arrow>
                  <ErrorOutline color="error" sx={{ fontSize: 20 }} />
                </Tooltip>
              </InputAdornment>
            ) : null,
            ...InputProps,
          }}
          onChange={(e) =>
            field.onChange(type === "number" ? e.target.value : e.target.value)
          }
          {...props}
        />
      )}
    />
  );
};

NewTextField.propTypes = {
  control: PropTypes.object.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  type: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.object,
  InputProps: PropTypes.object,
  sx: PropTypes.object,
};
export default NewTextField;
