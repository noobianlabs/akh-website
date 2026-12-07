# Bilingual Akh identity · أخ

**Use the inscription-inspired bilingual Handoff master.** The approved figure presents its square proof tile at left, beside newly drawn AKH capitals and the complete Arabic word أخ at right. The Arabic reads right to left within its own group. The Handoff and Kufi outlines and positions carry through from the previous master.

| Use | Artwork | Size |
| --- | --- | --- |
| Website header and social identity | [Inscription Handoff](inscription-handoff.svg) | 150 × 40 SVG master and desktop header. The phone homepage uses 135 × 36 px. Compact setup and confirmation headers scale the artwork to fit their navigation. |
| Browser favicon | [Handoff figure](handoff-mark.svg) | Use the 32 × 32 SVG source, checked at 16 px. |
| Source studies | [Previous bilingual Handoff](bilingual-handoff.svg) · [Arabic Handoff](arabic-handoff.svg) · [Arabic wordmark](arabic-wordmark.svg) | Source paths for the bilingual master. |

[Actual-size inscription proof on charcoal and light stone](inscription-size-proof.png). At 40 px, the Arabic ink is 37 px high, the uppercase lettering is just over 21 px high and the figure is about 23 px high. The triangular A counter, open K junction, projecting H rail, hamza and kha dot read at 30 and 40 px. The 16 px favicon uses the figure alone.

Use #f2f2f0 on #121212 and #121212 on #f6f6f4. For the masthead, use the outlined SVG as a CSS mask in the selected page ink or apply that ink to the inline paths. When placing the artwork in the share image, keep the whole lockup together at its original proportions. Give the home link one accessible name. Keep Arabic text in logical order with Arabic language and right-to-left direction where live text is used.

## Type and outline provenance

The studio studied Osama Shukir Muhammed Amin’s photograph of a sandstone fragment from Meroë in the Petrie Museum of Egyptian Archaeology, London. Its shallow cuts, compact silhouettes and space around the three columns informed the broad capitals, clipped terminals and deliberate gaps in AKH. A has a flat crown, triangular counter and a wide, stepped crossbar. K pairs a long, tapered upper cut with a splayed lower arm and a flat terminal. H has two flared uprights joined by a projecting horizontal rail. The outlines are contemporary Latin letters. [Petrie Museum sandstone photograph, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Detail_of_a_sandstone_showing_meroitic_hieroglyphs_in_3_vertical_columns,_probably_referring_to_Amun._From_Meroe._Meroitic_period._The_Petrie_Museum_of_Egyptian_Archaeology,_London.jpg)

The original research reference was Claude Rilly’s *Meroitic Writing* (UCLA Encyclopedia of Egyptology, 2022), figure 7, Meroitic hieroglyphic inscriptions on an Amun Temple column at Naga, printed p. 7 (PDF page 9). [Rilly, Figure 7](https://escholarship.org/content/qt2ts0n9p0/qt2ts0n9p0.pdf#page=9)

The supplied [Noto Kufi Arabic variable source](type/NotoKufiArabic.ttf) is pinned in [SOURCE.md](type/SOURCE.md) and distributed under the [SIL Open Font License 1.1](type/OFL.txt). The source file’s SHA-256 is `494f6b61469d7a02a2d63f0fc4930bb007388d8cfe551de5eb98354e100889f3`.

HarfBuzz 14.2.1 shaped the logical sequence U+0623 U+062E using Arabic script, Arabic language and RTL direction at `wght=750`. Its output resolves to the kha dot and body on the left and the alif hamza and stem on the right. The active master preserves all four Arabic paths, all three figure paths and both groups’ transforms from the previous bilingual master.

```sh
hb-shape type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 -u 0623,062E
hb-vector type/NotoKufiArabic.ttf --direction=rtl --script=arab --language=ar --variations=wght=750 --font-size=1000 --margin=0 -u 0623,062E -O svg
```
