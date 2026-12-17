import {
  FormControl,
  OutlinedInput,
  InputAdornment,
  IconButton,
} from "@mui/material";
import PropTypes from "prop-types";

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search",
  themeMode = "light",
}) => {
  return (
    <FormControl fullWidth className="dashboard-filter dashboard-filter--search">
      <OutlinedInput
        className="dashboard-filter__control"
        startAdornment={
          <InputAdornment position="start">
            <IconButton edge="start" disableRipple tabIndex={-1}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                  stroke={themeMode === "dark" ? "white" : "#1E1E1E"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </IconButton>
          </InputAdornment>
        }
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        sx={{
          height: 54,
          borderRadius: "10px",
          backgroundColor: themeMode === "light" ? "#ffffff" : "inherit",
        }}
      />
    </FormControl>
  );
};

SearchInput.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  themeMode: PropTypes.string,
};

export default SearchInput;
