// SingleSelect.jsx
import React from "react";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import PropTypes from "prop-types";

/**
 * Re-usable single-value Select built on MUI v5.
 *
 * Props
 * ─────────────────────────
 * label       – floating label text
 * options     – array of strings OR [{label,value}] objects
 * value       – the selected value
 * onChange    – (newValue)=>void  ← parent handler
 * width       – CSS length / number for Box minWidth (default 120)
 * fullWidth   – boolean → make FormControl fullWidth
 */
const SingleSelect = ({
  label = "Select",
  options = [],
  value = "",
  onChange,
  width = 120,
  fullWidth = false,
}) => {
  /* normalize options -> [{label,value}] */
  const normalized = options.map((o) =>
    typeof o === "string" ? { label: o, value: o } : o
  );

  return (
    <Box sx={{ minWidth: width }}>
      <FormControl fullWidth={fullWidth} size="small">
        <InputLabel>{label}</InputLabel>

        <Select
          value={value}
          label={label}
          onChange={(e) => onChange(e.target.value)}
        >
          {normalized.map(({ label: txt, value: val }) => (
            <MenuItem key={val} value={val}>
              {txt}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

SingleSelect.propTypes = {
  label: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.any.isRequired,
      }),
    ])
  ).isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  fullWidth: PropTypes.bool,
};

export default SingleSelect;
