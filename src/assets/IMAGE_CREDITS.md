# StudyAlign Visual Asset Provenance

All photographic visuals stored in `src/assets/` are original editorial images generated specifically for the StudyAlign independent educational demonstration project using Gemini image generation (`generate_image`). They contain no third-party trademarks, watermarks, or copyrighted photography from external platforms.

| File | Usage | Aspect Ratio | Description | License / Status |
| :--- | :--- | :--- | :--- | :--- |
| `hero-campus.jpg` | Landing page hero section | 3:4 portrait | Two graduate students walking along a sunlit stone pathway in a historic sandstone university quadrangle. | Original project asset — created for StudyAlign demo |
| `destination-uk.jpg` | Destinations grid (United Kingdom) | 3:4 portrait | Historic honey-limestone university college courtyard and cloisters in morning light. | Original project asset — created for StudyAlign demo |
| `destination-us.jpg` | Destinations grid (United States) | 3:4 portrait | Classic red-brown brick collegiate library with limestone columns and stone steps. | Original project asset — created for StudyAlign demo |
| `destination-ca.jpg` | Destinations grid (Canada) | 3:4 portrait | Contemporary timber, stone, and glass university building framed by evergreens. | Original project asset — created for StudyAlign demo |
| `destination-au.jpg` | Destinations grid (Australia) | 3:4 portrait | Sunlit pale sandstone colonnade paired with a modern glass pavilion and eucalyptus trees. | Original project asset — created for StudyAlign demo |
| `editorial-study.jpg` | Why StudyAlign section | 4:3 landscape | Oak library study table with blank-paged hardcover book, brass desk lamp, fountain pen, and linen notebook beside an arched window. | Original project asset — created for StudyAlign demo |

## Optimization Notes

Images are bundled locally via ES imports in Vite so they receive content-hashed filenames, cache cleanly, and never fail due to external CDN downtime or broken URLs. All JPEGs were optimized at quality 84 (reducing total payload from ~5.44 MB to ~1.53 MB across all six photographs while preserving native resolution: `864×1152` for 3:4 portrait imagery and `1152×864` for 4:3 landscape imagery).
