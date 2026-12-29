# Design System — Operations Dossier

Visual identity for `eloho.dev` (Eloho Kennedy — Software Developer building internal web applications that replace manual workflows).

## Physical Scene & Color Strategy
- **Use scene**: Operations directors, founders, HR managers, and hiring managers reviewing the site on bright office monitors or phones during the workday.
- **Strategy**: Committed warm-office palette with full-bleed Archival Cobalt blue bands owning the Proof Dossier and Closing CTA sections.

### Tokens
| Role | Hex | Usage |
|---|---|---|
| Ground (Warm Alabaster) | `#F5F4F0` | Primary page canvas, Navbar (top), Workflow Stage, Process, Archive, Footer |
| Surface (Crisp Paper) | `#FCFBFA` | Bottlenecks band, How I Help, open Dossier sheets, Testimonials, FAQ, Dialogs |
| Folder Stock | `#EAE8E1` / `#E0DDD4` | Inactive manila folder tabs, segmented switch tracks, step badges |
| Brand Blue (Archival Cobalt) | `#1B3B6F` (`#132B52` hover) | Primary CTAs, full-bleed Proof & CTA bands, active tabs, positive states |
| Soft Blueprint Wash | `#E6EEF8` (`#2E5082` subtext) | Positive status pills, verified tags, Net Proceeds highlight |
| Ink Primary | `#141513` | Headings and primary copy on light grounds (~15:1 contrast) |
| Ink Secondary | `#4A4943` / `#5A5850` | Body descriptions and metadata on light grounds (>7:1 contrast) |
| Light Ink on Brand Blue | `#F7F5F0` / `#CBD8EC` | Headings and body copy on `#1B3B6F` bands (>7:1 contrast) |
| Signal Stamp (Terracotta) | `#B54422` | Manual/before states, pending flags, form validation errors |
| Working App Surface | `#FFFFFF` | Daytime internal web app interface previews |

## Typography
- **Display**: `Bricolage Grotesque` (500, 600, 700), tight tracking (`-0.025em` to `-0.03em`), `text-wrap: balance`.
- **Body**: `Public Sans` (400, 500, 600), comfortable 60–70ch reading measure.
- **Data / Tabular**: `JetBrains Mono` with `tabular-nums` reserved strictly for record IDs, license plates, counts, and dates — never used as decorative headings or eyebrows.

## Structural & Craft Rules
- Zero eyebrows or kickers above headings.
- Zero hero-metric 4-card stat rows.
- Zero 2×2 identical icon + heading + text card grids.
- Zero nested cards, zero glowing halos, zero blur decoration, zero fake background grids.
- Elevation declared once (crisp `1px` ink hairline border `rgba(20, 21, 19, 0.14)`).
- First viewport demonstrates the mechanism directly (working `Manual workflow` vs. `Live web application` switchboard).
- Proof of Work uses physical manila folder tabs seamlessly joined to an open archival paper dossier.
