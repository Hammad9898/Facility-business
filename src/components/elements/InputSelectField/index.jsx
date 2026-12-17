import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import { useTheme } from '../../../context/theme'

export default function InputSelectField({
  name,
  control,
  label,
  options = [],
  placeholder = "Select…",
  error,
  rules = {},
  sx = {},
  required = false,
  onInputChange,
  disabled = true,
  loading = false,
}) {
  const [inputValue, setInputValue] = useState("");
  const theme = useTheme();
  const themeMode = theme.themeMode;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, onBlur, value, ref } }) => {
        const selectedOption =
          options.find((opt) => opt.value === value) || null;

        return (
          <Autocomplete
            disabled={disabled}
            options={options}
            getOptionLabel={(option) => option.label || ""}
            isOptionEqualToValue={(option, val) => option?.value === val?.value}
            value={selectedOption}
            inputValue={inputValue}
            loading={loading}
            loadingText="Loading…"
            onInputChange={(event, newInputValue, reason) => {
              setInputValue(newInputValue);

              // Prevent API call on backspace or delete keypress
              if (
                reason === "input" &&
                newInputValue &&
                event.nativeEvent.inputType !== "deleteContentBackward"
              ) {
                // Trigger the API call only if the user is typing and not pressing backspace
                if (onInputChange) {
                  onInputChange(event, newInputValue, reason);
                }
              }

              // If the input is cleared entirely, trigger a reset
              if (newInputValue === "") {
                onChange("");
              }
            }}
            onChange={(_, data) => {
              const label = data?.label || "";
              setInputValue(label); // 👈 sync label with input
              onChange(data?.value || "");
            }}
            clearOnBlur={false}
            renderInput={(params) => (
              <TextField
                {...params}
                inputRef={ref}
                onBlur={onBlur}
                variant="outlined"
                size="small"
                label={
                  required ? (
                    <>
                      {label}
                      <span style={{ color: "red" }}> *</span>
                    </>
                  ) : (
                    label
                  )
                }
                placeholder={placeholder}
                error={!!error}
                helperText={error?.message}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1,
                    backgroundColor: themeMode === "light" ? "white" : "#E5F2FF05",

                  },
                  ...sx,
                }}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
          />
        );
      }}
    />
  );
}
