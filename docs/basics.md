---
title: The basics
---

This page covers what you need to know before making your first addon. If you've made data packs or resource packs
before, you can skip most of it.

## What an addon is

An addon is a folder of files that Gallifreyan Chronicles reads when the game starts or a world loads. The files describe
new things for the mod: a new TARDIS personality, a new interior, a new sky. You don't write any code. You write small
text files that say what you want.

You can share an addon as a folder, or zip it up and share the `.zip`.

There are also **Java addons**, which are proper mods written in Java. You only need one of those for things like new
items or blocks. Everything on these pages up to the Advanced section is about the normal kind, which needs no
programming.

## Where addons go

Addons go in the `gc_addons` folder in your Minecraft folder. The easy way to find it:

1. Start the game.
2. On the title screen, click **Addons**.
3. Click **Open Addons Folder**.

Each addon is one folder (or one `.zip`) inside `gc_addons`. The Addons screen lists them and lets you switch each one
on or off.

## What's inside one

```text
example_addon/
├── addon.json         the addon's name, version, and so on
├── pack.mcmeta        tells Minecraft this is a pack
├── data/              files that change how things work
│   └── example_addon/
│       └── tardis_personality/
│           └── example_personality.json
└── assets/            files that change how things look and sound
    └── example_addon/
        ├── lang/
        └── textures/
```

- **`data/`** holds the rules: personalities, interiors, Dalek stats, notes. The server reads these.
- **`assets/`** holds the looks: textures, models, sounds, translations. Each player's game reads these.

You only need the folders you actually use. A personality addon has no `assets/` at all.

The folder names matter. The mod finds a file by where it is, so a personality has to be in
`data/<something>/tardis_personality/`. Put it anywhere else and it's ignored.

## Namespaces and ids

The folder straight after `data/` or `assets/` is your **namespace**. In the example above it's `example_addon`. It
keeps your files apart from the mod's and from other addons'.

- use lower-case letters, numbers and underscores: `example_addon`, not `Example Addon`
- use the same namespace for everything in your addon
- don't use `gallifreyan_chronicles` or `minecraft`. Those belong to the mod and the game.

Every file gets an **id**: its namespace, a colon, then its file name without `.json`.

| File | Id |
|---|---|
| `data/example_addon/tardis_personality/example_personality.json` | `example_addon:example_personality` |
| `data/example_addon/tardis_interior/example_interior.json` | `example_addon:example_interior` |

Ids are how you point at things: in other files, and in commands.

## JSON

Almost every addon file is **JSON**. It's a way of writing settings as text. Here's a whole file:

```json
{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 45 },
  "on": {
    "landing": ["reveal"]
  }
}
```

The rules:

| Thing | Looks like | Notes |
|---|---|---|
| object | `{ ... }` | a group of named settings. The whole file is one. |
| name and value | `"how_common": 10` | the name is in double quotes, then a colon, then the value |
| text | `"hello"` | always double quotes, never single |
| number | `10`, `0.5`, `-3` | no quotes |
| yes/no | `true`, `false` | no quotes |
| list | `[ "a", "b" ]` | square brackets, items separated by commas |

Commas go *between* things, never after the last one:

```json
{
  "one": 1,
  "two": 2
}
```

The mistakes everyone makes:

- a missing comma between two settings
- an extra comma after the last setting
- single quotes `'like this'` instead of double quotes
- a `{` or `[` that's never closed

Use an editor that understands JSON, like VS Code, Notepad++ or Sublime Text. It colours the file and underlines mistakes
before you even load the game. Notepad works but won't help you.

## Reloading

You don't need to restart the game to see most changes.

| You changed | Do this |
|---|---|
| a file in `data/` | run `/reload` in a world |
| a file in `assets/` | press F3 and T together |
| added a new addon, or changed `addon.json` | open the Addons screen so it notices, then open the world again |
| a Java addon | restart the game |

## Commands

The mod's `/gc` commands let you test things quickly: give a TARDIS your personality, set its stress, check what it's
feeling. Most of them need cheats. In single player, open the world to LAN with **Allow Cheats** on, or create the
world with cheats on.

`/gc id`, run inside a TARDIS, tells you its id. Most other commands need it:

```text
/gc tardis <id> mind inspect
```

## When something's wrong

If a file has a mistake, the mod skips that file and writes the reason in the **game log**. Nothing crashes. The rest
of your addon still loads.

To read the log, open `logs/latest.log` in your Minecraft folder, or turn on the log window in your launcher. Search it
for your namespace. [When it won't load](troubleshooting.md) explains the common messages.

## Words you'll see

| Word | Means |
|---|---|
| addon | a folder of files that adds to the mod |
| data addon | the normal kind, made of files. No code. |
| Java addon | a mod written in Java. Advanced. |
| namespace | your addon's short name, like `example_addon` |
| id | `namespace:name`, how a file is referred to |
| JSON | the text format most addon files use |
| personality | how a TARDIS behaves: when it refuses to fly, how it reacts to things |
| trait | a smaller quirk on top of a personality |
| event | something that happens to a TARDIS, like landing |
| action | something a TARDIS does in response, like throwing sparks |
| `addon.json` | the file that names your addon |
| `pack.mcmeta` | the file that tells Minecraft your folder is a pack |

## Next

Make something: [Your first addon](first-personality.md) goes from an empty folder to a working TARDIS personality.
