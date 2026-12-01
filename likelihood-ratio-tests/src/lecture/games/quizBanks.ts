import type { QuizQuestion } from "./quizOrder";

const r = String.raw;

export const LRT_QUIZ_INTRO = r`Check the main ideas: the range of $\Lambda$, when to reject, the parameter sets $\omega$ and $\Omega$, and how the $z$, $t$ and $\chi^2$ tests arise from $\Lambda\le k$.`;

export const LRT_QUIZ: QuizQuestion[] = [
  {
    id: "range",
    prompt: r`Which statement about the likelihood ratio $\Lambda=L(\hat\theta_\omega)/L(\hat\theta_\Omega)$ is correct?`,
    choices: [
      {
        text: r`$0\le\Lambda\le 1$, and a small value of $\Lambda$ leads to rejection of $H_0$`,
      },
      {
        text: r`$0\le\Lambda\le 1$, and a large value of $\Lambda$ leads to rejection of $H_0$`,
        why: r`A value of $\Lambda$ near $1$ means the restricted maximum is almost as large as the unrestricted one, which supports $H_0$.`,
      },
      {
        text: r`$\Lambda\ge 1$ always, because maximizing over a larger set can only increase the likelihood`,
        why: r`The larger set $\Omega$ is in the denominator, so $\Lambda\le 1$.`,
      },
      {
        text: r`$\Lambda$ can be negative when the data are far from $H_0$`,
        why: r`$\Lambda$ is a ratio of two likelihoods, which are nonnegative.`,
      },
    ],
    answer: 0,
    explain: r`Since $\omega\subset\Omega$, $L(\hat\theta_\omega)\le L(\hat\theta_\Omega)$, so $0\le\Lambda\le 1$. The critical region is $\{\Lambda\le k\}$ with $0<k<1$.`,
  },
  {
    id: "sets",
    prompt: r`For $X_1,\ldots,X_n\overset{\mathrm{iid}}{\sim}\mathrm{N}(\mu,\sigma^2)$ with both parameters unknown, testing $H_0:\mu=\mu_0$ against $H_1:\mu\ne\mu_0$, the sets are`,
    choices: [
      {
        text: r`$\omega=\{(\mu_0,\sigma^2):\sigma^2>0\}$ and $\Omega=\{(\mu,\sigma^2):\mu\in\mathbb{R},\sigma^2>0\}$`,
      },
      {
        text: r`$\omega=\{(\mu_0,\sigma_0^2)\}$ and $\Omega=\{(\mu,\sigma^2):\mu\in\mathbb{R},\sigma^2>0\}$`,
        why: r`$\sigma^2$ is unknown and not specified by $H_0$, so it stays free in $\omega$.`,
      },
      {
        text: r`$\omega=\{(\mu,\sigma^2):\mu\ne\mu_0,\sigma^2>0\}$ and $\Omega=\{(\mu_0,\sigma^2):\sigma^2>0\}$`,
        why: r`The roles are reversed: $\omega$ is the set described by $H_0$ and sits inside $\Omega$.`,
      },
      {
        text: r`$\omega=\Omega=\{(\mu,\sigma^2):\mu\in\mathbb{R},\sigma^2>0\}$`,
        why: r`Then $\Lambda\equiv 1$ and no data could ever reject $H_0$.`,
      },
    ],
    answer: 0,
    explain: r`$H_0$ fixes only $\mu=\mu_0$, so $\sigma^2$ remains unrestricted in $\omega$. The unrestricted maximum uses $\hat\mu=\bar X$, the restricted one uses $\hat\sigma_0^2=\frac1n\sum(X_i-\mu_0)^2$.`,
  },
  {
    id: "z-test",
    prompt: r`$X_i\sim\mathrm{N}(\mu,\sigma^2)$ with $\sigma^2$ known, $H_0:\mu=\mu_0$ against $H_1:\mu\ne\mu_0$. The likelihood ratio test rejects when`,
    choices: [
      {
        text: r`$|\bar X-\mu_0|\ge z_{\alpha/2}\,\sigma/\sqrt n$, because $-2\ln\Lambda=\bigl(\frac{\bar X-\mu_0}{\sigma/\sqrt n}\bigr)^2$`,
      },
      {
        text: r`$|\bar X-\mu_0|\ge t_{\alpha/2}(n-1)\,\sigma/\sqrt n$`,
        why: r`$\sigma$ is known, so the standardized mean is exactly $\mathrm{N}(0,1)$ and a $z$ cutoff is used, not a $t$ cutoff.`,
      },
      {
        text: r`$\Lambda\ge k$ for a constant $k$`,
        why: r`Rejection happens for small $\Lambda$, i.e. $\Lambda\le k$.`,
      },
      {
        text: r`$\bar X-\mu_0\ge z_{\alpha}\,\sigma/\sqrt n$ (one-sided)`,
        why: r`$\Lambda$ depends on $(\bar X-\mu_0)^2$, so both tails reject; the alternative here is two-sided.`,
      },
    ],
    answer: 0,
    explain: r`$\Lambda=\exp\{-n(\bar X-\mu_0)^2/(2\sigma^2)\}$, so $\Lambda\le k$ iff $|\bar X-\mu_0|/(\sigma/\sqrt n)\ge\sqrt{-2\ln k}$. Setting $\sqrt{-2\ln k}=z_{\alpha/2}$ gives level $\alpha$.`,
  },
  {
    id: "t-test",
    prompt: r`With $\sigma^2$ unknown, the likelihood ratio for $H_0:\mu=\mu_0$ is $\Lambda=\bigl[1+\frac{T^2}{n-1}\bigr]^{-n/2}$ with $T=\frac{\bar X-\mu_0}{S/\sqrt n}$. Then $\Lambda\le k$ is equivalent to`,
    choices: [
      {
        text: r`$|T|\ge c$ for some $c$, so the cutoff is $t_{\alpha/2}(n-1)$`,
      },
      {
        text: r`$|T|\le c$ for some $c$`,
        why: r`$\Lambda$ decreases as $T^2$ grows, so small $\Lambda$ means large $|T|$.`,
      },
      {
        text: r`$|T|\ge c$ with cutoff $z_{\alpha/2}$`,
        why: r`$T$ has a $t(n-1)$ law under $H_0$ because $\sigma$ is estimated by $S$.`,
      },
      {
        text: r`$|T|\ge c$ with cutoff $t_{\alpha/2}(n)$`,
        why: r`The degrees of freedom are $n-1$, from $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$.`,
      },
    ],
    answer: 0,
    explain: r`$\Lambda$ is a decreasing function of $T^2$, so $\Lambda\le k$ iff $T^2\ge(n-1)(k^{-2/n}-1)$, that is $|T|\ge c$. With $T\sim t(n-1)$ under $H_0$, take $c=t_{\alpha/2}(n-1)$.`,
  },
  {
    id: "var-test",
    prompt: r`For $H_0:\sigma^2=\sigma_0^2$ against $H_1:\sigma^2\ne\sigma_0^2$ (with $\mu$ unknown), let $W=\sum(X_i-\bar X)^2/\sigma_0^2$. The likelihood ratio test rejects when`,
    choices: [
      {
        text: r`$W\le c_1$ or $W\ge c_2$, where $W\sim\chi^2(n-1)$ under $H_0$`,
      },
      {
        text: r`only $W\ge c_2$`,
        why: r`$\Lambda=(W/n)^{n/2}e^{-W/2+n/2}$ is also small when $W$ is far below $n$, so the small tail rejects as well.`,
      },
      {
        text: r`$W\le c_1$ or $W\ge c_2$, where $W\sim\chi^2(n)$ under $H_0$`,
        why: r`$\mu$ is estimated by $\bar X$, which costs one degree of freedom: $\chi^2(n-1)$.`,
      },
      {
        text: r`$|W-n|\le c$`,
        why: r`Values of $W$ near $n$ give $\Lambda$ near $1$, which supports $H_0$.`,
      },
    ],
    answer: 0,
    explain: r`$\Lambda$ equals $1$ at $W=n$ and decreases on both sides, so $\Lambda\le k$ means $W\le c_1$ or $W\ge c_2$. An equal-tail choice is $c_1=\chi^2_{1-\alpha/2}(n-1)$ and $c_2=\chi^2_{\alpha/2}(n-1)$.`,
  },
];
