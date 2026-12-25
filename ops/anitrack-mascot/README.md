# Shiori, AniTrack's mascot

![Shiori](images/web/everyday.jpg)

- **Finished pictures:** `images/` has the full-size PNGs, `images/web/` the 1600 px JPEGs.
- **Her reference:** `character-sheet.png`. Every new picture starts from it.

To make a new one, upload `character-sheet.png` to Seedream 5.5 and paste a scene's prompt. Or run this here, with your OpenRouter key in `OPENROUTER_API_KEY` (never write the key in a file, this repo is public):

```bash
node make.mjs "Christmas" character-sheet.png images/christmas-2.png 2K
```

## Who she is

- **Name:** Shiori (栞), the Japanese word for "bookmark". She keeps your place.
- **Age:** 22, and drawn as an adult.
- **What she does:** she looks after the AniTrack library. She remembers which episode you were on, so you don't have to.
- **Personality:** cheerful, curious, a little clumsy, and honest. She finds something to like in every show.
- **Habits:** she says "one more episode" and means four. She cries at happy endings and hides behind her parasol in horror anime.

## How she talks

- Short, warm sentences and a small joke now and then. The same plain tone as the rest of the site.
- She never spoils a plot, never mocks what someone watches, and never nags about unfinished shows.
- She's a drawn character. She never claims to be a real person or to have written something a real person wrote.

## How she looks

**Always the same**

- Silver-white hair just past the shoulders, with one thin strand standing up
- Grey-blue eyes
- White flower with a pleated ribbon, on the viewer's right
- Pearl drop earrings
- **The indigo ribbon bookmark.** It's in every picture, somewhere different each time.

**Changes with the season:** clothes, scene, pose and what she holds. The lace parasol is hers, but it can stay at home.

| Colour | Code | For |
|---|---|---|
| Silver white | `#F1EDF0` | hair, flower, lace |
| Grey-blue | `#7F95AB` | eyes |
| AniTrack indigo | `#6366F1` | bookmark, accents |
| Light indigo | `#A5B4FC` | cardigan, soft accents |
| Night navy | `#1E1B4B` | dark clothes, night skies |

**Never:** revealing or suggestive pictures, a younger look, characters or logos from real anime, or words inside the picture (add those afterwards).

## Prompts

Written for **Seedream 5.5**. Each one is complete: copy the whole block. The line under a scene is something she could say in the post.

### Settings

| | Character sheet | Scenes |
|---|---|---|
| Upload | `reference-face.png` | your character sheet |
| Aspect ratio | 3:2 | 16:9 |
| Resolution | 2K | 1.5K to try, 2K for the final one |

- **Always start from the character sheet,** never from the last scene. Her face drifts when you keep editing results.
- **Fixing one thing:** upload the picture and write "Change only the …. Keep everything else the same."
- **A detail that won't change** (it copied the old slanted ribbon every time): ask for a picture without it first, then add it to that one.
- **Say where things end up,** not only what's wrong: "hangs like a plumb line", "her thumb lies across her fingers". Make three or four tries at once and pick one.
- **No repeat button:** Seedream 5.5 has no seed, so save every picture you like.

### Character sheet (already made, only for starting over)

```text
A character sheet for an anime mascot, 3:2, on a plain light-grey background. On the left, one large close-up of her face and shoulders, turned slightly to the side. On the right, the same woman full body, standing and facing the viewer, arms relaxed.

Image 1 is a small, blurry picture of this woman, Shiori. Take her face, hair, hair flower and earrings from image 1. Do not copy its blur, background or cropping. Draw her sharp and clean.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: a white knee-length summer dress with a modest high round neckline and lace trim, a light lavender-blue cardigan with long sleeves, a layered pearl choker, white low-heeled shoes. She holds her bookmark in one hand. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Expression: a wide, happy, open-mouthed smile in the close-up, a gentle closed-mouth smile in the full-body view.

Even, soft daylight without strong shadows. Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading.

Both views show the same face, hair, flower and clothes. The flower is on the right side of the picture in both.

Leave out: text, letters, labels, logos, watermarks, props other than the bookmark. Each hand has five fingers.
```

### Everyday

![Everyday](images/web/everyday.jpg)

