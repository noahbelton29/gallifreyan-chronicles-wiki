---
title: Installing addons
---

## The Addons screen

The title screen has an **Addons** button. It opens a list of every installed addon, with:

- its name, version, authors, description and icon
- whether it's a **Data** or **Java** addon
- whether it's active, switched off, or has a problem, and what the problem is
- an on/off switch
- an **Open Addons Folder** button

To install an addon, drag its `.zip` or `.jar` file, or its folder, into the game window while the screen is open.
The mod copies it to the right place:

- data addons go in `gc_addons/`, next to `mods/` and `config/`
- Java addons, meaning anything whose `addon.json` has a `java` section, go in `mods/`

It won't overwrite an addon that's already installed with the same file name.

## Switching addons on and off

**Data addons** switch on and off from the screen. The choice is saved in `config/gallifreyan_chronicles_addons.json`.
A data addon that's on is loaded into every world as a data pack and resource pack, above the mod's own files, so it
can replace them. You can't move or disable it from the vanilla pack screens.

**Java addons** are mods, so turning one off renames its jar to `.jar.disabled` when the game closes, and turning it
back on renames it back. The screen shows "Restart needed" until you restart. If the rename doesn't happen (some
systems lock open files), rename the jar yourself.

:::caution

Java addons can do anything a mod can do. Only install ones you trust.

:::

## Without the screen

You can also put files in the folders yourself:

| Kind | Put it in | As |
|---|---|---|
| Data addon | `gc_addons/` | a `.zip`, or a folder |
| Java addon | `mods/` | a `.jar` |

A Java addon put in `gc_addons/` shows up on the Addons screen with a problem saying it belongs in `mods/`.

While the Addons screen is open, it notices files being added or removed in either folder and refreshes the list.

## On servers

Data addons have to be installed on the server for their data to apply: personalities, traits, notes, interiors,
fades, skies and Dalek stats all come from the server. Players need them too for anything visual, like textures,
models and translations.

Java addons are mods, so the usual rule applies: install them on both sides unless the author says otherwise.
