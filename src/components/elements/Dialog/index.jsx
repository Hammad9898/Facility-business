import PropTypes from "prop-types";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import {
  Backdrop,
  Box,
  CircularProgress,
  IconButton,
  Typography,
} from "@mui/material";
import UIButton from "../button";
import { Close } from "@mui/icons-material";
import DialogCloseButton from "../DialogCloseButton";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import  {useTheme} from '../../../context/theme'

const handleClose = (event, reason) => {
  if (preventCloseWhenApiIsHitting || loading) return;
  // Prevent closing on outside click or ESC
  if (reason === "backdropClick" || reason === "escapeKeyDown") return;
  onClose?.(event, reason); // Call the real onClose if allowed
};

const UIDialog = ({
  isopen,
  maxWidth,
  open,
  setOpen,
  subtitle = "",
  date = "",
  onClose = null,
  dialogTitle = "",
  dialogSubHeading = "",
  dialogMessage = "So you want to perform this action ?",
  dialogActionText = "Okay",
  isLoading = false,
  showCloseIcon = true,
  children,
  actions,
  preventCloseWhenApiIsHitting,
  loading = false,
    hideOverflow,
  ...otherProps

}) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;
  console.log("Theme Mode:xx", themeMode);

  const closeIcon = showCloseIcon && (
    <Box display="flex" justifyContent="flex-end" sx={{ p: "0.5rem" }}>
      <IconButton
        onClick={preventCloseWhenApiIsHitting || loading ? () => {} : onClose}
      >
        <Close />
      </IconButton>
    </Box>
  );
  if (children) {
    return (
      <Dialog
        open={isopen}
        onClose={handleClose}
        // onClose={preventCloseWhenApiIsHitting || loading ? () => {} : onClose}
        fullWidth
        maxWidth={maxWidth}
        sx={{
          "& .MuiDialog-paper": {
            overflow: "visible",
            minHeight: "400px",
            borderRadius: "16px",
          },
        }}
        closeAfterTransition={false}
        {...otherProps}
      >
        <Backdrop open={loading} sx={{ position: "absolute", zIndex: 15000 }}>
          <CircularProgress />
        </Backdrop>
        <Box
          display="flex"
          justifyContent="flex-start"
          position="relative"
          sx={{ backgroundColor: themeMode === "dark" ? "" : "#F6F6F6" , borderRadius: "16px" }}
        >
          <Box display="flex" justifyContent="space-between" width="100%">
            {dialogTitle && (
              <DialogTitle
                fontWeight={600}
                // fontSize='1.5rem'
                id="responsive-dialog-title"
                display="flex"
                justifyContent="center"
                flexDirection="column"
                alignItems="center"
                color={ themeMode === "dark" ? "#F6F6F6":  "#000000"}
      
              >
                {dialogTitle}
                {dialogSubHeading && (
                  <Typography>{dialogSubHeading}</Typography>
                )}
              </DialogTitle>
            )}

            <Box
              sx={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2rem",
                height: "2rem",
                marginTop: "5px",
                padding: "24px",
              }}
              onClick={
                preventCloseWhenApiIsHitting || loading ? () => {} : onClose
              }
            >
              <HighlightOffIcon sx={{ fontSize: "2rem", color: themeMode === "light" ? "#000000": "" }} />
            </Box>
          </Box>
        </Box>

        <Box
          display="flex"
          justifyContent="flex-start"
          position="relative"
          sx={{ backgroundColor: themeMode === "dark" ? "" : "#F6F6F6" }}
        >
          <div
            className="modal-subtitle ms-4 pb-3"
            style={{ display: "flex", alignItems: "center" }}
          >
            <span className="me-3" style={{color : themeMode === "dark" ? "#f6f6f6": ""}} >{subtitle}</span>
            <div className="hortionzal-line"></div>
            <span className="ms-3" style={{color : themeMode === "dark" ? "#f6f6f6": ""}}>{date}</span>
          </div>
        </Box>

        <DialogContent sx={{ paddingTop: "1.5rem", position: "relative", padding: "0px !important" , overflowY : hideOverflow ? "hidden" : "" , overflowX : "hidden"}}>
          {children}
        </DialogContent>
        {actions && (
          <DialogActions sx={{ padding: "20px 24px",  }}>{actions}</DialogActions>
        )}
      </Dialog>
    );
  }
  return (
    <Dialog
      sx={{
        "& .MuiDialog-paper": {
          pb: "2.5rem",
          overflow: "visible",
        
        },
      }}
      open={open || isopen}
      onClose={setOpen ? () => setOpen(false) : onClose}
      fullWidth
      {...otherProps}
    >
      <DialogCloseButton
        onClick={preventCloseWhenApiIsHitting || loading ? () => {} : onClose}
      >
        <Close />
      </DialogCloseButton>
      <Box display="flex" alignItems="center" justifyContent="center">
        <DialogTitle
          fontWeight={500}
          variant="h3"
          sx={{ paddingBottom: 0 ,
     
          }}
          id="responsive-dialog-title"
        >
          {dialogTitle}
        </DialogTitle>
      </Box>

      <DialogContent sx={{ paddingTop: "0.5rem" }}>
        <DialogContentText textAlign="center">
          {dialogMessage}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ width: "100%", maxWidth: "20rem", mx: "auto" }}>
        <Box display="flex" width="100%" justifyContent="center" gap="0.7rem">
          <UIButton
            rounded
            isLoading={isLoading}
            fullWidth
            variant="contained"
            onClick={() => onClose({ isConfirmed: true })}
          >
            {dialogActionText}
          </UIButton>
          <UIButton
            rounded
            variant="outlined"
            fullWidth
            onClick={setOpen ? () => setOpen(false) : onClose}
          >
            No
          </UIButton>
        </Box>
      </DialogActions>
    </Dialog>
  );
};
export default UIDialog;
UIDialog.propTypes = {
  isopen: PropTypes.bool,
  isLoading: PropTypes.bool,
  onClose: PropTypes.func,
  dialogTitle: PropTypes.string,
  dialogMessage: PropTypes.string,
  dialogActionText: PropTypes.string,
  children: PropTypes.any,
  showCloseIcon: PropTypes.bool,
};
