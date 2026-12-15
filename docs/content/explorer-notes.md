---
title: Explorer notes
---

| | |
|---|---|
| Folder | `data/<ns>/explorer_note/` |
| Java needed | no |
| Reloads with | `/reload` |

Explorer notes are the handwritten pages players find and read: logbook scraps, rumours, lore. Each file is one note.

```json title="data/example_addon/explorer_note/backstory/example_note.json"
{
  "kind": "backstory",
  "title": "Logbook, Torn Page",
  "author": "M. Hale",
  "weight": 10,
  "pages": [
    "She won't fly when I'm cold and in a hurry. Took me a week to work that out.",
    "Kettle first. Then the lever. She's been fine since."
  ],
  "personalities": ["gallifreyan_chronicles:submissive"],
  "traits": []
}
```

## Fields

| Field | Required | Notes |
|---|---|---|
| `kind` | yes | `backstory`, `finding` or `lore`. See below. |
| `title` | yes | |
| `author` | yes | |
| `pages` | yes | 1 to 8 pages of text. `\n` starts a new line. |
| `weight` | no, 10 | 1 to 1000. How often it's picked compared to other notes of the same kind. |
| `personalities` | no | personality ids this note is written for |
| `traits` | no | trait ids this note is written for |

Putting a note in a subfolder like `backstory/` is only for tidiness. The `kind` field is what counts.

## Kinds

| Kind | Is |
|---|---|
| `backstory` | written by someone who lived with a particular TARDIS. Reading one inside that TARDIS gives its trust a small, one-off boost, once per note. |
| `finding` | about finding something. Map-fragment hunts use these. |
| `lore` | general background |

## Matching a TARDIS

A note with no `personalities` and no `traits` is **generic** and suits any TARDIS.

A note with either list only suits a TARDIS whose personality is in `personalities` (if that list isn't empty) *and*
which has at least one of `traits` (if that list isn't empty).

When the mod picks a note for a particular TARDIS, it chooses from the notes of the right kind that suit it. Notes
written for it count three times their `weight`, so a backstory written for an aggressive TARDIS usually wins over a
generic one. When it picks a note without a TARDIS in mind, only generic notes are used.

Writing backstory notes for a personality is a good way to hint at how it behaves before the player has
[discovered](../mind/discovery.md) it.

## Translations

`title`, `author` and each page are also translation keys, built from the note's id with `:` and `/` turned into dots:

```
explorer_note.example_addon.backstory.example_note.title
explorer_note.example_addon.backstory.example_note.author
explorer_note.example_addon.backstory.example_note.page.1
explorer_note.example_addon.backstory.example_note.page.2
```

If a key exists in the player's language it's used. If not, the text in the file is shown. So you only need lang
entries for languages other than the one you wrote the file in.

## Testing

```
/gc note give example_addon:backstory/example_note
/gc tardis <id> note backstory 3
```

The first gives you the note. The second gives you three backstory notes picked for that TARDIS, so you can check your
`personalities` and `traits` match the way you meant.
