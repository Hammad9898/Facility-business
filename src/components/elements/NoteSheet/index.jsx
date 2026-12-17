import { Typography } from "@mui/material";
import PropTypes from "prop-types";
import "./index.css";

const NoteSheet = ({ ParaTitle, MessageTo, date, description, time }) => (
  <article className="note-sheet-card">
    <Typography variant="body1" className="note-sheet-card__title">
      {ParaTitle}
    </Typography>

    {(MessageTo || date) && (
      <div className="note-sheet-card__meta">
        {MessageTo && (
          <Typography className="workflow-date">{MessageTo}</Typography>
        )}
        {date && (
          <Typography className="workflow-date">
            Date: {date} {time}
          </Typography>
        )}
      </div>
    )}

    {description && (
      <Typography className="workflow-paragraph note-sheet-card__description">
        {description}
      </Typography>
    )}
  </article>
);

NoteSheet.propTypes = {
  ParaTitle: PropTypes.string.isRequired,
  MessageTo: PropTypes.string,
  date: PropTypes.string,
  description: PropTypes.string,
  time: PropTypes.string,
};

export default NoteSheet;
