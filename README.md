# Bella's little garden

## Run it on your computer
1. Unzip the folder completely (on Windows: right-click > Extract All).
2. Double-click `index.html`. It opens in your browser. That's all.

Nothing to install, and it works offline.

## The story
1. The kitten says bonjour.
2. Tap the rose bush, the sleepy cloud and the toadstool, then tap each treasure.
3. Tap the bud and watch it bloom.
4. The kitten brings the letter.

## Change things
Edit a file in any text editor, save, then refresh the browser.

| What | Where |
|---|---|
| The letter and signature | `index.html`, inside `<article id="letter">` |
| Opening greeting | `index.html`, inside `<section class="panel" id="intro">` |
| Ribbon words | `js/art.js`, search for `Tu es` |
| Name written in fireflies | `js/main.js`, search for `"Bella"` |
| Treasure messages | `js/main.js`, search for `const lines` |
| Where the hiding places sit | `js/main.js`, search for `const places` |
| Interface colours | `css/style.css`, the `:root` block at the top |
| Garden, kitten, flower artwork | `js/art.js` |

To edit the name everywhere, search all files for `Bella`.

## Send it to Bella
She needs a web link; a zip is awkward to open on a phone.
1. Go to https://app.netlify.com/drop
2. Drag the unzipped `bella` folder onto the page.
3. It gives you a link. (It may ask for a free account to keep the site online.)

Anyone who has the link can open it. Open it on your own phone first.

## Files
- `index.html` the page and the words
- `css/style.css` look and layout
- `js/art.js` all drawings
- `js/effects.js` petals, butterflies, sparkles, sounds
- `js/main.js` the story, scene by scene
- `lib/gsap.min.js` animation library
- `fonts/` Cormorant Garamond and Dancing Script

## Optional: your own kitten picture
No images are needed. If you want to try one anyway, this prompt matches the style:

> Cute cream-colored kitten sitting, front view, big dark eyes, pink blush, lavender bow
> with a gold bell, soft storybook illustration, warm light from above, thin warm-brown
> outline, pastel palette, full body, transparent background.

A flat picture will not blink or wag its tail, so the built-in kitten will feel more alive.