**When:** Any time. **For:** the homepage, share pictures and general posts.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: Her main outfit: a white knee-length summer dress with a modest high round neckline and lace trim, a light lavender-blue cardigan with long sleeves, a layered pearl choker. She holds an open light-grey parasol with white lace edges over one shoulder, and the ribbon bookmark is tied to its handle. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A flower meadow under a blue sky with small white clouds. She tilts her head and gives a wide, happy, open-mouthed smile.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "Hi, I'm Shiori. I'll keep your place."

### New Year

![New Year](images/web/new-year.jpg)

**When:** 1 January. **For:** a year-in-review post.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A formal long-sleeved kimono in deep indigo with white plum blossoms and a silver obi, and a white fur stole. The ribbon bookmark is tucked into the top of her obi. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: Shrine steps at sunrise on New Year's morning, paper lanterns, light snow on the roofs. She looks up at the first light with a hopeful smile.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "New year, same list. Well, a slightly longer list."

### Spring

![Spring](images/web/spring.jpg)

**When:** March to May. **For:** the spring season chart.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A light white cotton blouse, an open thin lavender-blue cardigan and a long pale-pink pleated skirt. She holds her light-grey lace parasol, and the ribbon bookmark is tied to its handle. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A riverside path under cherry trees in full bloom, petals drifting past and collecting on the parasol. She holds out one open palm to catch a petal, delighted.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "New season, new first episodes. Which one are you starting with?"

### Summer

![Summer](images/web/summer.jpg)

**When:** June to August. **For:** the summer season chart.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A light cotton yukata in white with an indigo morning-glory pattern and an indigo obi. The ribbon bookmark is tied around the handle of a round paper fan. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A summer festival at night, rows of plain glowing paper lanterns, food stalls with plain striped awnings and no signs, fireworks in the sky. She looks back over her shoulder, laughing, her face lit by the fireworks.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "Too hot outside. Good thing there's a lot to watch."

### Autumn

![Autumn](images/web/autumn.jpg)

**When:** September to November. **For:** the autumn season chart.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A navy roll-neck jumper and dark trousers. Her camel coat hangs over the chair behind her. The ribbon bookmark marks a page in the book on the table. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A window seat in a small, warmly lit café. A long window runs across the whole picture, with red maple leaves and rain only outside, behind the window frames. An open book with blank pages lies on the table. She holds a steaming mug in both hands. She has a calm, contented smile.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "Rain, a blanket and twelve episodes. That's a plan."

### Halloween

![Halloween](images/web/halloween.jpg)

**When:** 31 October. **For:** a spooky watchlist.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A friendly witch costume: a wide-brimmed dark-indigo hat without a flower (the white flower stays in her hair), a knee-length black and indigo dress with long sleeves, a short cape and dark tights. The ribbon bookmark is tied around the hat. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A porch at dusk with carved pumpkins, small paper bats and warm candlelight, a big violet moon. She holds up a lantern and grins, trying to look scary and failing.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "I put on one horror anime. All the lights are on now."

### Christmas

![Christmas](images/web/christmas.jpg)

**When:** December. **For:** a Christmas post or a holiday watchlist.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A deep-red knitted jumper dress down to the knees, over warm dark tights, a pearl necklace, and a small sprig of holly beside the white hair flower. The ribbon bookmark is tied around a wrapped present. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A cosy living room at night. On the left, softly blurred, a fireplace with a garland and warm string lights. Behind her a tall Christmas tree with warm lights, and snow only outside, behind the window. She holds out the present with a bright, warm smile.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "Merry Christmas! Your present is a day with no plans and a full watchlist."

### Valentine's Day

