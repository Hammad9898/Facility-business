import { useTheme } from "../../../../context/theme";
import { Row, Col } from "reactstrap";
import "./index.css";
import { Button } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";

const Payment = () => {
  const theme = useTheme();
  const themeMode = theme.themeMode;
  const StaticData = [
    {
      id: 1,
      name: "PSID:",
      description: "INV-2234",
    },
    {
      id: 2,
      name: "Application Type:",
      description: "New Application",
    },
    {
      id: 2,
      name: "Plot:",
      description: "2-A",
    },
    {
      id: 3,
      name: "Sector:",
      description: "B",
    },
    {
      id: 4,
      name: "Phase:",
      description: "2",
    },
    {
      id: 3,
      name: "Payable after Due Date:",
      description: "$500,000.00",
    },
    {
      id: 2,
      name: "Payable within Due Date:",
      description: "$501,000.00",
    },
    {
      id: 3,
      name: "Due Date:",
      description: "30-Mar-2025",
    },
    {
      id: 2,
      name: "Current Dues:",
      description: "$0.00",
    },

    {
      id: 2,
      name: "Issue Date:",
      description: "15-Mar-2025",
    },
    {
      id: 3,
      name: "Voucher Number:",
      description: "V#123123",
    },
    {
      id: 2,
      name: "Amount:",
      description: "$500,000.00",
    },
    {
      id: 2,
      name: "Attachment:",
      description: "V#123123.pdf",
    },
  ];
  return (
    <Row
      style={{
        minHeight: "59vh",
        display: "flex",
        justifyContent: "space-between",
        flexDirection: "column",
      }}
    >
      <Col lg={11} className="my-3 m-auto">
        <div
          className={`${themeMode === "dark" ? "input-bg-dark" : "input-bg"}`}
        >
          <Row>
            {StaticData.map((data, index) => {
              return (
                <div
                  className="mb-2"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                  }}
                  key={index}
                >
                  <div style={{ width: "25%" }}>
                    <span className="payment-span" style={{color : themeMode === "dark" ? "#cececeff" : ""}}>{data.name}</span>
                  </div>
                  <div style={{ width: "75%" }}>
                    <div className="d-flex gap-2 align-items-center">
                      <p className="payment-para">{data.description}</p>
                      {data.name === "Attachment:" && (
                        <Button
                          variant="contained"
                          endIcon={<VisibilityIcon />}
                          sx={{
                            height: "30px",
                            backgroundColor: "#1976D2",
                          }}
                        >
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </Row>
        </div>
      </Col>
    </Row>
  );
};

export default Payment;
