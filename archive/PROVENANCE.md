# Provenance

Retrieved 2026-12-10 from World Bank API v2, WDI source 2. Exact URLs, byte counts, times and SHA-256 digests are in manifest.json. All series observations report lastupdated 2026-11-11. The country API supplies economy names/codes and the aggregate exclusion (region.id = NA). Data are joined on country and year; no source value is changed.

The three *-extended-metadata.json responses each state License_Type = CC BY-4.0 and License_URL = https://datacatalog.worldbank.org/public-licenses#cc-by. No per-indicator exception is stated. The public indicator pages also display CC BY-4.0. World Bank summary terms: https://data.worldbank.org/summary-terms-of-use ; attribution includes the Bank and original providers. Health source: WHO GHED. Life-expectancy sources: UN World Population Prospects, NSOs, Eurostat. PPP values are current international dollars; metadata names ICP 2017, OECD and fallback estimates, not a constant-price series.

The archive includes all 6,916 observations per indicator (including nulls and aggregates) for 2000–2025. All responses fit one page and are checked against the declared total. Non-null country observations stop in 2024. The build selects the latest year with at least 100 matched countries for the comparison, 2023 in this snapshot; 2024 has only 22 matched economies. This avoids silently comparing different latest years.
