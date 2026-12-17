import { TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";

export default function InputTextareaField({
  name,
  control,
  label,
  placeholder,
  error,
  rules = {},
  required = false,
  rows = 4,
}) {
  return (

    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <TextField
          {...field}
          label={
            <span>
              {label}
              {required && <span style={{ color: "red" }}> *</span>}
            </span>
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
          placeholder={placeholder}
          multiline
          rows={rows}
          fullWidth
          disabled={true}
          size="small"
          sx={{ marginBottom: "30px" }}
          error={!!error}
          helperText={error ? error.message : ""}

        />
      )}
    />
  );
}

InputTextareaField.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  error: PropTypes.object,
  rules: PropTypes.object,
  required: PropTypes.bool,
  rows: PropTypes.number,
};