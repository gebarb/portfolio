import React, { useEffect } from "react";
import "./style.scss";

const Preloader = () => {
  useEffect(() => {
    const hidePreloader = () => {
      const preloader = document.getElementById("preloader");
      if (!preloader) return;
      preloader.style.transition = "opacity 0.6s ease";
      preloader.style.opacity = "0";
      window.setTimeout(() => preloader.remove(), 600);
    };

    if (document.readyState === "complete") {
      window.setTimeout(hidePreloader, 100);
    } else {
      window.addEventListener("load", () => window.setTimeout(hidePreloader, 100));
    }
  }, []);

  return <div id="preloader"></div>;
};

export default Preloader;
