# Executive Leadership Development Program — executive presentation

A 10-slide, 16:9 proposal deck (plus four appendix slides) for the CEO, managing principals and executive leadership team of a 200-person architecture firm. It proposes a 12-month, three-tier leadership development and executive coaching program, with Tier 2 (emerging principals) as the centerpiece.

| File | What it is |
|---|---|
| `Architecture_Firm_Leadership_Development.pptx` | Editable PowerPoint, speaker notes on every slide |
| `Architecture_Firm_Leadership_Development.pdf` | PDF version |
| `build/build_deck.js` | Generates the deck (pptxgenjs); all content, layout and speaker notes live here |
| `build/apply_theme.js` | Writes the deck's color theme after generation |
| `build/render/` | Three.js scenes and grade script that produce the architectural studies in `assets/` |
| `assets/` | The two images used (`photo-tower.jpg`, `photo-colonnade.jpg`) and their raw renders |

## Story line

1. Building the Next Generation of Leaders (proposition)
2. Growth shifts the constraint from design talent to leadership capacity
3. One integrated pipeline in three tiers
4. Tier 1: from managing studios to leading the enterprise
5. Tier 2 (centerpiece): the future principal and ownership pipeline
6. Tier 3: everyday project and people leadership
7. How the tiers work together
8. 12-month roadmap
9. Investment ($130K–$250K, preliminary planning estimates) and measures
10. Recommendation and next steps

Appendix

11. A: Insperity learning and development resources (library, formats, advertised services, how they could fit)
12. B: Ten leadership subject areas mapped to the tiers, five priority areas, and where to find the courses in the Insperity portal
13. C: Coaching provider landscape, a table comparing BetterUp and seven alternatives on offering, strengths, considerations and public pricing
14. D: Reported coach-network sizes (native chart), a five-provider shortlist, and ten criteria to request from each provider

## Notes on content

- The firm's culture, hungry, humble and smart, runs through the deck. Slide 3 shows it as the foundation under the three tiers, with each virtue defined and attributed to Patrick Lencioni, *The Ideal Team Player* (2016). Slides 1, 2 and 4–10 then show where it applies: nomination criteria, coaching language, 360s and next steps.
- The Insperity figures and services come from Insperity's published information as supplied for this proposal and are not independently verified. The subject areas are recommended search terms, not verified course titles.
- Coaching-provider descriptions, network sizes and pricing (Appendices C–D) come from provider-reported and third-party information as supplied (December 2026) and are not independently verified.
- No statistics, research findings or vendor capabilities are cited. The only figures are the cohort sizes and cost ranges in the brief, plus simple arithmetic from them (38–53 participants; about $650–$1,250 per employee).
- Cadence, milestones, deliverables and Tier 3 format are marked as proposed.
- The images are abstract architectural studies rendered for this deck, not photographs. Before presenting, consider swapping in photography of the firm's own projects (right-click the image in PowerPoint, then Change Picture).

## Rebuild

```sh
cd build
npm install
node render/render.cjs                       # optional: re-render the images
python3 render/grade.py ../assets/render-tower.png ../assets/render-colonnade.png
node build_deck.js
```

The PDF was exported with LibreOffice (`soffice --headless --convert-to pdf`).
