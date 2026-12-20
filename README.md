<p align="center"><img src="build/icon.png" width="112" alt=""></p>

<h1 align="center">Vellum</h1>

<p align="center"><b>A free sketching studio for architecture and design.</b><br>
Stacked trace paper, hand-drawn ink and pencil, drawing to scale, and a colour wheel you can see all at once.<br>
For Windows, Mac and Linux. No account, no subscription, works offline.</p>

<p align="center"><a href="https://github.com/Sisyphus22/vellum-sketch/releases/latest"><b>Download Vellum</b></a></p>

![Vellum with a floor plan sketched on trace paper](docs/screenshot.png)

## Why Vellum exists

The best sketching apps for architects cost a monthly fee, and some only run on a Mac. Students and new designers often need these tools most at exactly the time they can least afford them. Vellum is a free alternative for that moment: the trace-paper way of working that architects love from apps like Morpholio Trace, and a full colour wheel inspired by Concepts, in one app that anyone can download and keep.

## What you can do

**A tool wheel like the pros use**
- Your pens sit on a round tool wheel in the corner. Turn it, tap a pen, and drag the numbers in the middle to change size, ink and steadiness. Undo, redo and Select are on the wheel too.
- Tap the colour dot in the middle and the ColoVrs wheel opens around it, over your drawing. You can keep drawing while it's open.

**Draw like on real paper**
- Technical pen, fine liner, sketchy ink, brush marker, graphite pencil, charcoal and watercolour wash. Lines look hand drawn, with a little wobble and ink bleed, or switch to crisp CAD lines. Straight lines, ruler lines and perspective lines are drawn the way architects sketch them freehand: they overshoot the corners, bow a little, land firmly and lift off lightly, and long ones are sometimes gone over twice.
- Tilt a stylus, or use the Tilt slider, to shade with the side of the pencil.
- Seven pen slots you set up yourself: type, size in millimetres with ISO pen sizes, opacity and line type (solid, dashed, dotted, centre line).
- ScalePen keeps line weights true to the drawing scale as you zoom.

**Work in layers of trace**
- Stack sheets of white or yellow trace, or clear film, over a drawing paper and each other. Each sheet has its own tint and opacity, and can be hidden, moved, copied or merged.
- Put a photo, plan or PDF screenshot under the paper and trace over it.
- Trace over 3D models (GLB, glTF, OBJ, STL): orbit to the view you want and Vellum sets up the perspective for you.

**Draw to scale**
- Set a drawing scale (1:20 to 1:500, or your own), or measure a line you know and Vellum works out the scale.
- A scale grid as lines or dots, dimensions, area and perimeter of rooms, and an area schedule you can copy into a spreadsheet.
- Ruler, set square and protractor, with snapping, and 1-point and 2-point perspective guides.

**Paper your way**
- 19 Vellum canvases to draw on (kraft, parchment, chipboard, concrete, limestone, slate, zinc, leather, frosted glass, mylar and trace papers) plus Thirds, Fourths, Golden section and Triangles guides. They're drawn by Vellum's own code, so they're free to use and share. Add your own canvas pictures too.
- Truly endless paper: draw as far as you like in any direction. Parts you've scrolled away from are packed into small tiles, the way map apps do, so there's no size limit. Or pick a fixed sheet: A4, A3, A2, A1 or any size you type. Export only the part you drew, what's on screen, or the whole sheet.
- Use your own canvas textures (kraft, slate, concrete and more) and composition guides.

**Fill and finish**
- The **Pattern library** in the toolbar has 25 hatches and patterns to fill a room with, or paint by hand: brick, concrete, timber, insulation, stone, grass, paving, tiles, herringbone and more. Choose line weight, angle, scale and a colour behind.
- Lasso fill: draw around any area and it fills with your pattern, no closed outline needed. A roller brush and a pattern brush paint patterns by hand.
- Room labels in handwriting or as numbered tags.
- Stencils for trees, plants, people, animals, cars, furniture, weather and symbols at true size, as filled shapes or as clean line drawings, in top-down (plan) and side (elevation) views. Drag one straight onto your drawing. Add your own stencils from any PNG folder.
- The Knife cuts out part of a drawing to move, scale, skew, flip or copy it.

**ColoVrs™, the colour wheel**

![The ColoVrs colour wheel](docs/colovrs.png)

Click your colour and ColoVrs slides out of the corner over your drawing, so you can turn the wheel and look at your sketch at the same time. There's also a big full-screen wheel. ColoVrs puts more than 2,500 colours in 19 palettes on one wheel, the way artists' marker sets are laid out: each colour family is a spoke, deep near the centre and pale at the tip, all the way around the hue circle, with greys in their own ring. Drag to spin the wheel, point at any colour to compare it side by side with the one you're using, zoom in to see each colour's code, or show one palette at a time. You can add your own palettes from a screenshot of colour squares.

ColoVrs is for people who think in colour. If you compare colours at a glance, you can see them all together here instead of scrolling through lists.

## Download and install

Go to **[Releases](https://github.com/Sisyphus22/vellum-sketch/releases/latest)** and pick the file for your computer.

| Computer | File | Notes |
|---|---|---|
| Windows | `Vellum-Setup-…exe` | Installs Vellum with a Start menu and desktop shortcut. |
| Windows (no install) | `Vellum-Portable-…exe` | Runs straight away, for example from a USB stick. |
| Mac | `Vellum-…-mac.dmg` | Open it and drag Vellum into Applications. |
| Linux | `Vellum-…-linux.AppImage` | Make it executable and run it. |

Vellum is free, so it isn't signed with a paid developer certificate. The first time you open it:
- **Windows** may show "Windows protected your PC". Click **More info**, then **Run anyway**.
- **Mac** may say the app can't be opened. Right-click Vellum in Applications and choose **Open**. If it says the app is damaged, open Terminal and run `xattr -cr /Applications/Vellum.app`, then open it again.

Your drawings, pens, palettes and canvases are saved on your own computer. Use **Save** to keep a sketch as a file, and **Export** for a PNG picture.

## Adding your own stencils and canvases

- **Stencils:** open the stencil library and choose **Add a folder**. Any PNG works. If a file name includes its real size, like `Oak tree (8000 x 8000 mm).png`, Vellum places it at true scale.
- **Canvases:** click **Canvas** in the top bar and choose **Add a folder**. Photos become paper textures, and see-through PNGs with lines on them become composition guides.

These stay on your computer. They're never uploaded anywhere.

## Run it from the code

You need [Node.js](https://nodejs.org) 20 or newer.

```
npm install
npm start
```

`npm run dist` builds an installer for the computer you're on. The app itself is a single page in [`app/index.html`](app/index.html), so you can also open it in a browser by serving the `app` folder.

## Credits

Made by Sisyphus22, with help from Claude.

- 3D tracing uses [three.js](https://threejs.org) (MIT licence).
- Fonts: [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) and [Architects Daughter](https://fonts.google.com/specimen/Architects+Daughter), both under the SIL Open Font Licence.
- The desktop app is built with [Electron](https://www.electronjs.org).

Vellum isn't affiliated with or endorsed by Morpholio, TopHatch (Concepts) or COPIC. Their names appear only to describe what inspired this app.

## Licence

MIT. Use it, change it and share it freely. See [LICENSE](LICENSE).
