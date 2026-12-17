import {
  DescriptionOutlined,
  DownloadOutlined,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Tab,
  Tabs,
  TextField,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import "./index.css";

const InfoItem = ({ label, value }) => (
  <div className="facility-workflow-dialog__info-item">
    <span>{label}</span>
    <strong>{value || "-"}</strong>
  </div>
);

InfoItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default function FacilityWorkflowDialog({
  open,
  onClose,
  application,
  menuTitle,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [remarks, setRemarks] = useState("");
  const [status, setStatus] = useState("");
  const [showSubmittedMessage, setShowSubmittedMessage] = useState(false);

  useEffect(() => {
    if (open) {
      setActiveTab(0);
      setRemarks("");
      setStatus("");
      setShowSubmittedMessage(false);
    }
  }, [open, application?.id]);

  if (!application) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      className="facility-workflow-dialog"
    >
      <DialogTitle className="facility-workflow-dialog__header">
        <div>
          <span>Facility workflow</span>
          <h2>{menuTitle}</h2>
          <p>{application.applicationNumber} - {application.companyName}</p>
        </div>
        <IconButton aria-label="Close" onClick={onClose}>
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>

      <Box className="facility-workflow-dialog__tabs">
        <Tabs
          value={activeTab}
          onChange={(_event, nextTab) => setActiveTab(nextTab)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Application Information" />
          <Tab label="Documents" />
          <Tab label="Workflow" />
        </Tabs>
      </Box>

      <DialogContent className="facility-workflow-dialog__content">
        {activeTab === 0 && (
          <section>
            <div className="facility-workflow-dialog__section-heading">
              <div>
                <span>Application overview</span>
                <h3>Applicant information</h3>
              </div>
              <span className="facility-workflow-dialog__status">
                {application.status}
              </span>
            </div>
            <div className="facility-workflow-dialog__info-grid">
              <InfoItem label="Application Number" value={application.applicationNumber} />
              <InfoItem label="Applicant Name" value={application.applicantName} />
              <InfoItem label="Company Name" value={application.companyName} />
              <InfoItem label="Application Type" value={application.applicationType} />
              <InfoItem label="Zone" value={application.zone} />
              <InfoItem label="Submitted On" value={application.submissionDate} />
              <InfoItem label="Contact Number" value={application.contactNumber} />
              <InfoItem label="Email Address" value={application.email} />
            </div>
          </section>
        )}

        {activeTab === 1 && (
          <section>
            <div className="facility-workflow-dialog__section-heading">
              <div>
                <span>Supporting record</span>
                <h3>Application documents</h3>
              </div>
            </div>
            <div className="facility-workflow-dialog__documents-table-wrap">
              <table className="facility-workflow-dialog__documents-table">
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>File Name</th>
                    <th>Size</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {application.documents.map((document) => (
                    <tr key={document.id}>
                      <td>
                        <div className="facility-workflow-dialog__document-name">
                          <span className="facility-workflow-dialog__document-icon">
                            <DescriptionOutlined />
                          </span>
                          <strong>{document.name}</strong>
                        </div>
                      </td>
                      <td>{document.fileName}</td>
                      <td>{document.size}</td>
                      <td>
                        <span className="facility-workflow-dialog__document-status">
                          {document.status}
                        </span>
                      </td>
                      <td>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<DownloadOutlined />}
                          onClick={() => {}}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 2 && (
          <section className="facility-workflow-dialog__workflow">
            <div className="facility-workflow-dialog__workflow-form">
              <div className="facility-workflow-dialog__column-heading">
                <span>Decision</span>
                <h3>Workflow action</h3>
              </div>
              <TextField
                label="Remarks"
                placeholder="Type remarks..."
                value={remarks}
                onChange={(event) => setRemarks(event.target.value)}
                multiline
                minRows={7}
                fullWidth
                required
                helperText={`${remarks.length}/500 characters`}
                inputProps={{ maxLength: 500 }}
              />
              <FormControl fullWidth required>
                <InputLabel id="facility-workflow-status-label">Status</InputLabel>
                <Select
                  labelId="facility-workflow-status-label"
                  label="Status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                >
                  <MenuItem value="Approved">Approved</MenuItem>
                  <MenuItem value="Forwarded">Forwarded</MenuItem>
                  <MenuItem value="Clarification Required">Clarification Required</MenuItem>
                  <MenuItem value="Rejected">Rejected</MenuItem>
                </Select>
              </FormControl>
              <p className="facility-workflow-dialog__form-hint">
                Service-specific form fields will be added here when their
                requirements are provided.
              </p>
            </div>

            <div className="facility-workflow-dialog__note-sheet">
              <div className="facility-workflow-dialog__column-heading">
                <span>Internal record</span>
                <h3>Note Sheet</h3>
              </div>
              <div className="facility-workflow-dialog__note-card">
                <strong>Application received</strong>
                <small>Facility Helpdesk - 25 Nov 2026, 10:30 AM</small>
                <p>Application documents received and forwarded for review.</p>
              </div>
              <div className="facility-workflow-dialog__note-card">
                <strong>Initial review</strong>
                <small>Assistant Manager - 25 Nov 2026, 02:15 PM</small>
                <p>Documents checked. Application is ready for departmental action.</p>
              </div>
            </div>

            <div className="facility-workflow-dialog__timeline">
              <div className="facility-workflow-dialog__column-heading">
                <span>Progress</span>
                <h3>Timeline</h3>
              </div>
              {[
                ["Application Submitted", "Investor Portal", "24 Nov 2026, 09:45 AM"],
                ["Assigned to Facility", "System", "24 Nov 2026, 10:10 AM"],
                ["Under Review", "Assistant Manager", "25 Nov 2026, 02:15 PM"],
              ].map(([title, owner, date], index) => (
                <div className="facility-workflow-dialog__timeline-item" key={title}>
                  <span className={index === 2 ? "is-current" : ""} />
                  <div>
                    <strong>{title}</strong>
                    <small>{owner}</small>
                    <p>{date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </DialogContent>

      <DialogActions className="facility-workflow-dialog__actions">
        <Button variant="outlined" onClick={onClose}>Close</Button>
        {activeTab < 2 && (
          <Button variant="contained" onClick={() => setActiveTab((tab) => tab + 1)}>
            Next
          </Button>
        )}
        {activeTab === 2 && (
          <Button
            variant="contained"
            disabled={!remarks.trim() || !status}
            onClick={() => setShowSubmittedMessage(true)}
          >
            Submit
          </Button>
        )}
      </DialogActions>
      <Snackbar
        open={showSubmittedMessage}
        autoHideDuration={3000}
        onClose={() => setShowSubmittedMessage(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Mock workflow submitted successfully.
        </Alert>
      </Snackbar>
    </Dialog>
  );
}

FacilityWorkflowDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  menuTitle: PropTypes.string.isRequired,
  application: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    applicationNumber: PropTypes.string,
    applicantName: PropTypes.string,
    companyName: PropTypes.string,
    applicationType: PropTypes.string,
    zone: PropTypes.string,
    submissionDate: PropTypes.string,
    contactNumber: PropTypes.string,
    email: PropTypes.string,
    status: PropTypes.string,
    documents: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        name: PropTypes.string.isRequired,
        fileName: PropTypes.string.isRequired,
        size: PropTypes.string.isRequired,
        status: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }),
};
