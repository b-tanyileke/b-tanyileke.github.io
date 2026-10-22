---
title: "Retail Sales & Profitability Intelligence"
summary: "An end-to-end BI project connecting Python and SQLite validation with Tableau dashboards to investigate profitable growth, regional performance, and discount exposure."
date: "2026-10-22"
order: 5
draft: false
tags:
  - Business Intelligence
  - Tableau
  - SQL
  - Python
  - Data Analytics
demoUrl: https://public.tableau.com/views/RetailSalesProfitabilityIntelligence/D01ExecutiveOverview
repoUrl: https://github.com/b-tanyileke/retail-sales-profitability-dashboard
---

## Revenue growth does not always mean profitable growth

I built this project to help executive, finance, and operations stakeholders move from monitoring revenue to investigating weak profit conversion. Using synthetic Tableau Sample Superstore data, I connected source exploration, data validation, SQL analysis, and interactive dashboards into a reproducible BI workflow.

[Explore the live dashboards](https://public.tableau.com/views/RetailSalesProfitabilityIntelligence/D01ExecutiveOverview) · [View code and methodology](https://github.com/b-tanyileke/retail-sales-profitability-dashboard)

![Executive dashboard showing sales, profit, margin, distinct orders, trends and regional comparisons](./executive_overview.png)

## My work

- Explored the Excel source and assessed data quality with Python and pandas.
- Built a SQLite database and analytical views while preserving all 10,194 order lines.
- Reconciled financial metrics and created reproducible Tableau-ready exports.
- Designed executive and diagnostic dashboards with filters, navigation and product drill-downs.
- Validated business findings, decomposed the annual margin change, and documented management investigations.

**Tools:** Excel, Python, pandas, SQLite, SQL, Tableau Public, and Git.

## From source data to decisions

The pipeline preserves three source grains: order lines, regional managers, and order-level return flags. Many-to-one enrichment retains the original financial totals and avoids multiplying records. SQL views provide reusable summaries, and the order-line export supports both dashboards.

I used `COUNTD(Order ID)` for distinct orders and `SUM(Profit) / SUM(Sales)` for aggregate margins. Product investigations retain both Product ID and Product Name because some IDs map to multiple names. Return flags remain order-level indicators rather than assumed refunds or returned products.

The source/database validation suite returned 89 passes, six documented source-data warnings, and no failures during the analytical review. Additional checks reconciled the Tableau CSV to SQLite and verified that category and regional margin decompositions reproduce the company-wide change.

## What the analysis revealed

| Observation | Business implication |
| --- | --- |
| Total sales of $2.33M produced $292.3K profit, a 12.56% margin. | Assess profit conversion alongside revenue. |
| In 2026, sales grew 21.44% and profit grew 16.04%; margin declined from 13.46% to 12.87%. | Growth needs investigation below the company total. |
| Furniture generated $754,747.76 in sales at a 2.61% margin. | Review weak product and region combinations. |
| Central Office Supplies margin fell from 13.92% to 0.07%; South Technology fell from 24.94% to 8.15%. | Prioritize these segments in the year-over-year review. |
| Lines discounted at least 30% recorded -$136,020.69 net profit. | Investigate transaction context and discount exposure; this is not guaranteed recoverable savings. |

The overall margin declined by 0.5986 percentage points. A category decomposition showed that sales mix partly offset the decline; weaker within-category Furniture and Office Supplies margins outweighed Technology's improvement. This separates an accounting explanation of the change from an unsupported claim about its business cause.

## Two views for different decisions

The **Executive Performance Overview** provides core KPIs, monthly and annual trends, regional sales, and category margins. The **Profitability & Discount Diagnostics** view supports investigation through subcategories, a region/category heatmap, discount-level performance, and product detail.

![Profitability diagnostics with loss exposure KPIs, subcategories, regional category margins, discount results and product detail](./profitability_diagnostics.png)

Selecting Central Furniture narrows the investigation to four subcategories. Selecting Furnishings then narrows the product table, exposing losses that are hidden by a company-wide positive Furnishings result.

![Central Furniture investigation with Furnishings selected and the corresponding product table](./central_furniture_investigation.png)

Each dashboard maintains its own date and dropdown filters. Navigation does not synchronize their scope. Diagnostic KPI cards respond to these controls rather than chart drill-down selections; the executive full-dataset finding is deliberately fixed and labeled. The live workbook uses a desktop layout with scrolling.

## Recommendations and limits

The evidence supports reviewing Central Office Supplies, South Technology/Furniture, and the loss-making Central Furniture subcategories. Finance and sales operations should examine product mix, recorded costs, discount levels and transaction circumstances before changing policy.

This is a portfolio demonstration using synthetic data with simulated dates through December 2026. Discount relationships are descriptive, not causal. The project does not claim implemented business improvements or realized savings.

The completed dashboards are published on Tableau Public. Source data, SQL, validation scripts, workbook packages and detailed findings are available in the repository.
