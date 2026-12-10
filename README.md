# CharMeX

A chart card for Home Assistant (`custom:charmex-card`) built on ECharts. You set everything up in the card editor; no YAML is needed.

- **Charts:** line, area, bar, horizontal bar and mixed (line + bar).
- **Data:** live state, history, long-term statistics, or a list attribute (for example electricity price lists).
- **Colours:** thresholds (step or gradient), glow and gradients. Theme colours work (`var(--my-colour)`).
- **Header:** values above the chart (current, sum, average, min/max) that follow the chart colours.
- **Markers:** min/max/avg pins, value labels, a now line and badge, and midnight lines.
- **Prices:** cheapest-hours marker with a footer sentence.
- **Layout:** two y-axes, tabs for different time spans, and a compact sparkline mode.
- **Touch:** swipe scrolls the page; tap or hold shows the tooltip.

## Documentation

- [Configuration reference](docs/CONFIGURATION.md): every option, with defaults.
- [Moving from apexcharts-card](docs/MIGRATING-FROM-APEXCHARTS.md): option-by-option mapping and worked examples.

> Beta: shared for testing. Please report problems to the person who invited you.

## Install (Marketplace / HACS)

1. In Home Assistant, open the **Marketplace** (HACS) and choose **⋮ → Custom repositories**.
2. Add `https://github.com/RuneNyhuus/CharMeX-release` and set the type to **Dashboard** (called "Lovelace" or "Plugin" in older versions).
3. Search for **CharMeX**, open it and select **Download**.
4. Reload the browser (on the phone app: **Settings → Companion app → Debugging → Reset frontend cache**).
5. Edit a dashboard, choose **Add card** and search for **CharMeX**.

New versions appear as updates in the Marketplace.

## Manual install

1. Download `charmex.js` from the latest [release](https://github.com/RuneNyhuus/CharMeX-release/releases).
2. Copy it to `/config/www/charmex/charmex.js`.
3. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/charmex/charmex.js` as a JavaScript module.

## Minimal YAML

```yaml
type: custom:charmex-card
config_version: 2
title: Temperature
series:
  - entity: sensor.living_room_temperature
```
