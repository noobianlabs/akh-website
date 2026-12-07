# Bilingual Akh identity · أخ

**Use the bilingual Handoff master.** The figure and its square proof tile sit at left, followed by the uppercase AKH lettering and the complete Arabic word أخ at right. The Arabic reads right to left within its own group. The English and Arabic outlines are translated into position as separate groups, with optical sizing applied uniformly within each group.

| Use | Artwork | Size |
| --- | --- | --- |
| Website header and social identity | [Bilingual Handoff](bilingual-handoff.svg) | 150 × 40 SVG master and desktop header. The phone homepage uses 135 × 36 px. Compact setup and confirmation headers scale the artwork to fit their navigation. |
| Browser favicon | [Handoff figure](handoff-mark.svg) | Use the 32 × 32 SVG source, checked at 16 px. |
| Source studies | [Uppercase Handoff](handoff-lockup.svg) · [Arabic Handoff](arabic-handoff.svg) · [Arabic wordmark](arabic-wordmark.svg) | Source paths for the bilingual master. |

[Actual-size bilingual proof on charcoal and light stone](bilingual-size-proof.png). At 40 px, the Arabic ink is 37 px high, the uppercase lettering is just over 21 px high and the figure is about 23 px high. The hamza and kha dot have clear space. They also survive at 32 px. The 16 px favicon uses the figure alone.

Use #f2f2f0 on #121212 and #121212 on #f6f6f4. For the masthead, use the outlined SVG as a CSS mask in the selected page ink or apply that ink to the inline paths. When placing the artwork in the share image, keep the whole lockup together at its original proportions. Give the home link one accessible name. Keep Arabic text in logical order with Arabic language and right-to-left direction where live text is used.

## Type and outline provenance

The supplied [Noto Kufi Arabic variable source](type/NotoKufiArabic.ttf) is pinned in [SOURCE.md](type/SOURCE.md) and distributed under the [SIL Open Font License 1.1](type/OFL.txt). The source file’s SHA-256 is `494f6b61469d7a02a2d63f0fc4930bb007388d8cfe551de5eb98354e100889f3`.

HarfBuzz 14.2.1 shaped the logical sequence U+0623 U+062E using Arabic script, Arabic language and RTL direction at `wght=750`. Its output resolves to the kha dot and body on the left and the alif hamza and stem on the right. The bilingual master copies the four path outlines from the Arabic Handoff source, all three figure paths from the favicon source and all three English letter paths from the uppercase Handoff source. Every path and its fill rule is preserved. The figure and English groups are scaled to 78% and 97% of their source path sizes, respectively. The Arabic group retains the existing 37-unit ink height.

```sh
hb-shape type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 -u 0623,062E
hb-vector type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 --font-size=1000 --margin=0 -u 0623,062E -O svg
```
