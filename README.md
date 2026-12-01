# STA2002 — Interactive Lectures (CUHK(SZ))

Interactive HTML lecture apps for **STA2002 Probability and Statistics II**. Each topic is a standalone Vite + React + TypeScript webapp in its own folder.

## Lectures

| Topic | Folder | Live (GitHub Pages) | Local dev |
|-------|--------|---------------------|-----------|
| Introduction & Preliminary | [`introduction/`](introduction/) | [Open lecture](https://kwtsang101016.github.io/sta2002/introduction/) | `npm run dev` → http://127.0.0.1:5175 |
| Parameter Estimation | [`parameter-estimation/`](parameter-estimation/) | [Open lecture](https://kwtsang101016.github.io/sta2002/parameter-estimation/) | `npm run dev` → http://127.0.0.1:5176 |
| Confidence Intervals | [`confidence-intervals/`](confidence-intervals/) | [Open lecture](https://kwtsang101016.github.io/sta2002/confidence-intervals/) | `npm run dev` → http://127.0.0.1:5177 |
| Hypothesis Testing | [`hypothesis-testing/`](hypothesis-testing/) | [Open lecture](https://kwtsang101016.github.io/sta2002/hypothesis-testing/) | `npm run dev` → http://127.0.0.1:5178 |
| Order Statistics | [`order-statistics/`](order-statistics/) | [Open lecture](https://kwtsang101016.github.io/sta2002/order-statistics/) | `npm run dev` → http://127.0.0.1:5180 |
| Quantiles and Q-Q Plots | [`quantiles/`](quantiles/) | [Open lecture](https://kwtsang101016.github.io/sta2002/quantiles/) | `npm run dev` → http://127.0.0.1:5181 |
| Distribution-free CIs | [`distribution-free-cis/`](distribution-free-cis/) | [Open lecture](https://kwtsang101016.github.io/sta2002/distribution-free-cis/) | `npm run dev` → http://127.0.0.1:5182 |
| Sign & Wilcoxon Tests | [`sign-wilcoxon/`](sign-wilcoxon/) | [Open lecture](https://kwtsang101016.github.io/sta2002/sign-wilcoxon/) | `npm run dev` → http://127.0.0.1:5183 |
| Goodness-of-fit Test | [`goodness-of-fit/`](goodness-of-fit/) | [Open lecture](https://kwtsang101016.github.io/sta2002/goodness-of-fit/) | `npm run dev` → http://127.0.0.1:5184 |
| Contingency Tables | [`contingency-table/`](contingency-table/) | [Open lecture](https://kwtsang101016.github.io/sta2002/contingency-table/) | `npm run dev` → http://127.0.0.1:5185 |
| One-way ANOVA | [`one-way-anova/`](one-way-anova/) | [Open lecture](https://kwtsang101016.github.io/sta2002/one-way-anova/) | `npm run dev` → http://127.0.0.1:5186 |
| Two-way ANOVA | [`two-way-anova/`](two-way-anova/) | [Open lecture](https://kwtsang101016.github.io/sta2002/two-way-anova/) | `npm run dev` → http://127.0.0.1:5187 |
| Linear Regression | [`linear-regression/`](linear-regression/) | [Open lecture](https://kwtsang101016.github.io/sta2002/linear-regression/) | `npm run dev` → http://127.0.0.1:5188 |
| Likelihood Ratio Tests | [`likelihood-ratio-tests/`](likelihood-ratio-tests/) | [Open lecture](https://kwtsang101016.github.io/sta2002/likelihood-ratio-tests/) | `npm run dev` → http://127.0.0.1:5189 |
| Course Calendar | [`calendar/`](calendar/) | [Open calendar](https://kwtsang101016.github.io/sta2002/calendar/) | `npm run dev` → http://127.0.0.1:5179 |

**Course hub:** https://kwtsang101016.github.io/sta2002/

## Quick start

Each app is independent. From the app folder:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

From the repo root you can also run:

```bash
npm run dev:intro
npm run dev:pe
npm run dev:ci
npm run dev:ht
npm run dev:os
npm run dev:qq
npm run dev:cal
npm run build:all
```

## Adding a new topic

1. Copy an existing app folder (e.g. `introduction/`) and rename it.
2. Update `package.json`, ports in `vite.config.ts`, and lecture content.
3. Add a row to the table above in this README.
4. Add the app to `.github/workflows/deploy.yml` and a card in `site/index.html`.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- Math via [KaTeX](https://katex.org/)
- PDF handout export via `html2canvas` + `jspdf` (one slide per page, scaled to fit A4)
