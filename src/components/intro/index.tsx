import React from "react";
import { connect } from "react-redux";
import { compose } from "redux";
import { RootState } from "../../store/myTypes";
import { Container } from "react-bootstrap";
import { FaChevronCircleDown } from "react-icons/fa";
import { ReactTyped } from "react-typed";
import { smoothScroll } from "../../utilities";
import "./firefly.scss";
import "./style.scss";

interface IntroProps {
  headline?: string;
  typed?: string[];
}

export const Intro: React.FC<IntroProps> = (props) => (
  <div id="home" className="intro bg-image background">
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="firefly" />
    <div className="intro-content display-table">
      <div className="table-cell">
        <Container>
          <h1 className="intro-title mb-4">{props.headline}</h1>
          <p className="intro-subtitle">
            <span className="text-slider-items"></span>
            <strong className="text-slider">
              <ReactTyped
                strings={props.typed ?? []}
                typeSpeed={80}
                backDelay={1100}
                backSpeed={30}
                loop
              />
            </strong>
          </p>
          <p className="pt-3 mb-2">
            <a
              className="btn btn-primary btn-lg js-scroll px-4"
              href="#contact"
              role="button"
              onClick={(e: any) => smoothScroll(e, "contact")}
            >
              Get In Touch
            </a>
          </p>
          <p className="pt-3">
            <a
              className="btn btn-primary btn-lg js-scroll px-4"
              href="#experience"
              role="button"
              onClick={(e: any) => smoothScroll(e, "experience")}
            >
              <FaChevronCircleDown />
            </a>
          </p>
        </Container>
      </div>
    </div>
  </div>
);

const mapStateToProps = (state: RootState) => {
  return state.portfolio.intro;
};

export default compose(connect(mapStateToProps))(Intro);
