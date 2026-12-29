---
sidebar_position: 8
---

# Custom Themes & Integration

Drop a theme file into Aerion's themes folder and it shows up in **Settings → General → Theme** like any built-in theme. Aerion only reads this folder. It never writes to it.

## Quick Start

1. Open the themes folder for your platform (see below). Aerion creates it on first start.
2. Create a file named after your theme, for example `Midnight.css`, with your colors. Hex works. This is a complete dark theme:

```css
color-scheme: dark;
--background: #1b1e24;
--foreground: #e6e9ef;
--card: #1b1e24;
--card-foreground: #e6e9ef;
--popover: #23272f;
--popover-foreground: #e6e9ef;
--primary: #7aa2f7;
--primary-foreground: #0f1117;
--secondary: #23272f;
--secondary-foreground: #c0c5ce;
--muted: #23272f;
--muted-foreground: #8b93a3;
--accent: #23272f;
--accent-foreground: #c0c5ce;
--destructive: #f7768e;
--destructive-foreground: #0f1117;
--border: #2e3340;
--input: #2e3340;
--ring: #7aa2f7;
```

3. In Aerion, open **Settings → General → Theme** and pick **Midnight**. Every save to the file is applied immediately, so keep it open and tune the colors while you look at the result.

Tips:

- **Windows** - Make sure the file ends in `.css`, not `.css.txt` (Explorer hides known extensions by default).
- **macOS** - Finder hides `~/Library`. Press **⌘⇧G** in Finder and paste the path from the table below.
- **Starting points** - Every built-in theme is a plain file in the repo under [`frontend/src/themes/`](https://github.com/hkdb/aerion/tree/main/frontend/src/themes). Copy the lines inside any `[data-theme="…"] { … }` block and change what you like.
- If a file is rejected, Aerion shows a toast with the file name, the line and the reason.

## Where the Files Go

| Platform | Folder |
|----------|--------|
| Linux | `~/.config/aerion/themes/` |
| Linux (Flatpak) | `~/.var/app/io.github.hkdb.Aerion/config/aerion/themes/` |
| macOS | `~/Library/Application Support/Aerion/themes/` |
| Windows | `%APPDATA%\Aerion\themes\` |

Flatpak needs no extra permission. The sandbox can't see `~/.config/aerion`, so use the `~/.var/app` path.

## What a File Can Be

- **Aerion palette** (`.css`) - One `--name: value;` per line. Read exactly as written.
- **GTK theme** (`.css`) - A file with `@define-color` lines, like `~/.config/gtk-4.0/gtk.css`. Converted best-effort.
- **KDE color scheme** (`.colors`) - A file from `~/.local/share/color-schemes/` or `/usr/share/color-schemes/`. Converted exactly.

## Rules

- The file name is the theme name. Letters, digits, spaces, `.`, `_`, `-` and parentheses are allowed, up to 64 characters.
- `color-scheme: dark;` puts the theme in the dark list and turns on dark-mode behaviour. Without it, the theme counts as light.
- Values can be hex, `rgb()`, `hsl()`, or a bare HSL triplet like `205 69% 49%`.
- Variables you leave out keep the default light palette, so a partial file is fine.
- Only `--name` variables and `color-scheme` are accepted. Selectors, braces, `@` rules, `url()`, `calc()`, quotes and `!important` get the whole file rejected. Other theme files are not affected.
- Renaming a file changes the theme's id, so pick it again in Settings.

## Live Reload

Creating, editing, renaming or deleting a file is picked up right away, in the main window and in any open detached composers. One limit: if the file is a symlink, changes to its target outside the folder are only noticed on the next change inside the folder or on restart.

## System (Custom)

Pick **System (Custom)** in the Theme list, then choose one light and one dark theme, built-in or custom. Aerion switches between them with your OS preference.

## Desktop Integration

### GNOME / GTK

Copy your theme's `gtk-4.0/gtk.css` (or `gtk-3.0/gtk.css`) into the themes folder. This works for XFCE, MATE, Cinnamon, Budgie and Pantheon themes too. `gnome-shell.css` and `cinnamon.css` can't be converted, and stock Adwaita GTK4 ships no file.

### KDE Plasma

Copy a `.colors` file from `~/.local/share/color-schemes/` or `/usr/share/color-schemes/` into the themes folder. Your current scheme is also in `~/.config/kdeglobals`. Copy it with a `.colors` extension.

### Wallpaper-based theming (DankMaterialShell, matugen)

Aerion ships a matugen template. Install it with:

```bash
curl -fsSL https://raw.githubusercontent.com/hkdb/aerion/main/tools/templates/matugen/aerion.css --create-dirs -o ~/.config/matugen/templates/aerion.css
curl -fsSL https://raw.githubusercontent.com/hkdb/aerion/main/tools/templates/dms/aerion.toml --create-dirs -o ~/.config/matugen/dms/configs/aerion.toml
```

It writes `~/.config/aerion/themes/wallpaper.css` every time DMS rebuilds its theme. DMS only rebuilds on a wallpaper change when its theme source is **Dynamic**. Force a rebuild with:

```bash
dms ipc call theme toggle && sleep 3 && dms ipc call theme toggle
```

The file follows whichever mode DMS is in, so pair it with a built-in theme in **System (Custom)**. Flatpak users: change `output_path` in the two files to the `~/.var/app/...` path.

For matugen on its own, use the same template plus `tools/templates/matugen/config-snippet.toml` appended to `~/.config/matugen/config.toml`.

:::note
Themes can only set colors and a few numeric tokens. They can't load remote resources, move or hide UI, or run anything.
:::

Full reference: [THEMES.md](https://github.com/hkdb/aerion/blob/main/docs/THEMES.md)
