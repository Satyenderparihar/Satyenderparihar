# Visual, Thumbnail, Poster & Cover QA Gates

Verify every generated image prompt, rendered thumbnail, poster, or PDF/ebook cover against these gates before delivering.

| Gate | Check | Pass Criteria |
| :---: | :--- | :--- |
| **V01** | Aspect Ratio | YouTube Thumbnail: `1280×720` (`16:9`), Shorts/Reel Cover: `1080×1920` (`9:16`), Ebook Cover: `1600×2560` (`1:1.6`) or requested print size |
| **V02** | Mobile Legibility | Readable when scaled down to **160 px wide**; max 2–4 bold headline words on thumbnails |
| **V03** | Contrast Ratio | Strong figure/ground separation (`>= 4.5:1`), bold stroke/shadow over busy backgrounds |
| **V04** | Devanagari / Hindi Shaping | Render Hindi text via HarfBuzz/Pillow (`raqm`)/HTML+Chrome or `.ass` — **never** broken matras or tofu boxes |
| **V05** | Safe Margins | Keep faces, logos, and text clear of YouTube duration badge (bottom-right) and Shorts UI icons (right/bottom) |
| **V06** | Title/Visual Harmony | Thumbnail **complements** the title instead of repeating the same sentence verbatim |
| **V07** | Zero Artifacts | No warped hands, garbled AI text, stray watermarks, or cropped heads |
| **V08** | Clean Export | PNG/JPG high quality (`< 2 MB` for YouTube thumbnails), clickable `file:///` link returned |
