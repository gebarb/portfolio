import React from "react";
import { createRoot } from "react-dom/client";
// Style.
import "normalize.css";
import "animate.css";
import "./style.scss";
// Browser JS.
import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min";

(window as unknown as { bootstrap: typeof bootstrap }).bootstrap = bootstrap;

import { App } from "./App";

const root = document.getElementById("root");

if (root) {
    createRoot(root).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    );
}
