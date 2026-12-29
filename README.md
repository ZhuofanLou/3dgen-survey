# From Visual Synthesis to Interactive Worlds

**Toward Production-Ready 3D Asset Generation**

[Interactive site](https://zhuofanlou.github.io/3dgen-survey/) · [Survey PDF](https://zhuofanlou.github.io/3dgen-survey/downloads/paper.pdf) · [arXiv](https://arxiv.org/abs/2604.23629) · [Bibliography](https://zhuofanlou.github.io/3dgen-survey/downloads/references.bib)

Explore [general objects and props](https://zhuofanlou.github.io/3dgen-survey/#objects), [characters and avatars](https://zhuofanlou.github.io/3dgen-survey/#avatars) and [scenes and environments](https://zhuofanlou.github.io/3dgen-survey/#scenes) through 11 interactive topics. See the six-model reconstruction comparison and replay measured motion in the four-model study.

The original project page linked in the manuscript is maintained separately. This repository hosts the interactive edition on ZhuofanLou’s GitHub Pages site.

## Running locally

Open [index.html](index.html) in a current browser. Keep the folders together. The page uses bundled scripts, fonts, data and media. It works offline without a server. Following an arXiv, DOI, project or license link opens an external site.

The default language is English. Use 中文 in the header to switch the interface, headings, scene notes and explanatory text. Paper titles, author names and English labels within the footage stay in their original form. Select an author for the abstract, affiliations and chapter links.

## Reading by asset type

The three cover links open the main survey chapters. Scroll through the 11 topics to advance the demonstrations. On a large screen, each chapter holds the model beside its explanation. On portrait phones, the model stays above the scrolling text. On short screens, select topics in the chapter bar. The topology and UV clips loop silently while visible. The other demonstrations play a cycle on entry, then rest. Scroll again or use the play button to replay it. Dragging uses a lighter mesh and restores fine detail when the gesture ends. The circular button beside each caption pauses and resumes the demonstration. Scrubbing a film preserves its playback state. Dragging a model or changing its settings gives the reader control of that topic. With reduced motion enabled, use the tabs and play buttons to start each demonstration explicitly.

The film starts muted on its first visit. The reconstruction gallery shows each input with six labeled model outputs. Motion Lab plays one pass through the saved poses when the panel comes into view. Manual input takes priority.

Each topic has a link to the corresponding PDF page and a filter for its references. Bracketed numbers open bibliography pages in the bundled PDF. The counts reflect the locations recorded in the bibliography index. A paper can appear in several topics or only at chapter level.

- **§4 General objects and props** — Step through the eight results in Fig. 4, compare illustrated mesh patterns, and scrub from UV unwrapping to material channels. The supercar shots illustrate the production process. The colored grid is a visual aid.
- **§5 Characters and avatars** — Four original 3D illustrations cover skeletal pose, full-body synthesis with a separate garment, facial expressions under a moving light and two-bone linear blend skinning. The garment follows a procedural gait cycle. The face interpolates between expression meshes with shared topology. Change the light independently to separate expression from shading.
- **§6 Scenes and environments** — Move a chair across the approach to a desk, change the furniture, rotate a procedural landscape and adjust the sun. In the last topic, open a drawer, leave the room and return. The page keeps the drawer position in memory for this demonstration. A planar clearance check limits travel when the chair is in the way.

Figures 1 and 4 are reproduced from the bundled manuscript. The original author and method credits are given there. The avatar and scene illustrations are teaching examples. Clothing and room interactions use procedural controls and geometric checks. The measured reconstruction and motion studies have separate sections and data sources below.

## Interactive edition

- **Opening and film** — Scrub the cover, preview a frame or jump to a stage. Select Inspect in 3D during a supercar shot to inspect the corresponding model state. The opening plays at 1600 × 800 and 24 fps. The continuation normally stays at that resolution. Slower transfers use 1280 × 640 and data saver or 2G connections use 800 × 400. Select Original (HQ on small screens) for the source file at the same position. Watch film opens the full-resolution player by default. The HD control in that player changes quality independently. Only the driving film has sound. Playback starts muted.
- **Guide** — Choose one of the nine chapters. Each paper thumbnail opens its first page in the local PDF. Citation counts refer to records used by that chapter. The same work can be cited in several chapters.
- **3D Studio** — The car uses geometry and material channels exported from the two Blender scenes. The wire pattern is a sparse visual guide to the shell topology. Drag to orbit, use Alt + wheel to zoom or choose a preset. Unfold the two UV islands, select the paint, base color, roughness or normal view and separate the wheel assemblies. See in film returns to the corresponding shot. The rover, astronaut and outpost remain selectable.
- **Compatibility** — The browser loads the car when the studio approaches the viewport. A local script carries the mesh and embedded material data. Without WebGL 2 or DecompressionStream the car inspector switches to labeled stills, atlas images and slider-driven breakdowns. Free rotation requires the live 3D view.
- **Compare** — Choose an object to see its original input alongside six reconstructions. Selecting a second view changes only the outputs. Enlarge any image, or open Model scores for the reference, alignment options and sortable F-scores. Matching cases link to separate motion experiments.
- **Motion Lab** — Orbit the synchronized models, focus on a single model, step through 101 measured poses or jump to the first sampled crossing. Empty slots denote unavailable outputs.
- **Library** — The interactive year chart, section, subsection, type, text search and saved list combine. CSV in the toolbar exports the current selection. The download links above it include the full bibliography and complete CSV. Bookmarks stay in local browser storage where available, otherwise in memory for the session.

## Sources and scope

- **Film** — Both films have bilingual notes, selectable chapters and three playback speeds. The supercar has an optional stereo effects track made with Sound and timed to the shots. Enable it in the player. The butterfly is silent. The viewer remembers each film’s position while the page stays open.
- **Parallax** — The camera follows the two main body panels from the scan to their UV charts and a three-channel paint atlas at 2048 × 1536. A shader contrasts triangle and quad patterns on surfaces with 16,192 quads. The wheel rotations follow the animated car trajectory. Both the tunnel and the sunlit viaduct are geometric scenes. The website loops back to the opening close-up.
- **Morpho** — The wing surfaces contain 1,800 quads. Their four UV islands map to a 2048 × 1280 atlas. A shader compares tessellations. The wingbeats use keyed pivots.
- **Artwork** — The explorer and outpost stills are AI-generated. Their markers link to interactive models. Both films use original procedural models, materials, lights and animated cameras.
- **Reconstruction study** — Four cases and six archived outputs per case. The drawer is an author model. The garlic press and jigsaw use images and reference geometry from Zehan Zheng et al., [Code Any Shape](https://dyfcalid.github.io/code-any-shape/#compare), CAS-Bench, 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reference geometry was re-rendered under shared lighting. Source links are in the viewer. Changing the scoring alignment updates the scores independently of the stored images.
- **Motion lab** — The archived experiment supplies 13 programs with 101 poses each. All four models have a scissors result. Only three have a drawer, garlic press and chair result. The viewer leaves missing entries empty. The displayed tests cover specific parts and pose samples.
- **Reading room** — 319 records for the [site edition](downloads/paper.pdf). The [tables](downloads/tables.pdf), [CSV](downloads/index.csv) and [bibliography](downloads/references.bib) are bundled. The citation dialog identifies the [arXiv preprint](https://arxiv.org/abs/2604.23629). The PDF on this site includes the updated experiments.


Three.js and the Inter and Source Serif 4 fonts are bundled with their licenses in `assets/vendor/` and `assets/fonts/`. No analytics are included.

## Maintaining the static site

Edit `index.template.html`, `opening.js` or the individual JS and CSS sources. Run `node build.cjs` in this directory and commit the refreshed `survey.js`, `survey.css` and `index.html`. No dependency installation is required. The standalone Three.js file, vehicle and surface maps load in parallel as the reader approaches the 3D Studio.

The interactive excerpts in `assets/chapters` come from the 24 fps supercar master. `mesh.mp4` begins at frame 107 and contains 108 frames. `unwrap.mp4` begins at frame 216 and contains 167 frames. The default files use the -hd suffix and play at the master resolution of 1600 × 800. Data saving, 2G connections and HD load errors use the 1280 × 640 versions. Both resolutions use silent H.264 video with keyframes at most 12 frames apart. The controls retain the original film timestamps. Clicking a stage jumps to that part of the clip. Click the video or the play button to pause or resume it. Small WebP images are used for the Compare buttons only. The comparison itself uses the archived PNGs.

Motion Lab uses losslessly packed geometry and measured poses on the web. After editing any of the four data scripts in `assets/motion`, run `node pack-motion.cjs` from this directory and commit the updated binary files alongside the scripts. Offline previews and browsers without streaming decompression use the original motion scripts. Run `node pack-vehicle.cjs` after replacing the vehicle export. The web viewer reads the packed car geometry and falls back to the original script if the pack is unavailable.

The generated HTML contains the stylesheet and the first 108 frames of the silent opening in short MP4 fragments. MediaSource clients append the remaining 708 frames from `assets/preview/next-hd.mp4`, `next-cover.mp4` or `next-small.mp4` at 4.5 seconds. Keep all three renditions aligned with the 24 fps master. On local file previews and browsers without MediaSource, the player starts the same opening from memory and switches to the normal preview. A seek outside the buffered range also uses native MP4 playback. The HD player and the original downloadable films are unchanged.
