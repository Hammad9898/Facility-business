import React from "react";
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
} from "@mui/material";
import { Controller } from "react-hook-form";

export default function InputCheckboxField({
  name,
  control,
  label,
  error,
  rules = {},
  required = false,
}) {
  return (
    <FormControl
      component="fieldset"
      error={!!error}
      sx={{ marginBottom: "20px" }}
    >
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <FormControlLabel
            control={<Checkbox {...field} checked={!!field.value} />}
            label={
              <span>
                {label}
                {required && <span style={{ color: "red" }}> *</span>}
              </span>
            }
          />
        )}
      />
      {error && <FormHelperText>{error.message}</FormHelperText>}
    </FormControl>
  );
}
