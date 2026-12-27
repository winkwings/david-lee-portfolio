# David Lee portfolio

[View the portfolio](https://winkwings.github.io/david-lee-portfolio/)

Open `index.html` in a browser to preview the site. If your browser restricts local files, run `python3 -m http.server 8080` in this folder and open http://localhost:8080. The site uses plain HTML, CSS and JavaScript. No build step is required.

## Add a new work

1. Put the cover in `assets/images/`. A landscape image around 1600 × 900 works well. Put any MP3s in `assets/audio/`. On GitHub, open each folder and choose **Add file → Upload files**. Match capitalization exactly.
2. Open [works.js](works.js) and choose the pencil icon on GitHub or use a text editor. Paste the block below on a new line immediately after `const projects = [`. Keep its final comma. The first entry becomes the large featured card. To keep the current feature, paste the block just before the final `];` instead.
3. Replace the sample values with your text and filenames. Choose `game` for Game music, `film` for Music to picture or `sound` for Sound design. The site builds the cards, filters and project dialogs from this file.
4. Save and refresh the preview. Check the new card under **All work** and its category. Open it, check the credits and play each track. On GitHub, use **Commit changes** to save each edit. GitHub Pages publishes changes from the root of `main`. Follow the [build status](https://github.com/winkwings/david-lee-portfolio/actions) after saving.

```js
{
  group: "sound",
  title: "Forest Ambience",
  image: "forest.jpg",
  excerpt: "Environmental sound design",
  role: "Sound designer",
  tools: "Reaper",
  description: "I recorded wind and leaves and layered them into a loop.",
  sections: [
    {
      heading: "Forest at dusk",
      tracks: [
        { title: "Dusk loop", audio: "assets/audio/dusk.mp3" },
      ],
    },
  ],
},
```

## Video and other options

- To add a video, paste this block inside `sections` before the first section. Use the playback ID after `player.mux.com/`. For video alone, remove the section containing `tracks`. For an example, see ChronoRewind.
  
  ```js
  {
    heading: "Video",
    mux: "YOUR_MUX_PLAYBACK_ID",
    ratio: "16/9",
    credit: "Put your exact video credit here.",
  },
  ```
- For more audio, repeat the object inside `tracks`. Add `image: "scene.jpg"` inside a track to display a still above the player. See MRP Final.
- The card and dialog use the same `title`. Put the original post excerpt in `excerpt`, the complete “What I did” text in `description` and the exact video attribution in `credit`. The site supplies the labels automatically.
- A category appears once it has a work. For example, adding the sample above makes the Sound design filter visible.
- Keep the quotation marks around text. Write a quotation inside a string as `\"` using a straight double quote, or use curly quotes directly. If the gallery disappears, check for missing commas, quotes or brackets. You can run `node --check works.js` if Node is installed.

## Hosting and maintenance

The five existing videos use Mux. The six existing MP3 URLs point to the original GitHub Pages audio folder. Before retiring that hosting, place your own copies of the six MP3s in `assets/audio/` and replace the URL prefix `https://xesyloh.github.io/davidleecompose/assets/audio/` in [works.js](works.js) with `assets/audio/`. Check each player before removing the old files. All images are local.

Edit [index.html](index.html) for the bio, services or email. [style.css](style.css) controls the design and [portfolio.js](portfolio.js) handles interaction. Keep `index.html` at the repository root so GitHub Pages can find it.
