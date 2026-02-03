import React from "react";
import "./index.css";
import App from "./App";
import { createRoot } from 'react-dom/client'

// importing css stylesheet to use the bootstrap class
// add this line only in this file
import 'bootstrap/dist/css/bootstrap.min.css';

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);