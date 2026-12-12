import React, { useCallback, useEffect, useRef, useState } from "react";
import { Row } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./style.scss";

export const ScrollRow: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState]);

  const scroll = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    el?.scrollBy({
      left: direction * el.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  const scrollable = canScrollLeft || canScrollRight;
  const fadeClass = [
    canScrollLeft ? "fade-left" : "",
    canScrollRight ? "fade-right" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className="scroll-carousel">
        <Row
          ref={scrollerRef}
          className={`d-flex flex-row flex-nowrap overflow-auto scroll-row ${fadeClass}${
            className ? " " + className : ""
          }`}
        >
          {children}
        </Row>
        {scrollable && (
          <>
            <button
              type="button"
              className="scroll-arrow scroll-arrow-left d-none d-md-flex"
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              disabled={!canScrollLeft}
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              className="scroll-arrow scroll-arrow-right d-none d-md-flex"
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              disabled={!canScrollRight}
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>
      {scrollable && (
        <div
          className={`scroll-hint d-md-none${
            canScrollRight ? "" : " scroll-hint-left"
          }`}
          aria-hidden="true"
        >
          {canScrollRight ? (
            <>
              <FaChevronRight className="scroll-hint-chevron" />
              <FaChevronRight className="scroll-hint-chevron" />
              <FaChevronRight className="scroll-hint-chevron" />
            </>
          ) : (
            <>
              <FaChevronLeft className="scroll-hint-chevron" />
              <FaChevronLeft className="scroll-hint-chevron" />
              <FaChevronLeft className="scroll-hint-chevron" />
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ScrollRow;
