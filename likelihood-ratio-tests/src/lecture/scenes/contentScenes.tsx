import type { CSSProperties } from "react";
import styles from "../Lecture.module.css";
import { BulletList, Formula, MathText, SceneFrame } from "./shared";

/** Prefer String.raw for KaTeX so escapes like \Lambda / \hat are not eaten by JS. */
const r = String.raw;

const dense: CSSProperties = { fontSize: 14, lineHeight: 1.3 };

function P({ text }: { text: string }) {
  return (
    <p>
      <MathText text={text} />
    </p>
  );
}

function Note({ text }: { text: string }) {
  return (
    <div className={styles.formula}>
      <MathText text={text} />
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <table style={dense}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>
                <MathText text={header} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  <MathText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Part 1 · The likelihood ratio statistic                             */
/* ------------------------------------------------------------------ */

export function IntroScene() {
  return (
    <SceneFrame kicker="Introduction" title="A general method for constructing tests">
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`In this lecture we introduce a general test-construction method: likelihood ratio tests (LRT).`}
          />,
          <MathText
            key="b"
            text={r`Likelihood ratio tests allow that either or both of the null and alternative hypotheses $H_0$ and $H_1$ are composite.`}
          />,
          "The statistics constructed for ANOVA are actually likelihood ratio statistics.",
        ]}
      />
      <p>
        <strong>Suggested reading:</strong> Chapter 8.7 of the textbook.
      </p>
    </SceneFrame>
  );
}

export function ParameterSpaceScene() {
  return (
    <SceneFrame kicker="Setup" title="Parameter space and hypotheses">
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`Parameter space $\Omega$: the set of all possible values of the parameter $\theta$.`}
          />,
          <MathText key="b" text={r`$\omega\subset\Omega$: any subset of $\Omega$.`} />,
          <MathText key="c" text={r`$\omega^c\subset\Omega$: the complement of $\omega$.`} />,
          "The hypotheses are stated in general as",
        ]}
      />
      <Formula tex={r`H_0:\ \theta\in\omega\qquad\text{versus}\qquad H_1:\ \theta\in\omega^c.`} />
      <P
        text={r`The test statistic is built from the ratio of the likelihood functions maximized over $\omega$ and over $\Omega$.`}
      />
    </SceneFrame>
  );
}

export function LrDefinitionScene() {
  return (
    <SceneFrame kicker="Setup" title="Likelihood ratio statistic">
      <Note text={r`Definition. The likelihood ratio is the ratio`} />
      <Formula
        tex={r`\Lambda:=\frac{L(\hat\theta_{\omega};X_1,\ldots,X_n)}{L(\hat\theta_{\Omega};X_1,\ldots,X_n)}`}
      />
      <P
        text={r`Here $L(\hat\theta_{\omega};X_1,\ldots,X_n)$ is the maximum of the likelihood over $\theta\in\omega$, and $L(\hat\theta_{\Omega};X_1,\ldots,X_n)$ is the maximum over $\theta\in\Omega$.`}
      />
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`$\Lambda$ is a function of the random sample $X_1,\ldots,X_n$, so $\Lambda$ is random.`}
          />,
          <MathText
            key="b"
            text={r`For observed values $x_1,\ldots,x_n$, the realized value of $\Lambda$ is denoted $\lambda$.`}
          />,
        ]}
      />
    </SceneFrame>
  );
}

export function LrIntuitionScene() {
  return (
    <SceneFrame kicker="Setup" title="Intuition: why small Λ rejects H₀">
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`$\Lambda$ is a ratio of two nonnegative functions, so $\Lambda\ge 0$.`}
          />,
          <MathText
            key="b"
            text={r`Since $\hat\theta_\omega\in\omega\subset\Omega$, we have $\hat\theta_\omega\in\Omega$ and`}
          />,
        ]}
      />
      <Formula tex={r`L(\hat\theta_\omega)\le L(\hat\theta_\Omega)\quad\Rightarrow\quad\Lambda\le 1.`} />
      <BulletList
        items={[
          <MathText key="c" text={r`Therefore $0\le\Lambda\le 1$ always.`} />,
          <MathText
            key="d"
            text={r`A small value of $\Lambda$ leads to rejection of $H_0$.`}
          />,
          <MathText
            key="e"
            text={r`A large value of $\Lambda$ (close to $1$) supports the null hypothesis $H_0$.`}
          />,
        ]}
      />
    </SceneFrame>
  );
}

