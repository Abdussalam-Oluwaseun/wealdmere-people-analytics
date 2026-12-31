# Wealdmere People Analytics

A Microsoft Fabric app that reviews 33 months of workforce data and turns it into six priorities for the 2027 people plan. Built for the DataDNA December 2026 challenge.

**Did the store rota and pay reset work, and where is the company still losing people?**

![The Reset page: store turnover fell from 41.8% to 24.4%](docs/screenshots/reset.webp)

> **Synthetic data, DataDNA December 2026 challenge.** Wealdmere Group is a fictional UK retailer. No real employer or employee is described.

## Key findings

| Question | Finding |
| --- | --- |
| Did the reset work? | Annualised voluntary turnover in stores fell 17.4 points, from 41.8% to 24.4%. Sites that did not get the reset fell 1.5 points. |
| Where are people leaving? | 52% of people who resigned did so within their first year. |
| Which hiring channels work? | Employee referrals led, with 92% of offers accepted. 21% of referred hires resigned in year one, against 54% from job boards. |
| Where is absence highest? | Night shifts at the distribution centres lost 5.8% of working days to sickness, against 2.7% company-wide. |
| What drives the pay gap? | The 6.3% median gender pay gap is mainly about who works in which grade. Women are 65% of the entry grade and 39% of grades G5 to G8. |

**Recommendation:** keep the reset, pilot it at sites that did not get it, and make the first year the focus of the 2027 plan.

This is a before-and-after comparison, not a controlled trial, so other changes that affected only stores could explain part of the result.

## Screenshots

**Monthly turnover, stores against comparison sites**

![Line chart of monthly turnover for stores and comparison sites](docs/screenshots/turnover-trend.webp)

**Offer acceptance against first-year resignation, by hiring channel**

![Scatter chart of hiring channels, with employee referral ahead](docs/screenshots/hiring.webp)

**Pay gap and share of women, by grade**

![Bar charts of the pay gap and the share of women in each grade](docs/screenshots/pay.webp)

## How it works

- **Live figures:** DAX queries read every number from a Power BI semantic model when the page loads.
- **Findings that check themselves:** each written finding is tested against the current data. If a refresh no longer supports it, neutral wording replaces it.
- **Limits and method included:** each topic page says what the data cannot show and how the figures were measured.
- **Store by store:** the turnover chart can be filtered to any of the 60 stores.
- **Private by default:** people sign in with Microsoft, and queries run with their own access to the model.

**Built with** Microsoft Fabric, Power BI, DAX, React, TypeScript, Vega-Lite and Tailwind CSS, starting from Microsoft's Rayfin app template.

## Where to look

| Path | Contents |
| --- | --- |
| `packages/frontend/src/content/review.ts` | Findings, the checks behind them, limits and methods |
| `packages/frontend/src/queries/` | DAX queries and chart definitions |
| `packages/frontend/src/pages/` | Summary, topic, plan and method pages |
| `rayfin/rayfin.yml` | Fabric services and the semantic model connection |

## Running it

You need Node.js 22.13 or later, and a Fabric account with access to a matching semantic model. The dataset and the model are not included in this repository. To use your own copy of the model, change `workspaceId` and `itemId` in `rayfin/rayfin.yml`.

```sh
npm install
npx rayfin login
npm run dev
```

Run the tests with `npm test`.

## Author

Abdussalam Abdulmujeeb: [GitHub](https://github.com/Abdussalam-Oluwaseun) · [LinkedIn](https://www.linkedin.com/in/abdussalamabdulmujeeb/)

The template code is under the [MIT License](LICENSE), copyright Microsoft Corporation.
