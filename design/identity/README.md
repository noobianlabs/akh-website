# Arabic identity · أخ

**Use the Arabic-led Handoff lockup.** The name sits on the right and the figure sits to its left, after the complete word in reading order. The figure keeps its braced stance and separate square proof tile. The standalone Arabic wordmark uses the same four outlines. The Latin studies are archived in this directory.

| Use | Artwork | Size |
| --- | --- | --- |
| Website header and social identity | [Arabic + Handoff](arabic-handoff.svg) | 68 × 44 SVG master. Render at 40 px high in the masthead. |
| Standalone name | [Arabic wordmark](arabic-wordmark.svg) | 36 × 44 SVG master. Use at 32 px high or larger. |
| Browser favicon | [Handoff figure](handoff-mark.svg) | Use the 32 × 32 SVG source, checked at 16 px. |

[Actual-size proof on charcoal and light stone](arabic-size-proof.png). At 32 and 40 px, the hamza above alif and the dot above kha remain separate and readable. At 16 px, these details become too small for the full wordmark to lead comfortably. Use the figure in that slot.

Use #f2f2f0 on #121212 and #121212 on #f6f6f4. For the masthead, use the outlined SVG as a CSS mask in the selected page ink or apply that ink to the inline paths. When placing the artwork in the share image, keep the whole lockup together at its original proportions. Give the home link one accessible name. Keep Arabic text in logical order with Arabic language and right-to-left direction where live text is used.

## Type and outline provenance

The supplied [Noto Kufi Arabic variable source](type/NotoKufiArabic.ttf) is pinned in [SOURCE.md](type/SOURCE.md) and distributed under the [SIL Open Font License 1.1](type/OFL.txt). The source file’s SHA-256 is `494f6b61469d7a02a2d63f0fc4930bb007388d8cfe551de5eb98354e100889f3`.

HarfBuzz 14.2.1 shaped the logical sequence U+0623 U+062E using Arabic script, Arabic language and RTL direction at `wght=750`. Its output resolves to the kha dot and body on the left and the alif hamza and stem on the right. The SVG paths came directly from that shaped run. They were uniformly scaled to a 37-unit ink height and positioned as a group. The figure uses the existing Handoff paths scaled to 74% in the lockup.

```sh
hb-shape type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 -u 0623,062E
hb-vector type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 --font-size=1000 --margin=0 -u 0623,062E -O svg
```