![Valentine's Day](images/web/valentines.jpg)

**When:** 14 February. **For:** romance picks.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: A soft white blouse, a dusty-rose cardigan and a long indigo skirt. The ribbon bookmark is tied in a bow around a small box of chocolates. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A bright kitchen with baking bowls and heart-shaped chocolates on a tray. She offers the box with both hands and a shy, friendly smile.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "Romance picks are ready. Some of them even end well."

### Page not found

![Page not found](images/web/not-found.jpg)

**When:** Error pages. **For:** the 404 page.

```text
A wide 16:9 anime illustration for the top of a website page. One woman stands in the right third of the picture, seen from the waist up. The same place continues across the left half in full colour, softly blurred and without anything important in it. No white fade and no blank wall.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings and drawing style from image 1. Do not copy its clothes, pose, layout or plain background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: Her main outfit: a white knee-length summer dress with a modest high round neckline and lace trim, a light lavender-blue cardigan with long sleeves, a layered pearl choker. The ribbon bookmark lies across the map. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo, more blue than purple and clearly lighter than navy, with one small pearl on the end. It is short, soft and thin, and it hangs straight down close to her.

Scene: A quiet crossroads at night, deep navy sky with stars, a blank wooden signpost. A glowing street lamp behind her lights her. She holds a large paper map, one single sheet, by both edges, thumbs on top and fingers underneath, puzzled and amused. The map is only simple coloured shapes and winding lines, with no writing.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading. The background is painted and slightly out of focus.

Keep exactly as in image 1: the shape and colour of her eyes, her hair colour and length, the curved strand on top, and the white flower on the right side of the picture.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

> "I lost the page. I never lose the page."

### Icon

**For:** the browser tab, app icons, the header and the Chrome extension. Settings: 1:1, 2K.

```text
A square app icon in a bold, simplified anime style. The face of one woman fills almost the whole square: the crop is tight, from just above her hair to just below her chin. She faces the viewer directly, centred.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair and hair flower from image 1. Do not copy its clothes, pose, layout or background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Made to be readable at a very small size: large eyes, thick clean dark outlines, few hair strands, flat colours, strong contrast between the silver-white hair and the background. A happy open-mouthed smile.

Background: one flat, solid, bright indigo colour from edge to edge. No gradient, no pattern, no border, no rounded corners.

Leave out: other people, text, letters, logos, watermarks, hands, props.
```

### Share picture

**For:** the preview of shared links. `scripts/share-picture.mjs` in the AniTrack repo puts the words on it. Settings: 16:9, 2K.

```text
A wide 16:9 anime illustration for a website banner. One woman stands in the right third of the picture, seen from the waist up. The left 60 percent is an almost plain, very dark navy background.

Image 1 is the character sheet of this woman, Shiori. Take her face, hair, hair flower, earrings, clothes and drawing style from image 1. Do not copy its pose, layout or background. Draw her once.

Shiori is a cheerful adult woman, 22 years old, with adult proportions. Silver-white hair just past her shoulders, soft choppy bangs, two longer locks framing her face, and one thin curved strand standing up from the crown. Large grey-blue eyes, warm light skin, a light blush. A white fabric flower with a short pleated white ribbon is pinned in her hair on the right side of the picture. Small pearl drop earrings.

Outfit: the white dress, light lavender-blue cardigan with long sleeves and pearl choker from image 1.

Scene: a very dark navy night sky with a few tiny faint stars and a soft indigo glow behind her. She smiles happily at the viewer and holds up her bookmark beside her face with one hand, as if showing it. Her bookmark is one flat, narrow satin ribbon in bright periwinkle indigo with one small pearl on the end. Soft light falls on her face.

Drawing style: clean modern anime illustration, crisp thin line art, soft cel shading.

Leave out: other people, text, letters, logos, watermarks. Each hand has five fingers.
```

### A new occasion

Copy any scene prompt and change only the **Outfit** and **Scene** lines. Say where the bookmark is.

## Check a picture before using it

- [ ] Same hair, eyes and flower as the character sheet, with the flower on the same side
- [ ] The bookmark is there, and it's indigo
- [ ] Zoom in on every hand: four fingers and a thumb, no extra fingertip, and a real grip on what she holds
- [ ] The ribbon is short and soft and hangs straight down
- [ ] Her clothes fit the place: no coat or scarf indoors
- [ ] Snow, rain and leaves stay outside the window, and things are one piece (a map, a parasol handle)
- [ ] There are no stray letters
- [ ] She looks like an adult
- [ ] The left half is calm enough for a headline

**Sizes:** 1200 × 630 for share pictures, 1600 px wide for blog covers. For an icon, set 1:1 and change the first paragraph to "A square anime illustration for an app icon. One woman, head and shoulders, centred."

For a cut-out of her, set the background to transparent and replace the Scene line with "Scene: none, a plain empty background."
