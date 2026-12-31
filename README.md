# Turntable Ink & Paper

Two minimalist Rockbox themes for the **Innioasis Y1 running at 320 × 240**. Ink puts your album covers on black. Paper pairs the same layout with a white background.

[![Turntable Ink playback and Paper library previews](docs/images/hero.png)](https://trevorgrogers.github.io/turntable-rockbox/)

**[Try the interactive player](https://trevorgrogers.github.io/turntable-rockbox/)** · **[Download both themes](https://github.com/trevorgrogers/turntable-rockbox/releases/latest/download/Turntable-Both-240p.zip)** · [Release notes](https://github.com/trevorgrogers/turntable-rockbox/releases/latest)

## Choose a theme

| [Download Turntable Ink ↓](https://github.com/trevorgrogers/turntable-rockbox/releases/latest/download/Turntable-Ink-240p.zip) | [Download Turntable Paper ↓](https://github.com/trevorgrogers/turntable-rockbox/releases/latest/download/Turntable-Paper-240p.zip) |
| --- | --- |
| ![Ink library](docs/images/ink-library.png) | ![Paper library](docs/images/paper-library.png) |
| ![Ink playing](docs/images/ink-playing.png) | ![Paper playing](docs/images/paper-playing.png) |
| ![Ink playlist](docs/images/ink-queue.png) | ![Paper playlist](docs/images/paper-queue.png) |

Seven library rows, a slim now-playing footer and a 136 px square for cover art. Adjusting volume temporarily replaces the playback timer. When a track has no cover, a small symbol takes its place. The previews feature the title track from [*King of Having Fun* by Medium Build](https://open.spotify.com/album/6qvLeDfqPRk1w73Vh885S3). Cover art © Medium Build, LLC. The theme ZIPs contain no music or album artwork.

## Before installing

Use the **240p** Y1 Rockbox build. Check a working theme in `.rockbox/themes`. Its font and skin paths should start with `/.rockbox/`. Builds that use `/sdcard/.rockbox/` require different paths. The 480 × 360 build needs a different layout.

The original dark playback layout was tested on a Y1. Both renamed themes passed Rockbox’s 320 × 240 Android skin checker. The release contains theme files only. Your music, firmware and button mappings stay in place.

## Install

1. Note your current theme and save your settings. Download a theme ZIP above and extract it on your computer.
2. Connect the Y1 in file transfer mode. On macOS press **Command + Shift + .** to show hidden folders.
3. **Merge the contents** of the extracted `.rockbox/fonts`, `.rockbox/themes` and `.rockbox/wps` into the matching folders on the Y1. Include the artwork subfolders inside `wps`. Keep the player’s existing folders. Both themes share the same fonts.
4. Eject the player. Open **Settings → Theme Settings → Browse Theme Files** and choose **Turntable Ink** or **Turntable Paper**.

To switch back, choose your previous theme. The earlier Pivot 240 builds can stay installed alongside Turntable.

## Troubleshooting

- **Oversized text or stock playback meters** — Check the resolution, the paths in the theme file and the artwork folders. A second nested `.rockbox` folder prevents the theme from loading.
- **The layout works but a cover is missing** — Try a standard baseline JPEG named `cover.jpg` in the album folder. The theme displays artwork supplied by Rockbox.
- **Missing characters** — The bitmap fonts cover Latin, Greek, Cyrillic and selected symbols. Some scripts need a different font.

[Report a problem](https://github.com/trevorgrogers/turntable-rockbox/issues) with the theme name, Rockbox version, display resolution and a photo of the affected screen.

## Credits

Designed by [Trevor Rogers](https://github.com/trevorgrogers) for the [Y1 Rockbox port](https://github.com/rockbox-y1/rockbox). The included bitmap fonts are derived from [Inter](https://rsms.me/inter/) and distributed under the [SIL Open Font License 1.1](.rockbox/fonts/Turntable-OFL.txt).
