import Autocomplete from "@mui/material/Autocomplete";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import PropTypes from "prop-types";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";

const MultiSelectAutocomplete = ({
  name,
  label,
  control,
  options,
  disabled = false,
  loading = false,
  required = false,
  error = null,
  onInputChange: externalInputChange,
  sx = {},
}) => {
  const [inputValue, setInputValue] = useState("");
  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: required ? `${label} is required` : false }}
      render={({ field: { onChange, value, ref } }) => {
        const selectedOptions = value || [];
        return (
          <Autocomplete
            multiple
            options={options}
            getOptionLabel={(opt) => opt.label || ""}
            isOptionEqualToValue={(opt, val) => opt.value === val.value}
            value={selectedOptions}
            getOptionDisabled={(opt) => opt.disabled}
            onChange={(_, data) => onChange(data)}
            loading={loading}
            disabled={loading || true || disabled}
            filterSelectedOptions
            inputValue={inputValue}
            onInputChange={(event, newInputValue, reason) => {
              setInputValue(newInputValue);
              if (externalInputChange && reason === "input") {
                externalInputChange(event, newInputValue, reason);
              }
            }}
            clearOnBlur={false}
            clearOnEscape={false}
            selectOnFocus={false}
            handleHomeEndKeys
            renderTags={(tags, getTagProps) =>
              tags.map((option, idx) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  size="small"
                  {...getTagProps({ index: idx })}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                variant="outlined"
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
                {...params}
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
                inputRef={ref}
                error={!!error}
                size="small"
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1,
                    backgroundColor: "transparent",
                  },
                  ...sx,
                }}
                helperText={error ? error.message : ""}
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
};

MultiSelectAutocomplete.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.any.isRequired,
    })
  ).isRequired,
  loading: PropTypes.bool,
  required: PropTypes.bool,
  error: PropTypes.object,
  onInputChange: PropTypes.func,
  sx: PropTypes.object,
  disabled: PropTypes.bool,
};

MultiSelectAutocomplete.defaultProps = {
  loading: false,
  required: false,
  error: null,
  onInputChange: undefined,
};

export default MultiSelectAutocomplete;
