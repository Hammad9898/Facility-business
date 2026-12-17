import { TextField, MenuItem } from "@mui/material";
import PropTypes from "prop-types";

const SelectInput = ({
  value,
  onChange,
  options = [],
  placeholder = "Select",
  themeMode = "light",
  IconComponent,
}) => {
  return (
    <TextField
      className="dashboard-filter dashboard-filter--select"
      select
      fullWidth
      value={value}
      onChange={onChange}
      variant="outlined"
      SelectProps={{ IconComponent }}
      sx={{
        "& .MuiOutlinedInput-root": {
          height: 54,
          borderRadius: "10px",
          backgroundColor: themeMode === "light" ? "#ffffff" : "inherit",
        },
      }}
    >
      <MenuItem value="">{placeholder}</MenuItem>
      {options.map((opt, idx) => (
        <MenuItem key={idx} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

SelectInput.propTypes = {
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  placeholder: PropTypes.string,
  themeMode: PropTypes.string,
  IconComponent: PropTypes.elementType,
};

export default SelectInput;
