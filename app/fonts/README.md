# Local web fonts

The site loads the WOFF2 files through `next/font/local`. The original TTFs and
their SIL Open Font License files remain here as the source material.

The WOFF2 files were generated with fontTools 4.69.1 and Brotli 1.2.1:

- Retain Latin, Latin Extended, punctuation, currency, arrows and symbol ranges:
  `U+0000-024F,U+1E00-1EFF,U+2000-206F,U+20A0-20CF,U+2100-214F,U+2190-21FF,U+25A0-25FF,U+2700-27BF`.
- Preserve OpenType layout features and Geist's variable weight axis.
- For Fraunces, retain optical sizing and weights 400–600, with `SOFT=0` and
  `WONK=1`, matching the previously used defaults.
- Subset the glyphs and save with WOFF2 compression. Other scripts use the
  existing system font fallback.

The three files total 244,480 bytes, compared with 944,400 bytes for the source
TTFs. The website continues to self-host its fonts.
