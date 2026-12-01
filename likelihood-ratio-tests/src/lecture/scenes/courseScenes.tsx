import styles from "../Lecture.module.css";
import { usePrintMode } from "../printContext";
import { MathText, OrderedList, SceneFrame } from "./shared";

/** Prefer String.raw for KaTeX so escapes like \Lambda / \theta are not eaten by JS. */
const r = String.raw;

const COVER_HINT_LIVE = "Use ← → or the jump menu · DOWNLOAD PDF for a handout";
const COVER_HINT_PRINT = "STA2002 · Likelihood Ratio Tests handout";

export function CoverScene() {
  const print = usePrintMode();
  return (
    <section className={`${styles.scene} ${styles.cover}`}>
      <div className={styles.coverInner}>
        <p className={styles.kicker}>STA2002 · Probability and Statistics II</p>
        <h1 className={styles.coverTitle}>Likelihood Ratio Tests</h1>
        <p className={styles.lead}>
          Likelihood ratio statistic · critical regions · z, t and chi-square tests
        </p>
        <div className={styles.coverMeta}>
          <p className={styles.coverAuthors}>Zhenxing Guo and Ka Wai Tsang</p>
          <p className={styles.coverAffiliation}>School of Data Science, CUHK(SZ)</p>
        </div>
        <p className={styles.hint}>{print ? COVER_HINT_PRINT : COVER_HINT_LIVE}</p>
      </div>
    </section>
  );
}

export function OutlineScene() {
  return (
    <SceneFrame kicker="Welcome" title="Outline">
      <OrderedList
        items={[
          <MathText
            key="lr"
            text={r`The likelihood ratio $\Lambda$ and the form of the critical region $\{\Lambda\le k\}$`}
          />,
          <MathText
            key="mean"
            text={r`Example: $H_0:\mu=\mu_0$ for a normal mean with known variance gives the $z$-test`}
          />,
          <MathText
            key="var"
            text={r`Test for one-sample variance: the $\chi^2$ test`}
          />,
          <MathText
            key="t"
            text={r`Test for a normal mean with unknown variance: the $t$-test`}
          />,
          "Summary: most tests we have learnt are special cases of LRT, and a concept check",
        ]}
      />
      <p className={styles.muted} style={{ marginTop: 16 }}>
        Suggested reading: Hogg, Tanis &amp; Zimmerman — Chapter 8.7.
      </p>
    </SceneFrame>
  );
}
