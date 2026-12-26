# Hourloom CLI

Find the UTC hours that two cities share on a given 2027 date. Returns JSON with each time window, total minutes, the last date the schedule stays the same, and a link to the interactive planner. Covers 7,750 pairs of 125 cities.

[City list and planner](https://hourloom.top/#cities) | [Calendar and method](https://hourloom.top/data/) | [JSON](https://hourloom.top/overlaps-2027.json) | [CSV](https://hourloom.top/overlaps-2027.csv)

## Embed in a website

[Live preview and HTML generator](https://hourloom.top/integrations/) · [Browser extension](https://hourloom.top/integrations/#extension)

Use [embed.mjs](./embed.mjs) in a static site build or a JavaScript application. No packages, credentials or build-time network requests. Example:

```js
import { embed } from './embed.mjs';
const html = embed({ a: 'london', b: 'tokyo', lang: 'en', theme: 'dark' });
console.log(html);
```

Paste the generated iframe into a page that permits frames from `https://hourloom.top`. It loads a hosted tool when viewed. The next slot uses weekdays from 09:00 to 17:00 in both cities, not actual calendars. Choose `en`, `ru`, `es` or `zh`, and `light` or `dark`. Unrecognized options for these fields and unknown slugs are rejected. The offline toolbar ZIP is a separate manual install, not an app store listing.

## Check a work week in your agent

[Connect Claude Code, Cursor, Codex or ChatGPT](https://hourloom.top/from-hourloom-cli/#install) · [Network and release checks](https://chainfold.top/from-hourloom-cli/) · [Health checks](https://github.com/NikitaPichuev/chainfold-cli/actions/workflows/services.yml)

The planner and Chainfold share one read-only MCP server. Install it once. The CLI below still works independently. No calendar permissions or participant details are needed.

> Use plan for London and New York, March 19 through March 22, 2027 UTC. Both teams work Monday to Friday, 09:00-17:00 local. Find a 60-minute call. Report every eligible date and the first start in each city.

Expected: Friday the 19th and Monday the 22nd. The earliest start each day is 13:00 in London and 09:00 in New York. The Saturday and Sunday must not appear. This checks working hours, not real calendar availability.

## Test a workshop across midnight

> Sydney and Auckland work 09:00-17:00 local. Can five uninterrupted hours fit entirely on January 13, 2027 UTC? Try the same date in Sydney instead, then July 14 UTC. Give the longest block and the earliest valid slot with dates at both ends in all three zones.

All three have 360 shared minutes. The longest blocks are 240, 360 and 300 minutes respectively. For the Sydney date, check January 12 and 13 UTC together: 22:00 on the 12th to 03:00 on the 13th works. July 14 UTC fits exactly at 00:00-05:00.

## Use with an AI assistant

[Plan a recurring call with your assistant](https://promptbrowse.com/p/HIHZc5TH) (no install). Enter two supported cities, dates in 2027 and the duration in minutes, then copy the prompt or choose **Open in ChatGPT**. No attendee names needed.

[Review the Hourloom meeting window skill](skills/hourloom-meeting-window/SKILL.md).
It uses the public calendar or a local copy. No calendar access, invitations or private meeting data are needed.

> Find a fixed 60-minute UTC slot for London, New York and Berlin on March 10, 17 and 31, 2027. Use 09:00 to 17:00 local hours. Show the start and end in each city, including any clock changes.

The common window across the three dates is 14:00 to 15:00 UTC. Adding Berlin rules out a 15:00 UTC start on March 31.

Optional installation for compatible agents:

```sh
npx skills add NikitaPichuev/hourloom-cli --skill hourloom-meeting-window
```

Only the linked SKILL.md is licensed under MIT. This does not license the CLI, website or data.

## The March scheduling trap

New York and London change clocks on different weekends. For a fixed 09:00 to 17:00 workday, the shared time is **14:00 to 17:00 UTC** on March 10, **13:00 to 17:00 UTC** on March 17 and **13:00 to 16:00 UTC** on March 31. Compare the dates yourself with Node.js 22+:

```sh
node hourloom.mjs london new-york 2027-03-10
node hourloom.mjs london new-york 2027-03-17
node hourloom.mjs london new-york 2027-03-31
```

## Offline

Download the JSON once and pass it as the last argument to work offline:

```sh
node hourloom.mjs kathmandu london 2027-07-14 overlaps-2027.json
```

No packages or signup. Without a local file the CLI fetches the public calendar once. The date and cities stay local. An empty list means no common working hours. All windows are end-exclusive. Dates are in UTC, not the local calendar of either participant. The 15-minute model uses IANA time zones and includes weekends and holidays. Confirm availability and local dates before booking.
