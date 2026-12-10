import React from "react";
import Badge from "react-bootstrap/Badge";
import { listify } from "./list";
import Timeframe from "../../models/timeframe";

export interface EducationProps {
  timeframe: Timeframe;
  degree: string;
  school: string;
  programGPA?: string;
  overallGPA: string;
  summary: string[];
}

export const Education: React.FC<EducationProps> = (props) => (
  <React.Fragment>
    <Badge variant="dark" className="badge float-right bg-medium">
      {props.timeframe.begin} - {props.timeframe.end}
    </Badge>
    <h5>
      {props.degree} -{" "}
      <span className="font-weight-normal">{props.school}</span>
    </h5>
    <ul className="font-weight-light">
      <li>{props.overallGPA}</li>
      {props.programGPA ? <li>{props.programGPA}</li> : null}
      {listify(props.summary)}
    </ul>
  </React.Fragment>
);

export default Education;
