import React from "react";
import { connect } from "react-redux";
import { compose } from "redux";
import { Col, Container, Row, Card } from "react-bootstrap";
import { IconType } from "react-icons";
import { FaDumbbell, FaMusic, FaSeedling } from "react-icons/fa";
import { RootState } from "../../store/myTypes";
import FunFactsModel, { FunFact } from "../../models/funFacts";
import TitleBox from "../titleBox";
import "./style.scss";

const icons: { [key: string]: IconType } = {
  dumbbell: FaDumbbell,
  music: FaMusic,
  seedling: FaSeedling,
};

export const FunFacts: React.FC<FunFactsModel> = (props) => (
  <Container className="section-wrapper" id="fun-facts">
    <Row className="text-center">
      <TitleBox headline={props.headline} subhead={props.subhead} />
    </Row>
    <Row>
      {props.facts.map((fact: FunFact, i: number) => {
        const Icon = icons[fact.icon] || FaSeedling;
        return (
          <Col md={4} className="mb-4" key={i}>
            <Card className="fun-fact-card shadow-sm h-100 text-center">
              <Card.Body>
                <Icon className="fun-fact-icon" />
                <Card.Text>{fact.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </Row>
  </Container>
);

const mapStateToProps = (state: RootState) => {
  return state.portfolio.funFacts;
};

export default compose(connect(mapStateToProps))(FunFacts);
