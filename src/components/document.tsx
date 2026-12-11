import React, { useEffect } from "react";
import { connect } from "react-redux";
import { compose } from "redux";
import { RootState } from "../store/myTypes";

export interface DocumentProps {
  icon?: string;
  title: string;
  description: string;
}

const setMetaTag = (attr: "name" | "property", key: string, content: string) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

export const Document: React.FC<DocumentProps> = (props) => {
  useEffect(() => {
    document.title = props.title;
    setMetaTag("name", "description", props.description);
    setMetaTag("property", "og:title", props.title);

    const iconPath = props.icon
      ? "/img/" + props.icon
      : "https://reactjs.org/favicon.ico";
    let icon = document.head.querySelector('link[rel="shortcut icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.setAttribute("rel", "shortcut icon");
      document.head.appendChild(icon);
    }
    (icon as HTMLLinkElement).href = iconPath;
  }, [props.description, props.icon, props.title]);

  return null;
};

const mapStateToProps = (state: RootState) => {
  return state.portfolio.meta;
};

export default compose(connect(mapStateToProps))(Document);
