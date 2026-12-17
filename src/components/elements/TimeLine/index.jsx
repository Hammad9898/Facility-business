/* eslint-disable react/no-deprecated */
import { Typography } from "@mui/material";
import fileInput from "../../../assets/images/file-input.svg";
import { useTheme } from "../../../context/theme";
import { getStatusStyles } from "../../../helper/getStatusStyle";
import "./index.css";

const Timeline = ({ data }) => {
  const { date, name, role, message, status } = data;
  const { themeMode } = useTheme();
  const styles = getStatusStyles(status);
  return (
    <div className={`d-flex gap-2 ${data.length != 0 && "mb-3"}`}>
      {/* Left side with icon + line */}
      <div className="d-flex flex-column gap-2 align-items-center justify-center">
        <div className="icon-circle">
          <img src={fileInput} alt="file-input" />
        </div>
        <div className="vertical-line"></div>
      </div>
      {/* Right side */}
      <div className="d-flex flex-column gap-2">
        <Typography variant="body2" fontWeight={500} sx={{ lineHeight: 3 }}>
          {date}
        </Typography>
        <div
          className="d-flex flex-column"
          style={{ paddingTop: "15px", paddingBottom: "15px" }}
        >
          <Typography variant="body2" fontWeight={500} lineHeight={1.5}>
            {name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ marginBottom: "8px !important" }}
          >
            {role}
          </Typography>
          <Typography variant="body2" fontWeight={400} lineHeight={1.5}>
            {message}
          </Typography>
          <span
            className="status"
            style={{ ...styles, width: "fit-content", borderRadius: "8px" }}
          >
            {status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
