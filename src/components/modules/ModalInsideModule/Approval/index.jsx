import { Row, Col } from "reactstrap";
import "./index.css";
import { useTheme } from "../../../../context/theme";
import { Button } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";

const Approval = () => {
  const theme = useTheme();
  const themeMode = theme.themeMode;

  const StaticData = [
    {
      id: 1,
      name: "Approved Date:",
      description: "14-Mar-2025",
    },
    {
      id: 2,
      name: "Approved by:",
      description: "DM - Deputy Manager",
    },
    {
      id: 2,
      name: "Application Type:",
      description: "New Allotment",
    },
    {
      id: 3,
      name: "Company Name:",
      description: "Saffron Textile",
    },
    {
      id: 4,
      name: "Line of Product:",
      description: "Garments",
    },
    {
      id: 3,
      name: "Plot Number:",
      description: "25",
    },
    {
      id: 2,
      name: "Area (Sq.ft):",
      description: "C-IV",
    },
    {
      id: 3,
      name: "Remarks:",
      description: "New allotment has been approved.",
    },
    {
      id: 2,
      name: "Document(Attached):",
      description: "Provisional Document agreement.pdf",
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
      <Col lg={11} className="mt-4 m-auto">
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
                      {data.name === "Document(Attached):" && (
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

export default Approval;
