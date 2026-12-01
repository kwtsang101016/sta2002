import type { ComponentType } from "react";
import { LrtConceptQuiz } from "../games";
import {
  ComparisonScene,
  CriticalRegionScene,
  IntroScene,
  LrDefinitionScene,
  LrIntuitionScene,
  MeanExampleScene,
  MeanFinalScene,
  MeanLambdaScene,
  MeanRegionScene,
  MeanSetupScene,
  ParameterSpaceScene,
  TDistScene,
  TIntroScene,
  TLambdaScene,
  TNullScene,
  TRegionScene,
  TSetsScene,
  TakeawaysScene,
  VarIntroScene,
  VarLambdaScene,
  VarRegionScene,
  VarSetsScene,
} from "./contentScenes";
import { CoverScene, OutlineScene } from "./courseScenes";

export type SceneDef = {
  id: string;
  chapter: string;
  label: string;
  Scene: ComponentType;
};

export const SCENES: SceneDef[] = [
  { id: "cover", chapter: "Welcome", label: "Cover", Scene: CoverScene },
  { id: "outline", chapter: "Welcome", label: "Outline", Scene: OutlineScene },
  { id: "intro", chapter: "Introduction", label: "General method", Scene: IntroScene },
  { id: "param-space", chapter: "Setup", label: "Parameter space", Scene: ParameterSpaceScene },
  { id: "lr-def", chapter: "Setup", label: "Likelihood ratio", Scene: LrDefinitionScene },
  { id: "lr-intuition", chapter: "Setup", label: "Intuition", Scene: LrIntuitionScene },
  { id: "crit-region", chapter: "Setup", label: "Critical region", Scene: CriticalRegionScene },
  { id: "mean-example", chapter: "Example", label: "Sugar bags", Scene: MeanExampleScene },
  { id: "mean-setup", chapter: "Example", label: "Sets and likelihood", Scene: MeanSetupScene },
  { id: "mean-lambda", chapter: "Example", label: "Likelihood ratio", Scene: MeanLambdaScene },
  { id: "mean-region", chapter: "Example", label: "From Lambda to z", Scene: MeanRegionScene },
  { id: "mean-final", chapter: "Example", label: "Critical region", Scene: MeanFinalScene },
  { id: "var-intro", chapter: "Variance", label: "Test for variance", Scene: VarIntroScene },
  { id: "var-sets", chapter: "Variance", label: "Sets and maxima", Scene: VarSetsScene },
  { id: "var-lambda", chapter: "Variance", label: "Likelihood ratio", Scene: VarLambdaScene },
  { id: "var-region", chapter: "Variance", label: "Critical region", Scene: VarRegionScene },
  { id: "t-intro", chapter: "Unknown variance", label: "Test for mean", Scene: TIntroScene },
  { id: "t-sets", chapter: "Unknown variance", label: "Sets and maxima", Scene: TSetsScene },
  { id: "t-null", chapter: "Unknown variance", label: "Maximum under H0", Scene: TNullScene },
  { id: "t-lambda", chapter: "Unknown variance", label: "Likelihood ratio", Scene: TLambdaScene },
  { id: "t-dist", chapter: "Unknown variance", label: "The t statistic", Scene: TDistScene },
  { id: "t-region", chapter: "Unknown variance", label: "Critical region", Scene: TRegionScene },
  { id: "compare", chapter: "Summary", label: "LRT vs one-sample tests", Scene: ComparisonScene },
  { id: "quiz", chapter: "Game", label: "Concept check", Scene: LrtConceptQuiz },
  { id: "takeaways", chapter: "Summary", label: "Takeaways", Scene: TakeawaysScene },
];
