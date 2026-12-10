# Moving from apexcharts-card to CharMeX

This guide turns an existing `custom:apexcharts-card` into a `custom:charmex-card`. Most cards take a few minutes, and you can do it in the card editor or in YAML.

- [Quick start](#quick-start)
- [Card options](#card-options)
- [Series options](#series-options)
- [Time span (`graph_span`, `span`, `offset`)](#time-span)
- [`group_by`](#group_by)
- [`statistics`](#statistics)
- [`data_generator` (price lists and other attributes)](#data_generator)
- [`transform`](#transform)
- [Colours and `color_threshold`](#colours-and-color_threshold)
- [Y-axes](#y-axes)
- [`apex_config`](#apex_config)
- [Not supported](#not-supported)
- [Worked examples](#worked-examples)

See [CONFIGURATION.md](CONFIGURATION.md) for every CharMeX option.

## Quick start

1. Open the dashboard in edit mode and copy the Apex card's YAML (**⋮ → Edit in YAML**) somewhere safe.
2. Add a new **CharMeX** card and pick the same entities.
3. Go through the tables below and set the matching options. They're the same in the editor and in YAML.
4. When the new card looks right, delete the Apex card.

A tip: keep both cards side by side while you compare, then delete the Apex one.

Some differences are worth knowing up front:

- **Start hand-written YAML with `config_version: 2`.** Without it, each series' `type` is ignored. The editor adds it for you.

- **No JavaScript.** CharMeX has no `data_generator`, `transform` or `apex_config` code. The common cases are built in: price lists, multiply/offset, grouping and statistics.
- **Bars sit inside their time slot.** An hourly bar fills 01:00–02:00, and the tooltip says `01:00`. Apex draws the bar centred on 01:00.
- **Live by default.** There's no `update_interval`. The card redraws when an entity changes, and history is fetched again as time moves on.
- **Header values follow the chart colours.** With thresholds, the header number gets the colour of its value.

## Card options

| apexcharts-card | CharMeX | Notes |
|---|---|---|
| `type: custom:apexcharts-card` | `type: custom:charmex-card` | |
| `header.title` | `title` | |
| `header.show: false` | leave `title` out and set every series `in_header: false` | |
| `header.show_states: true` | `in_header: true` on each series you want in the header | See `header_value` in [CONFIGURATION.md](CONFIGURATION.md#header). |
| `header.colorize_states` | default | Header values use the series colour, or the threshold colour of the value. |
| `graph_span` | `span` | See [Time span](#time-span). |
| `span.start` / `span.end` / `span.offset` | `span.start` / `span.end` / `span.offset_*` | See [Time span](#time-span). |
| `chart_type: line` | each series `type: line` (or `area` / `bar`) | `pie`, `donut`, `radialBar` and `scatter` aren't supported. |
| `stacked: true` | the same `stack: <any name>` on each series to stack | |
| `now.show: true` | `now_line: true` | |
| `now.label` | `now_label` | |
| `now.color` | not available | The now line uses the theme's axis colour. |
| `yaxis: [...]` | `y_axes.left` / `y_axes.right` | See [Y-axes](#y-axes). |
| `update_interval` | not needed | The card updates live. |
| `cache` | not needed | |
| `all_series_config` | not available | Set the options on each series. |
| `apex_config.chart.height` | `height` | Pixels of the chart area. In sections view, the card grows to fill its cell. |
| `apex_config.legend.show: false` | `legend: none` | Also `top` / `bottom`. |
| `apex_config.tooltip.enabled: false` | `tooltip: false` | |
| `apex_config.annotations.yaxis` | `annotations` | `[{ y, label, color, axis }]` |
| `layout: minimal` | `compact: true` | Sparkline style, with no axes, legend or padding. |

## Series options

| apexcharts-card series | CharMeX series | Notes |
|---|---|---|
| `entity` | `entity` | |
| `attribute` | `attribute` | Charts an attribute's history instead of the state. |
| `name` | `name` | |
| `color` | `color` | Hex, named colours, or theme variables like `var(--my-colour)`. |
| `type: line` / `area` / `column` | `type: line` / `area` / `bar` | `column` → `bar`. |
| `curve: smooth` / `straight` / `stepline` | `curve: smooth` / `straight` / `step` | |
| `stroke_width` | `width` | |
| `stroke_dash` | `dash` | Dash length in px; `0` = solid. |
| `opacity` | `fill` | Area fill opacity, from `0` to `1`. `fill: 0` on an area gives a plain line. |
| `unit` | `unit` | |
| `float_precision` | `decimals` | |
| `invert: true` | `multiply: -1` | |
| `transform` | `multiply` / `offset` | Only `x * a + b` can be expressed. See [`transform`](#transform). |
| `yaxis_id` | `y_axis: left` / `right` | |
| `group_by` | `group_by` | See [`group_by`](#group_by). |
| `statistics` | `source: statistics` + `stat_type` + `stat_period` | See [`statistics`](#statistics). |
| `data_generator` | `source: attribute_list` | See [`data_generator`](#data_generator). |
| `color_threshold` | `thresholds` | See [Colours](#colours-and-color_threshold). |
| `show.in_chart: false` | `in_chart: false` | Header-only series. |
| `show.in_header: true` / `false` | `in_header` | |
| `show.in_legend: false` | `show_legend: false` | |
| `show.legend_value: false` | default | The legend shows names only. |
| `show.datalabels: true` | `labels: all` | `labels: minmax` labels only the lowest and highest values. |
| `show.extremas: true` | card `markers: { min: true, max: true }` | Pins at the min and max. `markers.values: true` gives plain text instead. |
| `show.header_color_threshold` | default | |
| `show.as_duration` | not available | |
| `extend_to` | not needed | Lines run to the last known value. |
| `offset` (series) | not available | Use the card's `span.offset_*`. |

## Time span

Apex's `graph_span` becomes CharMeX's `span`, which takes a length plus optional alignment:

| apexcharts-card | CharMeX |
|---|---|
| `graph_span: 24h` | `span: { hours: 24 }` |
| `graph_span: 2d` | `span: { days: 2 }` |
| `graph_span: 1w` | `span: { days: 7 }` |
| `graph_span: 1month` | `span: { months: 1 }` |
| `graph_span: 1y` | `span: { months: 12 }` |
| `span.start: day` | `span: { start: day, days: 1 }` |
| `span.end: day` | `span: { end: day, hours: 24 }` |
| `span.offset: +1d` | `span: { ..., offset_days: 1 }` |
| `span.offset: -1h` | `span: { ..., offset_hours: -1 }` |
| `span.offset: -1year` | `span: { ..., offset_months: -12 }` |

The rules:

- With `start`, the window starts at the start of that unit (`hour`, `day`, `week`, `month` or `year`) and runs for the length. Without a length, it runs until now.
- With `end`, the window ends at the end of the current unit (`hour`, `day` or `month`) and reaches back by the length.
- With neither, the window ends now.

Two common setups:

```yaml
# Today 00:00 → tomorrow 00:00 (e.g. today's electricity prices)
span: { start: day, days: 1 }

# Today and tomorrow
span: { start: day, days: 2 }
```

CharMeX can also switch between spans with buttons, which Apex can't do in one card:

```yaml
tabs:
  - { label: 24h, span: { hours: 24 } }
  - { label: 7d,  span: { days: 7 } }
  - { label: 30d, span: { days: 30 } }
```

## group_by

```yaml
# apexcharts-card
group_by: { func: avg, duration: 1h }

# CharMeX
group_by: { minutes: 60, func: avg }
```

| `duration` | `minutes` |
|---|---|
| `5min` | `5` |
| `15min` | `15` |
| `1h` | `60` |
| `1d` | `1440` |
| `7d` | `10080` |

| `func` | CharMeX `func` |
|---|---|
| `avg` / `min` / `max` / `sum` / `first` / `last` | the same |
| `diff` | `delta` (last − first in each bucket) |
| `median` / `raw` | not available |

`group_by.fill` isn't needed: empty buckets stay empty.

Buckets are counted in local time, so days stay aligned through DST changes. Multi-day buckets start at the beginning of the span.

`group_by` can be set on the card, where it applies to all series, or on one series.

> For energy meters (`kWh`, `m³`), prefer [`statistics`](#statistics) with `stat_type: change` over `group_by: diff` on history. It's faster and goes back further than the recorder's history.

## statistics

```yaml
# apexcharts-card
statistics: { type: mean, period: hour }

# CharMeX
source: statistics
stat_type: mean       # mean | min | max | sum | state | change
stat_period: hour     # 5minute | hour | day | week | month
```

Common Apex patterns for energy:

| apexcharts-card | CharMeX |
|---|---|
| `statistics: {type: sum, period: hour}` + `group_by: {func: diff, duration: 1h}` | `stat_type: change`, `stat_period: hour` |
| `statistics: {type: sum, period: day}` + `group_by: {func: diff, duration: 1d}` | `stat_type: change`, `stat_period: day` |
| `statistics: {type: change, period: month}` | `stat_type: change`, `stat_period: month` |

`source`, `stat_type` and `stat_period` can be set on the card, as the default for all series, or per series.

## data_generator

CharMeX doesn't run JavaScript. Most generators read a list attribute, for example the price list from an electricity price integration. For those, use `source: attribute_list`:

```yaml
# apexcharts-card
data_generator: |
  return entity.attributes.raw_today.map((p) => [new Date(p.hour), p.price]);

# CharMeX
source: attribute_list
list_attributes: raw_today
```

- `list_attributes` takes one attribute or a comma-separated list. Lists are joined in order, and when a time appears twice the first list wins. For example, `raw_today, raw_tomorrow, forecast` keeps real prices ahead of the forecast.
- Each item's time key is found automatically: `start`, `hour`, `time`, `datetime`, `date`, `from` or `timestamp`. The value key is `value`, `price`, `state` or `total`. Set `time_key` / `value_key` if yours are named differently.
- Times can be ISO strings, plain dates (`2026-12-10`, read as local midnight) or epoch seconds/milliseconds.
- To turn 15-minute prices into hourly bars, add `group_by: { minutes: 60, func: avg }`.

Typical setups:

| Integration | `list_attributes` |
|---|---|
| Nordpool | `raw_today, raw_tomorrow` |
| Energi Data Service | `raw_today, raw_tomorrow, forecast` |
| Tibber-style `today` / `tomorrow` lists | `today, tomorrow` |

Generators that compute something else, like moving averages, values from several entities, or fixed lists, can't be moved one-to-one. Move the calculation into a template sensor and chart that sensor instead.

## transform

Only linear transforms carry over:

| `transform` | CharMeX |
|---|---|
| `return x * 1000;` | `multiply: 1000` |
| `return x / 1000;` | `multiply: 0.001` |
| `return x - 273.15;` | `offset: -273.15` |
| `return -x;` | `multiply: -1` |
| `return x * 1.25 + 0.5;` | `multiply: 1.25`, `offset: 0.5` |

For anything else, such as conditions or string parsing, use a template sensor.

## Colours and color_threshold

```yaml
# apexcharts-card
color_threshold:
  - { value: 0, color: '#2ecc71' }
  - { value: 2, color: '#f1c40f' }
  - { value: 3, color: '#e74c3c' }

# CharMeX
thresholds:
  mode: step          # step = hard colour bands, gradient = smooth blend
  stops:
    - { value: 0, color: '#2ecc71' }
    - { value: 2, color: '#f1c40f' }
    - { value: 3, color: '#e74c3c' }
```

- `mode: step` suits bars; `gradient` suits lines and areas.
- `relative: true` reads stop values as a percentage of the visible data range. `0` is the lowest value and `100` the highest. This works well for prices that change level from day to day.
- `thresholds` can be set on the card, for every series, or per series.
- The header value and value labels take the colour of their value.
- Extras with no Apex equivalent:
  - `glow`: the blur radius behind lines and bars.
  - `gradient`: a second colour that blends with `color` along the line or bar.

## Y-axes

```yaml
# apexcharts-card
yaxis:
  - { id: temp, min: 0, max: 30, decimals: 0 }
  - { id: hum, opposite: true, min: 0, max: 100 }
series:
  - { entity: sensor.temp, yaxis_id: temp }
  - { entity: sensor.hum,  yaxis_id: hum }

# CharMeX
y_axes:
  left:  { min: 0, max: 30, decimals: 0 }
  right: { min: 0, max: 100, decimals: 0 }
series:
  - { entity: sensor.temp }
  - { entity: sensor.hum, y_axis: right }
```

- Each axis also takes `unit` and `show`.
- Apex's soft limits (`min: '~0'`) aren't supported. Leave `min` / `max` out for automatic scaling.
- CharMeX has two axes, left and right. Several Apex axes on the same side become one axis.

## apex_config

`apex_config` passes options straight to ApexCharts, and CharMeX has no equivalent. The common uses:

| `apex_config` | CharMeX |
|---|---|
| `chart.height` | `height` |
| `legend.show: false` | `legend: none` |
| `legend.position: top` | `legend: top` |
| `tooltip.enabled: false` | `tooltip: false` |
| `dataLabels.enabled: true` | series `labels: all` |
| `annotations.yaxis` | `annotations: [{ y, label, color, axis }]` |
| `plotOptions.bar.columnWidth` | `bar_gap` (gap as % of each slot, 0–80) |
| `xaxis.labels.show: false` / `yaxis.show: false` | `compact: true`, or `y_axes.left.show: false` |
| `grid.show: false` | default |
| `chart.sparkline.enabled: true` | `compact: true` |

## Not supported

- Chart types `pie`, `donut`, `radialBar` and `scatter`.
- `brush` charts.
- JavaScript in `data_generator`, `transform`, formatters or `apex_config`.
- `show.as_duration`, `now.color` and per-series time `offset`.

## CharMeX extras worth adding

These have no Apex equivalent:

- `tabs`: buttons that switch the time span.
- `header_stats`: a header row with ▼ min, Ø average and ▲ max.
- `now_badge`: a pill above the current bar showing its value.
- `day_lines`: dashed lines at midnight.
- `cheapest`: marks the cheapest (or priciest) run of N hours, with an optional footer sentence like "Cheapest 3 hours: tomorrow 02:00–05:00 · avg 1.12 kr".
- `average_line`: a flat line at the average of completed periods.
- `markers.avg`: an average line across the chart.

## Worked examples

### Temperature, last 24 h

```yaml
# apexcharts-card
type: custom:apexcharts-card
header: { show: true, title: Living room, show_states: true }
graph_span: 24h
series:
  - entity: sensor.living_room_temperature
    stroke_width: 2
    float_precision: 1
    show: { extremas: true }
```

```yaml
# CharMeX
type: custom:charmex-card
config_version: 2
title: Living room
span: { hours: 24 }
markers: { min: true, max: true }
series:
  - entity: sensor.living_room_temperature
    type: area
    width: 2
    decimals: 1
    in_header: true
    header_value: state
```

### Hourly energy use today (bars)

```yaml
# apexcharts-card
type: custom:apexcharts-card
graph_span: 1d
span: { start: day }
series:
  - entity: sensor.energy_total
    type: column
    statistics: { type: sum, period: hour }
    group_by: { func: diff, duration: 1h }
```

```yaml
# CharMeX
type: custom:charmex-card
config_version: 2
title: Energy today
span: { start: day, days: 1 }
source: statistics
stat_type: change
stat_period: hour
series:
  - entity: sensor.energy_total
    type: bar
    in_header: true
    header_value: sum
```

### Electricity price today and tomorrow

```yaml
# apexcharts-card
type: custom:apexcharts-card
graph_span: 2d
span: { start: day }
now: { show: true, label: Now }
series:
  - entity: sensor.energi_data_service
    type: column
    data_generator: |
      return [...entity.attributes.raw_today, ...entity.attributes.raw_tomorrow]
        .map((p) => [new Date(p.hour), p.price]);
    color_threshold:
      - { value: 0, color: green }
      - { value: 2, color: orange }
      - { value: 3, color: red }
```

```yaml
# CharMeX
type: custom:charmex-card
config_version: 2
title: Electricity price
span: { start: day, days: 2 }
source: attribute_list
now_badge: true
day_lines: true
cheapest: { hours: 3, marker: true, footer: true }
series:
  - entity: sensor.energi_data_service
    type: bar
    list_attributes: raw_today, raw_tomorrow
    group_by: { minutes: 60, func: avg }
    unit: kr
    decimals: 2
    in_header: true
    header_value: state
    header_stats: true
    thresholds:
      mode: step
      stops:
        - { value: 0, color: green }
        - { value: 2, color: orange }
        - { value: 3, color: red }
```

### Two axes: temperature and humidity

```yaml
# CharMeX
type: custom:charmex-card
config_version: 2
title: Bathroom
span: { hours: 48 }
y_axes:
  left:  { unit: °C, decimals: 0 }
  right: { min: 0, max: 100, unit: '%', decimals: 0 }
series:
  - { entity: sensor.bathroom_temperature, type: line, name: Temp }
  - { entity: sensor.bathroom_humidity, type: area, name: Humidity, y_axis: right, fill: 0.2 }
```

### Sparkline (replacing mini-graph-card or Apex `layout: minimal`)

```yaml
type: custom:charmex-card
config_version: 2
compact: true
height: 70
legend: none
tooltip: false
span: { hours: 24 }
series:
  - entity: sensor.outdoor_temperature
    in_header: true
    header_value: state
    decimals: 0
    thresholds:
      mode: gradient
      stops:
        - { value: -10, color: '#3498db' }
        - { value: 10,  color: '#2ecc71' }
        - { value: 25,  color: '#e67e22' }
```
