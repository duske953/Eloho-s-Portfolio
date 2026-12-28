# Design System — Operations Dossier

Visual identity for `eloho.dev` (Eloho Kennedy — Software Developer building internal web applications that replace manual workflows).

## Physical Scene & Color Strategy
- **Use scene**: Operations directors, founders, HR managers, and hiring managers reviewing the site on bright office monitors or phones during the workday.
- **Strategy**: Committed warm-office palette with full-bleed deep ledger green bands owning the Proof Dossier and Closing CTA sections.

### Tokens
| Role | Hex | Usage |
|---|---|---|
| Ground (Putty) | `#ECE8DF` | Primary page canvas, Navbar, How I Help, Process, Archive, Footer |
| Surface (Archival Paper) | `#F7F5F0` | Bottlenecks band, open Dossier sheets, Testimonials band, FAQ band, Dialogs |
| Folder Stock | `#DFD9CC` / `#D6CFC0` | Inactive manila folder tabs, segmented switch tracks, step badges |
| Committed Accent (Ledger Green) | `#14362B` (`#0E281F` hover) | Primary CTAs, full-bleed Proof & CTA bands, active tabs, positive states |
| Ink Primary | `#141513` | Headings and primary copy on light grounds (~15:1 contrast) |
| Ink Secondary | `#4A4943` / `#5A5850` | Body descriptions and metadata on light grounds (>7:1 contrast) |
| Light Ink on Ledger | `#F7F5F0` / `#C9D6CE` | Headings and body copy on `#14362B` bands (>7:1 contrast) |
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
