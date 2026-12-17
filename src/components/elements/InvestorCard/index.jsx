import React from 'react'
import './index.css'
import investorFile from "../../../assets/images/investor-file.svg"
import circleChevron from "../../../assets/images/circle-chevron.svg"

import investorFileW from "../../../assets/images/investor-file-w.svg"
import circleChevronW from "../../../assets/images/circle-chevron-w.svg"

import { useNavigate } from 'react-router-dom'
import Tooltip from '@mui/material/Tooltip'
import { useTheme } from '../../../context/theme'
const InvestorCard = ({ title, link }) => {
    const { themeMode } = useTheme();
    const navigate = useNavigate()
    return (
        <div className="investor-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "4rem" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
                <img src={themeMode === 'light'?investorFile:investorFileW} alt="file-input" className='me-2 file-input' />

                <Tooltip title={title} arrow>
                    <p className='investor-card-title' style={{ cursor: "pointer" }}>
                        {title}
                    </p>
                </Tooltip>
            </div>
            <div className='ms-3'>
                <img className='circle-chevron' src={themeMode == "light"?circleChevron:circleChevronW} alt="circle" style={{ cursor: "pointer" }} onClick={() => navigate(link)} />
            </div>
        </div>
    )
}

export default InvestorCard
