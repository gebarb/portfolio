import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { compose } from "redux";
import { RootState } from "../../store/myTypes";
import { Navbar, NavbarProps } from "react-bootstrap";
import NavMenu from "./navMenu";
import { FaTerminal } from "react-icons/fa";
import Portfolio from "../../models/portfolio";
import { smoothScroll } from "../../utilities";
import "./style.scss";

export const TopNav: React.FC<Portfolio> = (props) => {
  const [variant, setVariant] = useState<NavbarProps["variant"]>("dark");

  useEffect(() => {
    const navbar = document.querySelector(".navbar") as HTMLElement;

    if (!navbar) return;

    // Change nav style for load and top.
    const onScroll = () => {
      if (window.pageYOffset > navbar.offsetHeight) {
        setVariant("light");
      } else {
        setVariant("dark");
      }
    };
    window.addEventListener("scroll", onScroll);

    // Auto-advance menu.
    const { ScrollSpy } = window.bootstrap ?? {};
    const spy = ScrollSpy
      ? new ScrollSpy(document.body, {
          target: ".navbar.fixed-top",
          offset: navbar.offsetHeight + 50,
        })
      : null;

    return () => {
      window.removeEventListener("scroll", onScroll);
      spy?.dispose();
    };
  }, []);

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      fixed="top"
      role="navigation"
      variant={variant}
    >
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      {!props.meta.showRepoLink && (
        <Navbar.Brand
          href="#"
          target="_self"
          className="ms-3 mt-2"
          onClick={(e: any) => smoothScroll(e, "home")}
        >
          <FaTerminal />
        </Navbar.Brand>
      )}
      <NavMenu {...props} />
    </Navbar>
  );
};

const mapStateToProps = (state: RootState) => {
  return state.portfolio;
};

export default compose(connect(mapStateToProps))(TopNav);
