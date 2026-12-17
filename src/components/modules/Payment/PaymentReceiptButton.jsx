import ReceiptLongOutlined from "@mui/icons-material/ReceiptLongOutlined";
import { Button, CircularProgress, Tooltip } from "@mui/material";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useState } from "react";
import { viewAuthenticatedFile } from "../../../helper/authenticatedFile";

export default function PaymentReceiptButton({ url, receiptNumber }) {
  const notifications = useNotifications();
  const [isOpening, setIsOpening] = useState(false);

  if (!url) return null;

  const handleOpen = async (event) => {
    event.stopPropagation();
    try {
      setIsOpening(true);
      await viewAuthenticatedFile(url);
    } catch (error) {
      notifications.show(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to open the payment receiving letter.",
        { severity: "error" },
      );
    } finally {
      setIsOpening(false);
    }
  };

  return (
    <Tooltip title={receiptNumber || "View payment receiving letter"}>
      <Button
        variant="outlined"
        size="small"
        startIcon={
          isOpening ? <CircularProgress size={15} /> : <ReceiptLongOutlined />
        }
        disabled={isOpening}
        onClick={handleOpen}
        sx={{ whiteSpace: "nowrap", textTransform: "none" }}
      >
        Receiving Letter
      </Button>
    </Tooltip>
  );
}

PaymentReceiptButton.propTypes = {
  url: PropTypes.string,
  receiptNumber: PropTypes.string,
};
