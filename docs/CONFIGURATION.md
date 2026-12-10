# CharMeX configuration reference

Every option can be set in the card editor. This page lists the YAML names, defaults and what each one does.

The editor has four tabs:

- **Chart:** span, data source, markers, tabs and the cheapest window.
- **Series:** entities and how each is drawn.
- **Axes:** y-axes, stacking and scaling.
- **Colours:** colours, thresholds and glow.

Coming from apexcharts-card? See [MIGRATING-FROM-APEXCHARTS.md](MIGRATING-FROM-APEXCHARTS.md).

## Card

| Option | Default | Description |
|---|---|---|
| `type` | | `custom:charmex-card` |
| `config_version` | | **Always put `config_version: 2` in hand-written YAML.** The editor adds it for you. Without it, the card reads the YAML as the old v1 format: each series' `type` is ignored and the card-level `chart` (`line`/`area`/`bar`/`mixed`) decides how everything is drawn. |
| `title` | none | Card title. |
| `height` | `220` | Chart height in px. In a sections view, the card grows to fill its grid cell. |
| `span` | `{ hours: 24 }` | Time window. See [Span](#span). |
| `tabs` | `[]` | Buttons that switch the span: `[{ label, span }]`. |
| `source` | `history` | Default data source for all series. See [Data](#data). |
| `stat_type` | `mean` | For `source: statistics`. |
| `stat_period` | `hour` | For `source: statistics`. |
| `group_by` | none | Default bucketing for all series. See [group_by](#group_by). |
| `horizontal` | `false` | Horizontal bars. Every series is drawn as a bar. |
| `bar_gap` | `30` | Gap between bars, as a % of each slot (0–80). |
| `legend` | `bottom` | `top`, `bottom` or `none`. |
| `tooltip` | `true` | Show the tooltip on hover, tap or hold. |
| `compact` | `false` | Sparkline: no axes, legend or padding; transparent background. |
| `y_axes` | | `{ left: Axis, right: Axis }`. See [Axes](#axes). |
| `thresholds` | none | Default colour thresholds for all series. See [Thresholds](#thresholds). |
| `markers` | all off | `{ min, max, values, avg, avg_color }`. See [Markers](#markers). |
| `annotations` | `[]` | Horizontal lines: `[{ y, label, color, axis: left/right }]`. |
| `now_line` | `false` | Vertical line at the current time. |
| `now_label` | none | Text on the now line or badge. The badge says `Now` when this is unset. |
| `now_badge` | `false` | Pill with the current value above the point or bar that holds now. |
| `day_lines` | `false` | Dashed vertical line at each local midnight. |
| `cheapest` | none | See [Cheapest window](#cheapest-window). |
| `series` | `[]` | List of series. See [Series](#series). |

## Span

| Key | Description |
|---|---|
| `hours`, `days`, `months` | Length of the window. They can be combined. |
| `start` | `hour`, `day`, `week`, `month` or `year`. The window starts at the start of this unit and runs for the length; with no length, it runs until now. |
| `end` | `hour`, `day` or `month`. The window ends at the end of the current unit and reaches back by the length. |
| `offset_hours`, `offset_days`, `offset_months` | Shift the whole window; negative values go back. |

With neither `start` nor `end`, the window ends now.

```yaml
span: { hours: 24 }                 # last 24 hours
span: { start: day, days: 1 }       # today 00:00–24:00
span: { start: day, days: 2 }       # today and tomorrow
span: { start: month, months: 1 }   # this calendar month
span: { end: day, days: 7 }         # the 7 days up to tonight
span: { start: day, days: 1, offset_days: -1 }   # yesterday
```

## Data

`source` can be set on the card, as the default, or on each series.

| `source` | Reads | Extra options |
|---|---|---|
| `history` | The recorder history of the state, or of `attribute`. | `group_by` |
| `statistics` | Long-term statistics. These are fast and go back further than the history. | `stat_type`: `mean`, `min`, `max`, `sum`, `state` or `change`. `stat_period`: `5minute`, `hour`, `day`, `week` or `month`. |
| `live` | Only the current state. Use it for header-only values. | |
| `attribute_list` | A list stored in an attribute, such as electricity price lists. | `list_attributes`, `time_key`, `value_key` |

For energy meters, use `stat_type: change`. It gives the consumption per period.

**attribute_list details:**

- `list_attributes` takes one name or a comma-separated list, for example `raw_today, raw_tomorrow, forecast`.
- Lists are joined in order. When a time appears twice, the first list wins.
- The time key is found automatically: `start`, `hour`, `time`, `datetime`, `date`, `from` or `timestamp`. The value key is `value`, `price`, `state` or `total`. Override them with `time_key` / `value_key`.
- Times can be ISO strings, plain dates (read as local midnight) or epoch seconds/milliseconds.

### group_by

```yaml
group_by: { minutes: 60, func: avg }
```

- `minutes` is the bucket size: `60` = hour, `1440` = day, `10080` = week.
- `func` is `avg`, `min`, `max`, `sum`, `first`, `last` or `delta` (last − first).
- Buckets are counted in local time, so days stay aligned through DST changes. Multi-day buckets count from the start of the span.

Bars are drawn inside their bucket. An hourly bar fills 01:00–02:00, and the tooltip shows `01:00`.

## Series

| Option | Default | Description |
|---|---|---|
| `entity` | | Entity id. |
| `attribute` | none | Chart this attribute's history instead of the state. |
| `name` | friendly name | Legend and tooltip name. |
| `type` | `area` | `line`, `area` or `bar`. You can mix types in one card. |
| `color` | theme palette | Any CSS colour, or `var(--theme-variable)`. |
| `gradient` | none | Second colour that blends with `color` along the line or bar. |
| `glow` | `6` | Blur radius of the glow behind the line or bar; `0` = off. |
| `width` | `2` | Line width. |
| `dash` | `0` | Dash length in px; `0` = solid. |
| `curve` | `smooth` | `smooth`, `straight` or `step`. |
| `fill` | `0.35` | Area fill opacity (0–1). |
| `y_axis` | `left` | `left` or `right`. |
| `stack` | none | Series with the same `stack` name are stacked. |
| `multiply` | `1` | Value × multiply … |
| `offset` | `0` | … + offset. |
| `unit` | entity unit | Display unit (header, tooltip and labels), for example `kr`. |
| `decimals` | auto | Decimals shown in the header, tooltip and labels. |
| `thresholds` | card's | Per-series thresholds. |
| `labels` | `none` | Value labels: `none`, `all` or `minmax`. |
| `label_direction` | `auto` | `auto`, `horizontal` or `vertical`. `auto` turns labels vertical when bars are too narrow. |
| `in_chart` | `true` | `false` = header only. |
| `show_legend` | `true` | Show this series in the legend. |
| `show_tooltip` | `true` | Include this series in the tooltip. |
| `average_line` | `false` | Draw a flat line at the average of completed buckets instead of the data. |
| `source`, `stat_type`, `stat_period`, `group_by`, `list_attributes`, `time_key`, `value_key` | card's | Per-series data overrides. |

### Header

| Option | Default | Description |
|---|---|---|
| `in_header` | `false` | Show this series' value in the header. |
| `header_value` | `last` | `state` (current entity state), `last`, `sum`, `avg`, `min`, `max` or `delta` (last − first), all over the visible window. |
| `header_stats` | `false` | Row with ▼ min, Ø average and ▲ max of the window. |
| `header_stat_times` | `true` | Show the time of the min and max in that row. |
| `header_color` | threshold or series colour | Fixed header text colour. |

## Axes

```yaml
y_axes:
  left:  { min: 0, max: 30, unit: °C, decimals: 0, show: true }
  right: { min: 0, max: 100, unit: '%' }
```

- Leave `min` / `max` out for automatic scaling.
- The right axis appears when any series has `y_axis: right`.

## Thresholds

```yaml
thresholds:
  mode: step        # step = colour bands, gradient = smooth blend
  relative: false   # true = values are % of the visible range (0 = lowest, 100 = highest)
  stops:
    - { value: 0, color: '#2ecc71' }
    - { value: 2, color: '#f1c40f' }
    - { value: 3, color: '#e74c3c' }
```

- Set thresholds on the card (all series) or per series.
- Header values and value labels take the colour of their value.

## Markers

| Key | Description |
|---|---|
| `max` / `min` | Pin at the highest / lowest point. |
| `values` | Plain min/max numbers on each series that has `labels: none`. |
| `avg` | Dashed average line. |
| `avg_color` | Colour of the average line. |

## Cheapest window

Marks the cheapest (or most expensive) run of consecutive hours from now on, within the visible range.

```yaml
cheapest:
  hours: 3          # length of the window
  series: 0         # which chart series to search (0 = first)
  find: lowest      # lowest | highest
  marker: true      # highlight the bars in the chart
  footer: true      # sentence under the chart
```

The footer reads like "Cheapest 3 hours: tomorrow 02:00–05:00 · avg 1.12 kr". It is in Danish when Home Assistant's language is Danish, and in English otherwise.

## Touch

- Swiping over a chart scrolls the page.
- Tap, or hold and drag, to show the tooltip.
- Tap outside the chart to hide it.
- Tapping a legend entry hides or shows that series.
