import React, { useEffect } from "react";
import { FaChevronCircleUp } from "react-icons/fa";
import "./style.scss";

const BackTop = () => {
  useEffect(() => {
    const backTopElm = document.querySelector(".back-to-top") as HTMLElement;
    if (!backTopElm) return;

    const OFFSET_VAL = 100;

    const onScroll = () => {
      if (window.pageYOffset > OFFSET_VAL) {
        backTopElm.classList.remove("animate__fadeOut");
        backTopElm.style.display = "block";
        backTopElm.classList.add("animate__fadeIn");
      } else {
        backTopElm.classList.remove("animate__fadeIn");
        backTopElm.classList.add("animate__fadeOut");
      }
    };

    const onClick = (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    backTopElm.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll);

    return () => {
      backTopElm.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a href="/#" className="back-to-top animate__animated">
      <FaChevronCircleUp />
    </a>
  );
};

export default BackTop;
