import { Check } from "@mui/icons-material";
import PropTypes from "prop-types";
const AlphabetStepIcon = ({ active, completed, icon }) => {
  const index = typeof icon === "number" ? icon - 1 : 0;
  const alphabet = String.fromCharCode(65 + index);

  return (
    <div
      className="alphabet-step-icon"
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        backgroundColor: active || completed ? "#23408E" : "#00000061",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontFamily: "var(--bold-font)",
      }}
    >
      {completed ? <Check fontSize="medium" /> : alphabet}
    </div>
  );
};
AlphabetStepIcon.propTypes = {
  active: PropTypes.bool,
  completed: PropTypes.bool,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
export default AlphabetStepIcon;
