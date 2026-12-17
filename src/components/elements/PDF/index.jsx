import React, { useEffect } from "react";

import { Worker } from "@phuocng/react-pdf-viewer";
import Viewer from "@phuocng/react-pdf-viewer";
// Import the CSS
import "@phuocng/react-pdf-viewer/cjs/react-pdf-viewer.css";
import "./index.css"
import { useTheme } from "../../../context/theme";

const PDF = (props) => {

  const { themeMode } = useTheme()

  return (
    <div className={`py-5 px-lg-0 ${themeMode === "light" ? "pdf1" : "pdf"}`} style={{ height: '900px' }} >
      {
        props.url &&
        <Worker workerUrl="https://unpkg.com/pdfjs-dist@2.4.456/build/pdf.worker.min.js" >
          <Viewer fileUrl={`${props.url}`} style={{ border: "1px solid gray" }} 
            defaultScale={1.0} // Set default zoom level to 100%
          />
        </Worker>
      }
    </div>
  );
}

export default PDF;
