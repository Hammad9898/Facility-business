import { ErrorOutline } from "@mui/icons-material";
import {
  Autocomplete,
  Box,
  FormControl,
  TextField,
  Tooltip,
} from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
export default function InputSelectFieldLOV({
  name,
  control,
  label,
  options = [],
  placeholder = "Select...",
  error,
  rules = {},
  sx = {},
  labelStype = true,
  required = false,
  onInputChange,
  disable = false,
  multiple = false,
  isLoading = false,
}) {
  const [inputValue, setInputValue] = React.useState("");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        marginBottom: "16px",
      }}
    >
      {labelStype && (
        <span
          style={{ fontSize: "16px", fontWeight: 500, marginBottom: "8px" }}
        >
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </span>
      )}
      <FormControl
        sx={{
          backgroundColor: "#F8F8F8",
          mb: "23px",
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            height: "48px",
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
        /* your form control props */
      >
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => (
            <Box display="flex" alignItems="center">
              <Autocomplete
                sx={{
                  width: "-webkit-fill-available",
                }}
                multiple={multiple}
                freeSolo={multiple}
                filterSelectedOptions={multiple}
                disableClearable={!multiple}
                disabled={disable || true}
                loading={isLoading}
                options={options}
                getOptionLabel={(option) => option.label || ""}
                isOptionEqualToValue={(option, value) =>
                  option.value === value?.value
                }
                value={
                  multiple
                    ? options.filter((opt) => field.value?.includes(opt.value))
                    : options.find((opt) => opt.value === field.value) || null
                }
                onChange={(_, data) => {
                  if (multiple) {
                    const values = data.map((item) => item.value);
                    field.onChange(values);
                  } else {
                    field.onChange(data?.value || "");
                  }
                }}
                inputValue={inputValue}
                onInputChange={(event, newInputValue, reason) => {
                  setInputValue(newInputValue);
                  if (onInputChange)
                    onInputChange(event, newInputValue, reason);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    label={
                      labelStype ? undefined : required ? (
                        <>
                          {label}
                          <span style={{ color: "red" }}> *</span>
                        </>
                      ) : (
                        label
                      )
                    }
                    size="small"
                    placeholder={placeholder}
                    error={!!error}
                    helperText={null}
                  />
                )}
              />
              {labelStype ? <></>:
               error && (
                <Tooltip title={error?.message || ""} arrow>
                  <ErrorOutline color="error" sx={{ ml: 1 }} />
                </Tooltip>
              )}
            </Box>
          )}
        />
      </FormControl>
    </div>
  );
}

InputSelectFieldLOV.propTypes = {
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
  labelStype: PropTypes.bool,
  required: PropTypes.bool,
  onInputChange: PropTypes.func,
  disable: PropTypes.bool,
  multiple: PropTypes.bool,
  isLoading: PropTypes.bool,
};
