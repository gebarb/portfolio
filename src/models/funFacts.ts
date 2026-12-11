export interface FunFact {
  text: string;
  icon: string;
}

export default interface FunFacts {
  headline: string;
  subhead?: string;
  facts: FunFact[];
}
