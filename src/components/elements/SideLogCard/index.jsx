import { Avatar, Card } from "@mui/material";
import React, { useState } from "react";
import chevronDown from "../../../assets/images/chevron-down.svg";
import chevronUp from "../../../assets/images/chevron-down.svg";
import maxWindow from "../../../assets/images/max-window.svg";
import chevronUpW from "../../../assets/images/chevron-down-w.svg";
import maxWindowW from "../../../assets/images/max-window-w.svg";
import "./index.css";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../../context/theme";
const SideLogCard = ({ logs, title, Link }) => {
    const navigate = useNavigate()
    const [isExpanded, setIsExpanded] = useState(true);
    const [height, setHeight] = useState("18rem");
    const [padding, setPadding] = useState("10px");
const {themeMode}=useTheme()
    const toggleExpand = () => {
        if (isExpanded) {
            setHeight("0px"); // Collapse height first
            setTimeout(() => setPadding("0px"), 300); // Then remove padding after delay
        } else {
            setPadding("10px"); // Restore padding first
            setTimeout(() => setHeight("20rem"), 100); // Then expand height after delay
        }
        setIsExpanded(!isExpanded);
    };

    return (
        <Card className="side-card" style={{ borderRadius: "0px", boxShadow: "none", }}>
            {/* Header */}
            <div className="side-log" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", }}>
                <div>
                    <span>{title}</span>
                </div>
                <div>
                    <img src={themeMode === "light"?maxWindow:maxWindowW} alt="Expand" className="me-2 side-log-icon" onClick={() => navigate(Link)} />
                    <img
                        src={themeMode === "light" ? isExpanded ? chevronUp : chevronDown:chevronUpW}
                        alt="Toggle"
                        className="side-log-icon"
                        onClick={toggleExpand}
                    />
                </div>
            </div>
            {/* Body */}
            <div
                className="side-log-body"
                style={{
                    height: height, // First transition height
                    transition: "height 0.5s ease-in-out, padding 0.3s ease-in-out",
                    padding: padding, // Then adjust padding
                    overflow: "hidden"
                }}
            >
                {logs.map((log, index) => (
                    <div key={index}>
                        <div className="d-flex justify-content-between mb-2">
                            <div className="d-flex">
                                <Avatar>{log.userInitials}</Avatar>
                                <div>
                                    <h5 className="avatar-title ms-2">{log.userName}</h5>
                                    <p className="avatar-postion ms-2">{log.userRole}</p>
                                </div>
                            </div>
                            <div className="d-flex flex-column">
                                <span className="avtar-date">{log.date}</span>
                                <span className="avtar-date">{log.time}</span>
                            </div>
                        </div>
                        <div>
                            <p className="side-log-para">{log.activity}</p>
                        </div>
                        {index !== logs.length - 1 && <hr  />} 
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default SideLogCard;
