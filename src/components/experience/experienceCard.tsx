import React from "react";
import Card from "react-bootstrap/Card";
import Job from "../../models/job";
import Education from "../../models/education";

export const ExperienceCard: React.FC<Job | Education> = (props) => {
  const imagePath: string = props.image ? "img/" + props.image : "";
  let header;
  let sub;
  if ("title" in props) {
    header = props.title;
    sub = props.company;
  } else {
    header = props.degree;
    sub = props.school;
  }

  return (
    <Card className="shadow-sm">
      <Card.Img variant="top" src={imagePath} alt={header} />
      <Card.Body>
        <Card.Title>{header}</Card.Title>
        <Card.Subtitle>{sub}</Card.Subtitle>
        <Card.Text>
          {props.timeframe.begin + " - " + props.timeframe.end}
        </Card.Text>
      </Card.Body>
      {"promotions" in props && props.promotions ? (
        <div className="promotions-watermark">
          Promoted {props.promotions} Time{props.promotions === 1 ? "" : "s"}
        </div>
      ) : null}
    </Card>
  );
};

export default ExperienceCard;
