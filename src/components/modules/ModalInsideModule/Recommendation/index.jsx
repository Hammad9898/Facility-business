import React from "react";
import { Row, Col } from "reactstrap";
import "./index.css";
import {useTheme} from '../../../../context/theme'



const Recommendations = () => {
  const theme = useTheme();
  const themeMode = theme.themeMode;
  const StaticData = [
    {
      id: 1,
      name: "Approved by:",
      description: "Deputy Manager",
    },
    {
      id: 2,
      name: "Approved Date:",
      description: "14-Mar-2025",
    },
    {
      id: 3,
      name: "Remarks:",
      description:
        "Please find attached the Investor Application from [Investor's Name] for [Project/Business Name], forwarded for your review and approval. Let me know if you need any further details.",
    },
  ];
  return (
    <Row style={{ minHeight: "59vh", display:"flex", justifyContent:"space-between", flexDirection:"column" }}>
            <Col lg={11} className='mt-4 m-auto'>
                <div className={`${themeMode === "dark" ? "input-bg-dark":"input-bg"}`}>
                    <Row>
                        {
                            StaticData.map((data, index) => {
                                return (
                                    <div className='mb-3' style={{ width: '100%', display: "flex" }} key={index}>
                                        <div style={{ width: '260px' }}>
                                            <span className='recom-span' style={{color : themeMode === "dark" ? "#cececeff" : ""}}>{data.name}</span>
                                        </div>
                                        <div style={{ width: 'calc(100vw - 260px)'}}>
                                            <p className='recom-para'>{data.description}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </Row>
                </div>
            </Col>
        </Row>
  );
};

export default Recommendations;
