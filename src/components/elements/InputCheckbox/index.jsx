// InputCheckbox.js
import { Checkbox, FormControlLabel, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import { Col } from "reactstrap";
import PropTypes from "prop-types";

const InputCheckbox = ({
  name,
  control,
  label,
  options,
  required = false,
  errors,
}) => {
  return (
    <Col lg={12}>
      <div className="d-flex" style={{ flexDirection: "column" }}>
        <span className="type-activity">
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </span>
        {options.map((option) => (
          <Controller
            key={option.value}
            name={`${name}.${option.value}`}
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value || false}
                    onChange={(e) => field.onChange(e.target.checked)}
                    disabled={true}
                  />
                }
                label={option.label}
              />
            )}
          />
        ))}
        {errors && (
          <Typography variant="caption" color="error" sx={{ mt: 1 }}>
            {errors.message || "At least one option must be selected"}
          </Typography>
        )}
      </div>
    </Col>
  );
};

InputCheckbox.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  required: PropTypes.bool,
  errors: PropTypes.object,
};
export default InputCheckbox;
