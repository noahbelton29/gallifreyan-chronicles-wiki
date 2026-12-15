---
title: Making a data addon
sidebar_label: Data addon details
---

A data addon is a data pack with an `addon.json`. It can hold data files (`data/`) and resource files (`assets/`)
together, and the mod loads both.

## Layout

```
example_addon.zip
├── addon.json
├── pack.mcmeta
├── icon.png
├── data/
│   └── example_addon/
│       ├── tardis_personality/
│       │   └── example_personality.json
│       ├── tardis_console_variant/
│       │   └── example_console.json
│       └── explorer_note/
│           └── lore/
│               └── example_lore.json
└── assets/
    └── example_addon/
        ├── lang/
        │   └── en_us.json
        └── textures/
            └── block_entity/
                └── example_console.png
```

It can be a zip, or a folder with the same contents. A folder is easier while you're working on it.

## pack.mcmeta

The same file a normal data pack has:

```json title="pack.mcmeta"
{
  "pack": {
    "description": "Example Addon",
    "min_format": 104,
    "max_format": 129
  }
}
```

An addon is loaded both as a data pack and as a resource pack, and Minecraft 26.4 uses format 129 for data and 104
for resources. A range from 104 to 129 covers both. For other Minecraft versions the numbers are different.

## Ids

Each file's id is its namespace and its path inside the folder for its type, without `.json`.

| File | Id |
|---|---|
| `data/example_addon/tardis_personality/example_personality.json` | `example_addon:example_personality` |
| `data/example_addon/explorer_note/lore/example_lore.json` | `example_addon:lore/example_lore` |

Ids are what other files use to point at yours, and what commands like `/gc tardis <id> data fade <fade_type>` take.

### Replacing the mod's own files

A file with the same id as one of the mod's own replaces it, because enabled addons load above the mod. For example,
`data/gallifreyan_chronicles/tardis_personality/aggressive.json` in your addon replaces the built-in aggressive
personality.

Only do this on purpose. Two addons replacing the same file can't both win.

## Working on one

1. Make a folder in `gc_addons/` with an `addon.json` and a `pack.mcmeta`.
2. Start the game. Check that it's listed and switched on in the Addons screen.
3. Open a world and edit files in the folder.
4. Run `/reload` to reload `data/`, and press F3+T to reload `assets/`.
5. Check the game log after every reload. Files that don't load are logged with the reason, like:

```
Couldn't parse data file 'example_addon:example_personality' from 'example_addon:tardis_personality/example_personality.json': ...
```

When it's done, zip the *contents* of the folder (not the folder itself), so `addon.json` is at the top of the zip.

## What else can go in it

Anything a normal data pack or resource pack can hold also works: recipes, loot tables, tags, advancements, sounds,
models, textures and translations. That includes the mod's own: an addon can retexture a block, change a recipe or
add to a tag like any other pack.