export function CriticalRegionScene() {
  return (
    <SceneFrame kicker="Setup" title="Form of the critical region">
      <P text={r`To test $H_0:\theta\in\omega$ versus $H_1:\theta\in\omega^c$, the critical region of the likelihood ratio test is`} />
      <Formula
        tex={r`C=\Bigl\{\Lambda=\frac{L(\hat\theta_{\omega};X_1,\ldots,X_n)}{L(\hat\theta_{\Omega};X_1,\ldots,X_n)}\le k\Bigr\},\qquad 0<k<1.`}
      />
      <P text={r`The constant $k$ is chosen so that the test has the desired significance level`} />
      <Formula tex={r`\alpha=\Pr(\Lambda\le k;\,H_0).`} />
    </SceneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Part 2 · Example: mean with known variance                          */
/* ------------------------------------------------------------------ */

export function MeanExampleScene() {
  return (
    <SceneFrame kicker="Example" title="Test for a mean as a likelihood ratio test">
      <Note
        text={r`The weight $X$ (in ounces) of a “10-pound” bag of sugar is $\mathrm{N}(\mu,5)$. We randomly select $n$ bags and record their weights $X_1,\ldots,X_n$. Based on this sample we test`}
      />
      <Formula tex={r`H_0:\ \mu=162\qquad\text{against}\qquad H_1:\ \mu\ne 162.`} />
      <P text={r`Derive the form of the critical region using the likelihood ratio statistic.`} />
    </SceneFrame>
  );
}

export function MeanSetupScene() {
  return (
    <SceneFrame kicker="Example" title="Parameter sets and likelihood">
      <Formula tex={r`\Omega=\mathbb{R},\qquad\omega=\{162\}.`} />
      <P text={r`The likelihood function of the random sample of size $n$ is`} />
      <Formula
        tex={r`L(\mu)=\prod_{i=1}^{n}\frac{1}{\sqrt{10\pi}}\exp\Bigl\{-\frac{(X_i-\mu)^2}{10}\Bigr\}.`}
      />
    </SceneFrame>
  );
}

export function MeanLambdaScene() {
  return (
    <SceneFrame kicker="Example" title="The likelihood ratio statistic">
      <P text={r`We have $\hat\theta_\omega=162$, and $\hat\theta_\Omega=\bar X$ is the maximum likelihood estimator. Hence`} />
      <Formula
        tex={r`\Lambda=\frac{L(162;X_1,\ldots,X_n)}{L(\bar X;X_1,\ldots,X_n)}=\exp\Bigl\{-\frac{n}{10}(\bar X-162)^2\Bigr\},`}
      />
      <P text={r`and for observed data the realized ratio is $\lambda=\exp\{-\frac{n}{10}(\bar x-162)^2\}$.`} />
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`A value of $\bar x$ close to $162$ supports $H_0$; then $\lambda$ is close to $1$.`}
          />,
          <MathText
            key="b"
            text={r`A value of $\bar x$ that differs from $162$ by too much supports $H_1$; then $\lambda$ is small.`}
          />,
        ]}
      />
    </SceneFrame>
  );
}

export function MeanRegionScene() {
  return (
    <SceneFrame kicker="Example" title="From Λ ≤ k to a statistic with a known law">
      <Formula
        tex={r`C=\Bigl\{(X_1,\ldots,X_n):\ \Lambda=\exp\Bigl[-\frac{n}{10}(\bar X-162)^2\Bigr]\le k\Bigr\}`}
      />
      <P text={r`Here $k$ is selected so that $\Pr(\Lambda\le k;\,H_0)=\alpha$. The inequality $\Lambda\le k$ can often be expressed in terms of a statistic whose distribution is known. Here $\bar X\sim\mathrm{N}(\mu,\tfrac{5}{n})$, so under $H_0$`} />
      <Formula
        tex={r`\begin{aligned}
\alpha&=\Pr(\Lambda\le k;\,H_0)\\
&=\Pr\Bigl((\bar X-162)^2\ge-\tfrac{10}{n}\ln k;\,H_0\Bigr)\\
&=\Pr\Bigl(\frac{|\bar X-162|}{\sqrt{5/n}}\ge\sqrt{-2\ln k};\,H_0\Bigr).
\end{aligned}`}
      />
      <P text={r`The standardized mean is $\mathrm{N}(0,1)$ under $H_0$, so $\sqrt{-2\ln k}=z_{\alpha/2}$.`} />
    </SceneFrame>
  );
}

