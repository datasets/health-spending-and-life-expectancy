In 2023 the United States spent two and a half times as much per person on health as Japan ($13,500 against $5,400 at purchasing power parity), and Americans lived almost six years less (78 against 84). Health spending and life expectancy for 217 countries and territories, 2000–2024. The files pair purchasing-power-adjusted spending with life expectancy in the same year, using World Bank World Development Indicators. Health expenditure comes from WHO; life expectancy comes from the UN, national statistical offices and Eurostat.

## What stands out

In 2023 the United States spent about 13,500 international dollars per person on health, compared with Japan's 5,400: roughly two and a half times as much. Life expectancy was 78.4 years in the US and 84.0 in Japan, a gap of about 5.7 years. These are same-year observations, not evidence that spending causes the difference.

The time series lets you follow each country through the pandemic and recovery rather than compare isolated latest values. The cross-country chart uses 2023, with matched spending and life-expectancy values for 192 countries and territories; only 22 have both in 2024 in this snapshot.

## Stories from this data

- [Why do the Japanese live five years longer than Americans?](https://datahub.io/blog/us-japan-life-gap): A Japanese baby born in 2024 could expect to reach 84 and an American one 79. People point to sushi, guns or the price of a doctor. We split the gap up by what people die of.

## Data

| File | Contents |
|---|---|
| `data/country-year.csv` | 5,425 country-year rows, 2000–2024; includes rows with at least one reported indicator. |
| `data/comparison.csv` | 192 countries and territories with both PPP spending and life expectancy in 2023. |
| `data/selected-countries.csv` | Canada, France, Germany, Japan, the United Kingdom and the United States over time; an illustrative selection, not an exhaustive peer group. |

All files use `country_code`, `country`, `year`, `health_spending_per_person_ppp`, `health_spending_pct_gdp` and `life_expectancy_years`. Blank means missing, never zero. World Bank regional and income-group aggregates are excluded. Economy codes and names follow the World Bank, including territories.

The comparison year is the most recent with at least 100 matched countries and territories. Individual 2024 observations remain in the full file. No values are imputed, averaged or carried forward; the country/year join preserves each indicator's reported precision.

## Definitions and limitations

- **Spending:** current health expenditure covers health goods and services consumed during the year, excluding capital investment. PPP international dollars adjust for differences in price levels across countries. They are current-price values, so changes over time include inflation; they are not constant dollars or market-exchange-rate US dollars. The second spending column is expenditure as a percentage of GDP.
- **Life expectancy:** the years a newborn would live if the year's mortality rates persisted. It is a period measure, not a prediction of how long a particular child will live. Estimates and historical values can be revised; the source metadata notes interpolation for some UN series.
- **Interpretation:** healthcare spending is only one influence on mortality. Income, age patterns, violence, behaviours, public health and the pandemic also matter. The charts establish no causal effect, efficiency ranking or spending-predicted lifespan.
- **Source anomalies:** the WDI life-expectancy series contains sharp historical drops, including Central African Republic in 2009 (14.7 years) and 2022 (18.8 years), followed by large rebounds. These values match the live source and are retained verbatim, but their underlying estimates have not been independently validated. Investigate the provider estimates before interpreting such jumps.
- **Coverage:** spending generally ends in 2023; a subset has 2024. Life-expectancy coverage is broader. Missing indicators stay visible in the full file.

For financing sources and out-of-pocket spending, see the separate [Health Spending by Country](https://datahub.io/core/health-spending-by-country) dataset.

## Source and licence

[World Bank World Development Indicators](https://databank.worldbank.org/source/world-development-indicators), retrieved 10 December 2026; the API snapshot reports last updated 11 November 2026. Indicators: [SH.XPD.CHEX.PP.CD](https://data.worldbank.org/indicator/SH.XPD.CHEX.PP.CD), [SH.XPD.CHEX.GD.ZS](https://data.worldbank.org/indicator/SH.XPD.CHEX.GD.ZS) and [SP.DYN.LE00.IN](https://data.worldbank.org/indicator/SP.DYN.LE00.IN). Original providers: WHO Global Health Expenditure Database; UN Population Division, national statistical offices and Eurostat for life expectancy.

Each indicator's World Bank metadata explicitly states **CC BY 4.0**. Credit the World Bank and original providers; the [World Bank additional terms](https://data.worldbank.org/summary-terms-of-use) apply. This package selects and joins those WDI series, preserving values. It does not imply endorsement by any source institution. Licensing evidence and raw API responses are archived in the [GitHub repository](https://github.com/datasets/health-spending-and-life-expectancy).

## Upkeep and reproducibility

This is a **frozen snapshot** retrieved on 10 December 2026. It has no scheduled refresh. In the repository, `node build.mjs` rebuilds all CSVs offline from the hashed archive; `node scripts/fetch.mjs --refresh` obtains a new snapshot. Any future refresh must run the DataPressr data gate before committing and recheck the dated comparison and headline. The check-on-push workflow validates the package and data.
