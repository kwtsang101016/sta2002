import { ConceptQuiz } from "./ConceptQuiz";
import { LRT_QUIZ, LRT_QUIZ_INTRO } from "./quizBanks";

export function LrtConceptQuiz() {
  return (
    <ConceptQuiz
      quizId="likelihood-ratio-tests"
      title="Concept check: likelihood ratio tests"
      intro={LRT_QUIZ_INTRO}
      questions={LRT_QUIZ}
    />
  );
}