export function MeanFinalScene() {
  return (
    <SceneFrame kicker="Example" title="Resulting critical region">
      <Formula
        tex={r`C=\Bigl\{(X_1,\ldots,X_n):\ |\bar X-162|\ge z_{\alpha/2}\sqrt{\tfrac{5}{n}}\Bigr\}.`}
      />
      <P text={r`The critical region built by the likelihood ratio test is the same as that of the one-sample test for a mean with known variance (the $z$-test).`} />
    </SceneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Part 3 · Test for a variance                                        */
/* ------------------------------------------------------------------ */

export function VarIntroScene() {
  return (
    <SceneFrame kicker="Variance" title="Test for one-sample variance">
      <BulletList
        items={[
          "Next we construct a test for the variance of a normal population.",
          <MathText
            key="a"
            text={r`Let $X_1,\ldots,X_n$ be a random sample from $\mathrm{N}(\mu,\sigma^2)$, where $\mu$ and $\sigma^2$ are unknown.`}
          />,
          "We would test",
        ]}
      />
      <Formula tex={r`H_0:\ \sigma^2=\sigma_0^2\qquad\text{against}\qquad H_1:\ \sigma^2\ne\sigma_0^2.`} />
      <P text={r`Question: how do we use the likelihood ratio statistic to construct a critical region?`} />
    </SceneFrame>
  );
}

export function VarSetsScene() {
  return (
    <SceneFrame kicker="Variance" title="Parameter sets and maximized likelihoods">
      <Formula
        tex={r`\begin{aligned}
\omega&=\{(\mu,\sigma^2):\mu\in\mathbb{R},\ \sigma^2=\sigma_0^2\},\\
\Omega&=\{(\mu,\sigma^2):\mu\in\mathbb{R},\ \sigma^2>0\}.
\end{aligned}`}
      />
      <Formula
        tex={r`L(\mu,\sigma^2)=(2\pi\sigma^2)^{-n/2}\exp\Bigl(-\frac{1}{2\sigma^2}\sum_{i=1}^{n}(X_i-\mu)^2\Bigr).`}
      />
      <P text={r`Under $\Omega$:`} />
      <Formula
        tex={r`\hat\mu=\bar X,\quad\hat\sigma^2=\frac1n\sum_{i=1}^{n}(X_i-\bar X)^2,\quad L(\hat\mu,\hat\sigma^2)=(2\pi\hat\sigma^2)^{-n/2}e^{-n/2}.`}
      />
      <P text={r`Under $\omega$ ($\sigma^2=\sigma_0^2$):`} />
      <Formula
        tex={r`L(\hat\mu,\sigma_0^2)=(2\pi\sigma_0^2)^{-n/2}\exp\Bigl(-\frac{1}{2\sigma_0^2}\sum_{i=1}^{n}(X_i-\bar X)^2\Bigr).`}
      />
    </SceneFrame>
  );
}

export function VarLambdaScene() {
  return (
    <SceneFrame kicker="Variance" title="The likelihood ratio statistic">
      <Formula
        tex={r`\begin{aligned}
\Lambda&=\frac{L(\hat\mu,\sigma_0^2)}{L(\hat\mu,\hat\sigma^2)}\\
&=\Bigl(\frac{\hat\sigma^2}{\sigma_0^2}\Bigr)^{n/2}\exp\Bigl(-\frac{\sum_{i=1}^{n}(X_i-\bar X)^2}{2\sigma_0^2}+\frac n2\Bigr).
\end{aligned}`}
      />
      <P text={r`Let $W=\dfrac{\sum_{i=1}^{n}(X_i-\bar X)^2}{\sigma_0^2}$. Then $\hat\sigma^2/\sigma_0^2=W/n$ and`} />
      <Formula tex={r`\Lambda=\Bigl(\frac{W}{n}\Bigr)^{n/2}\exp\Bigl(-\frac W2+\frac n2\Bigr).`} />
      <P text={r`The critical region is $\Lambda\le k$, that is,`} />
      <Formula tex={r`\Bigl(\frac{W}{n}\Bigr)^{n/2}\exp\Bigl(-\frac W2+\frac n2\Bigr)\le k.`} />
    </SceneFrame>
  );
}

export function VarRegionScene() {
  return (
    <SceneFrame kicker="Variance" title="Critical region for the variance test">
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`As a function of $W$, $\Lambda$ equals $1$ at $W=n$ and decreases on both sides, so $\Lambda\le k$ is equivalent to`}
          />,
        ]}
      />
      <Formula tex={r`W\le c_1\quad\text{or}\quad W\ge c_2,`} />
      <P text={r`where $c_1$ and $c_2$ are constants chosen to achieve significance level $\alpha$. Under $H_0:\sigma^2=\sigma_0^2$,`} />
      <Formula tex={r`W=\frac{\sum_{i=1}^{n}(X_i-\bar X)^2}{\sigma_0^2}\sim\chi^2(n-1).`} />
      <P text={r`A convenient equal-tail choice is`} />
      <Formula tex={r`c_1=\chi^2_{1-\alpha/2}(n-1),\qquad c_2=\chi^2_{\alpha/2}(n-1),`} />
      <P text={r`so that $\Pr(W\le c_1\text{ or }W\ge c_2;\,H_0)=\alpha$.`} />
    </SceneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Part 4 · Test for a mean with unknown variance                      */
/* ------------------------------------------------------------------ */

export function TIntroScene() {
  return (
    <SceneFrame kicker="Unknown variance" title="Test for one-sample mean with unknown variance">
      <BulletList
        items={[
          "Next we construct a hypothesis test for the mean of a normal population with unknown variance.",
          <MathText
            key="a"
            text={r`Assume $X_1,\ldots,X_n\overset{\text{i.i.d.}}{\sim}\mathrm{N}(\mu,\sigma^2)$, where $\mu$ and $\sigma^2$ are unknown.`}
          />,
          "We would test",
        ]}
      />
      <Formula tex={r`H_0:\ \mu=\mu_0\qquad\text{against}\qquad H_1:\ \mu\ne\mu_0.`} />
      <P text={r`Question: how do we use the likelihood ratio statistic to construct a critical region?`} />
    </SceneFrame>
  );
}

export function TSetsScene() {
  return (
    <SceneFrame kicker="Unknown variance" title="Parameter sets and the unrestricted maximum">
      <Formula
        tex={r`\omega=\{(\mu,\sigma^2):\mu=\mu_0,\ \sigma^2>0\},\qquad\Omega=\{(\mu,\sigma^2):\mu\in\mathbb{R},\ \sigma^2>0\}.`}
      />
      <Formula
        tex={r`L(\mu,\sigma^2)=(2\pi\sigma^2)^{-n/2}\exp\Bigl(-\frac{1}{2\sigma^2}\sum_{i=1}^{n}(X_i-\mu)^2\Bigr).`}
      />
      <P text={r`Under $\Omega$:`} />
      <Formula
        tex={r`\hat\mu=\bar X,\quad\hat\sigma^2=\frac1n\sum_{i=1}^{n}(X_i-\bar X)^2,\quad L(\hat\mu,\hat\sigma^2)=(2\pi\hat\sigma^2)^{-n/2}e^{-n/2}.`}
      />
    </SceneFrame>
  );
}

export function TNullScene() {
  return (
    <SceneFrame kicker="Unknown variance" title={r`Maximum under $H_0:\mu=\mu_0$`}>
      <P text={r`With $\mu=\mu_0$ fixed, the likelihood is maximized over $\sigma^2$ at`} />
      <Formula
        tex={r`\hat\sigma_0^2=\frac1n\sum_{i=1}^{n}(X_i-\mu_0)^2=\hat\sigma^2+(\bar X-\mu_0)^2,`}
      />
      <Formula tex={r`L(\mu_0,\hat\sigma_0^2)=(2\pi\hat\sigma_0^2)^{-n/2}e^{-n/2}.`} />
    </SceneFrame>
  );
}

export function TLambdaScene() {
  return (
    <SceneFrame kicker="Unknown variance" title="The likelihood ratio statistic">
      <Formula
        tex={r`\begin{aligned}
\Lambda&=\frac{L(\mu_0,\hat\sigma_0^2)}{L(\hat\mu,\hat\sigma^2)}=\Bigl(\frac{\hat\sigma_0^2}{\hat\sigma^2}\Bigr)^{-n/2}
=\Bigl[\frac{\hat\sigma^2+(\bar X-\mu_0)^2}{\hat\sigma^2}\Bigr]^{-n/2}\\
&=\Bigl[1+\frac{n(\bar X-\mu_0)^2}{\sum_{i=1}^{n}(X_i-\bar X)^2}\Bigr]^{-n/2}.
\end{aligned}`}
      />
      <P text={r`The inequality $\Lambda\le k$ is equivalent to`} />
      <Formula
        tex={r`\frac{n(\bar X-\mu_0)^2}{\frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar X)^2}\ \ge\ (n-1)\bigl(k^{-2/n}-1\bigr).`}
      />
    </SceneFrame>
  );
}

export function TDistScene() {
  return (
    <SceneFrame kicker="Unknown variance" title="Recognizing the t statistic">
      <P text={r`Under $H_0:\mu=\mu_0$,`} />
      <Formula tex={r`\frac{\sqrt n(\bar X-\mu_0)}{\sigma}\sim\mathrm{N}(0,1),`} />
      <Formula
        tex={r`\frac{(n-1)S^2}{\sigma^2}=\frac{\sum_{i=1}^{n}(X_i-\bar X)^2}{\sigma^2}\sim\chi^2(n-1),`}
      />
      <P text={r`and $\bar X$ and $S^2$ are independent. Hence we can form`} />
      <Formula
        tex={r`\begin{aligned}
T&=\frac{\sqrt n(\bar X-\mu_0)/\sigma}{\sqrt{\sum_{i=1}^{n}(X_i-\bar X)^2/[\sigma^2(n-1)]}}\\
&=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t(n-1).
\end{aligned}`}
      />
      <P text={r`The left-hand side of the inequality on the previous slide is exactly $T^2$.`} />
    </SceneFrame>
  );
}

export function TRegionScene() {
  return (
    <SceneFrame kicker="Unknown variance" title="Critical region for the t test">
      <P text={r`By the likelihood ratio criterion, $H_0$ is rejected if the observed statistic satisfies`} />
      <Formula tex={r`t^2\ge(n-1)\bigl(k^{-2/n}-1\bigr).`} />
      <P text={r`The critical region at significance level $\alpha$ has the form`} />
      <Formula tex={r`C=\bigl\{(x_1,\ldots,x_n):\ |t|\ge t_{\alpha/2}(n-1)\bigr\}.`} />
    </SceneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Part 5 · Summary                                                    */
/* ------------------------------------------------------------------ */

export function ComparisonScene() {
  return (
    <SceneFrame kicker="Summary" title="LRT versus one-sample tests">
      <Table
        headers={["Test", r`$H_0$`, "What the LRT reduces to", "Null distribution"]}
        rows={[
          [
            r`Mean, $\sigma^2$ known`,
            r`$\mu=\mu_0$`,
            r`$-2\ln\Lambda=Z^2$, with $Z=\dfrac{\bar X-\mu_0}{\sigma/\sqrt n}$`,
            r`$Z\sim\mathrm{N}(0,1)$`,
          ],
          [
            r`Mean, $\sigma^2$ unknown`,
            r`$\mu=\mu_0$`,
            r`$\Lambda=\bigl[1+\tfrac{T^2}{n-1}\bigr]^{-n/2}$, with $T=\dfrac{\bar X-\mu_0}{S/\sqrt n}$`,
            r`$T\sim t(n-1)$`,
          ],
          [
            r`Variance, $\mu$ unknown`,
            r`$\sigma^2=\sigma_0^2$`,
            r`$\Lambda=\bigl(\tfrac Wn\bigr)^{n/2}e^{-W/2+n/2}$, with $W=\dfrac{(n-1)S^2}{\sigma_0^2}$`,
            r`$W\sim\chi^2(n-1)$`,
          ],
        ]}
      />
      <P text={r`Most of the tests we have learnt can be considered as special cases of the likelihood ratio test.`} />
    </SceneFrame>
  );
}

export function TakeawaysScene() {
  return (
    <SceneFrame kicker="Summary" title="Takeaways">
      <BulletList
        items={[
          <MathText
            key="a"
            text={r`Recipe: write $\Omega$ and $\omega$, maximize the likelihood over each, form $\Lambda=L(\hat\theta_\omega)/L(\hat\theta_\Omega)\in[0,1]$, and reject $H_0$ when $\Lambda\le k$.`}
          />,
          <MathText
            key="b"
            text={r`Turn $\Lambda\le k$ into an event about a statistic with a known null distribution, then choose the cutoff so that the level is $\alpha$.`}
          />,
          <MathText
            key="c"
            text={r`Known variance: $-2\ln\Lambda=Z^2$, giving the $z$-test. Unknown variance: $\Lambda=[1+T^2/(n-1)]^{-n/2}$, giving the $t$-test.`}
          />,
          <MathText
            key="d"
            text={r`Variance test: $\Lambda$ is a function of $W=\sum(X_i-\bar X)^2/\sigma_0^2\sim\chi^2(n-1)$ and rejects when $W$ is too small or too large.`}
          />,
        ]}
      />
    </SceneFrame>
  );
}
