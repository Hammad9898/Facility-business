import React, { useState } from "react";
import { TextField, IconButton, InputAdornment } from "@mui/material";
import { Controller } from "react-hook-form";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function InputPasswordField({
  name,
  control,
  label,
  placeholder,
  error,
  type,
  rules = {},
  required = false,
  sx = {},
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === "password";

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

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
              {label} {required && <span style={{ color: "red" }}>*</span>}
            </span>
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
          placeholder={placeholder}
          fullWidth
          size="small"
          sx={{
            marginBottom: "23px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "1px",
              backgroundColor: "transparent",
            },
            "& .MuiInputBase-input": {
              // padding: "10px 12px",
              lineHeight: "56px",
            },
            ...sx,
          }}
          error={!!error}
          type={isPasswordField && !showPassword ? "password" : "text"}
          helperText={error ? error.message : ""}
          InputProps={{
            endAdornment: isPasswordField && (
              <InputAdornment position="end">
                <IconButton
                  onClick={togglePasswordVisibility}
                  edge="end"
                  aria-label="toggle password visibility"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );
}
