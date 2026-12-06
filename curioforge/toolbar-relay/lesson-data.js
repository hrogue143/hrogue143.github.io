'use strict';
const RELAY_GROUPS = {
  "photoshop": [
    {
      "parent": "lasso",
      "children": [
        {
          "id": "lasso",
          "name": "Lasso",
          "key": "L",
          "use": "Traces a selection freely as you drag the pointer.",
          "prompt": "Draw a loose selection around a hand-drawn cloud by tracing its wavy outline in one continuous drag."
        },
        {
          "id": "polygonal-lasso",
          "name": "Polygonal Lasso",
          "key": "L",
          "use": "Connects the points you click with straight selection edges.",
          "prompt": "Select the face of the stop sign by clicking each of its eight corners.",
          "svg": "<path d='m4.2 12.1 4.4-8.4 11.5 3.1-4.2 8.9-7.1-1.9Z'/><path d='M8.2 12.1c-1.6-.5-3.3.1-3.3 1.5s1.6 2.3 2.7 1.6c.8-.5 1.1-1.9.6-3.1Zm-1.2 3.4c-1.4 3.9 3.4 6.4 7.5 3.9'/>",
          "scene": "stop-sign"
        },
        {
          "id": "magnetic-lasso",
          "name": "Magnetic Lasso",
          "key": "L",
          "use": "Snaps a selection boundary to a contrasting edge as you follow it.",
          "prompt": "Trace a dark feather against a white card. Let the selection snap to its edge as you move the pointer.",
          "svg": "<path d='M4.3 12.8C1.8 10.8 3 7.9 5.8 6.6m6.3-2.2c3.8-.5 7.2.6 8.2 3.1 1.1 3.1-3.1 6.7-8 7.3'/><path d='M7.8 13.4c-2.5-.7-4.1 1.1-2.4 2.6 1.6 1.3 3.3-.6 2.4-2.6Zm-.8 3.3c-1.1 3.5 3.8 5.5 6.9 3.3'/><path d='m5.8 2.7.5 3.7a3.2 3.2 0 0 0 6.3-1l-.6-3.7' stroke-width='2.5'/><path d='m5.9 3.4.3 1.3m5.8-2.2.3 1.4' stroke='#333' stroke-width='.9'/>"
        },
        {
          "id": "selection-brush",
          "name": "Selection Brush",
          "key": "L",
          "use": "Paints a selection and displays the selected area as a colored overlay.",
          "prompt": "Brush a selection over a scarf and judge its coverage from the colored overlay as you paint.",
          "svg": "<path d='M3.3 13.2c2.1-4.2 7.2-5.1 10-3.3 2.1 1.5 2.1 4.8.5 7-1.8 2.7-5.7 4.1-8.6 3.2-3-.8-3.3-3.6-1.9-6.9Z' stroke-dasharray='2 2'/><path d='M10 13c2.5-3.6 7-8.3 11-10.6.5-.3 1 .2.7.8-1.7 4-5.6 9.1-9.1 11.8Z' fill='currentColor' stroke-width='.8'/><path d='M9.8 14.2c1.9 1.3 1.4 3.7-.3 4.4-1.2.5-3.3.4-4.9-.5 1.7-.2 2.1-.8 2.5-2 .5-1.6 1.7-2.3 2.7-1.9Z' fill='currentColor' stroke-width='.7'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/photoshop/using/selecting-lasso-tools.html",
        "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "rectangular-marquee",
      "children": [
        {
          "id": "rectangular-marquee",
          "name": "Rectangular Marquee",
          "key": "M",
          "use": "Makes a selection in the shape of a rectangle or square.",
          "prompt": "Drag from corner to corner to select a rectangular patch of pixels from a scanned poster."
        },
        {
          "id": "elliptical-marquee",
          "name": "Elliptical Marquee",
          "key": "M",
          "use": "Makes an oval selection, or a circular one when constrained.",
          "prompt": "Drag one oval outline around the face of a coin so the surrounding pixels stay outside the selection.",
          "svg": "<ellipse cx='12' cy='12' rx='9.3' ry='7.5' stroke-width='1.9' stroke-dasharray='3.2 2' stroke-linecap='butt'/>"
        },
        {
          "id": "single-row-marquee",
          "name": "Single Row Marquee",
          "key": "",
          "use": "Selects a strip one pixel high across the full image width.",
          "prompt": "Select exactly one horizontal row of pixels across an entire texture with one click.",
          "svg": "<path d='M2.1 11.1h19.8m-19.8 2h19.8' stroke-width='1.4' stroke-dasharray='3.1 2' stroke-linecap='butt'/>"
        },
        {
          "id": "single-column-marquee",
          "name": "Single Column Marquee",
          "key": "",
          "use": "Selects a strip one pixel wide through the full image height.",
          "prompt": "Select exactly one vertical column of pixels from the top of a scan to the bottom with one click.",
          "svg": "<path d='M11 2v20m2-20v20' stroke-width='1.4' stroke-dasharray='3.1 2' stroke-linecap='butt'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/photoshop/desktop/make-selections/get-started-selections/make-selections-with-marquee-tools.html",
        "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "object-selection",
      "children": [
        {
          "id": "object-selection",
          "name": "Object Selection",
          "key": "W",
          "use": "Detects an object within the region you indicate and selects its outline.",
          "prompt": "Draw a rough box around one sneaker in a product photo and let Photoshop detect the whole sneaker."
        },
        {
          "id": "quick-selection",
          "name": "Quick Selection",
          "key": "W",
          "use": "Expands a selection toward nearby boundaries as you brush across an area.",
          "prompt": "Brush inside a patterned jacket and let the growing selection follow the edge of the garment.",
          "svg": "<path d='M3.2 15.6c-.7-3.2 1.2-5.9 4.3-6.5m4.7 7.6c-.7 3.4-4.7 4.8-7.4 3' stroke-dasharray='2.5 2'/><path d='m10 12.8 8.6-9.9c1.1-1.2 2.9.1 2 1.6l-7.8 11.1Z' fill='currentColor' stroke-width='.8'/><path d='M9.5 13.8c-2.5.2-2.6 3-4.8 3.7 2.4 1.6 6.1 1.6 7.3-1.4Z' fill='currentColor' stroke-width='.9'/>"
        },
        {
          "id": "magic-wand",
          "name": "Magic Wand",
          "key": "W",
          "use": "Selects pixels that fall within a chosen color tolerance of the point you click.",
          "prompt": "Click once on a flat blue backdrop and use Tolerance to control which similar colors join the selection.",
          "svg": "<path d='m3.4 19.1 10.4-10.6 2.2 2.1L5.6 21.2Z' fill='currentColor' stroke-width='.9'/><path d='m13.4 8.8 1.5-1.6 2.2 2.2-1.5 1.5Z'/><path d='M5.4 2.8v4.9M3 5.2h4.9M17.9 2v4.2m-2.1-2.1H20M19.7 10.8v3.7m-1.8-1.9h3.7' stroke-width='1.4'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/photoshop/desktop/make-selections/get-started-selections/selection-tools-overview.html",
        "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "eraser",
      "children": [
        {
          "id": "eraser",
          "name": "Eraser",
          "key": "E",
          "use": "Removes pixels beneath the stroke on an unlocked pixel layer.",
          "prompt": "On a transparent paint layer, brush away a stray mark of several colors exactly where you drag."
        },
        {
          "id": "background-eraser",
          "name": "Background Eraser",
          "key": "E",
          "use": "Samples the background color beneath the crosshair and erases matching pixels as you brush.",
          "prompt": "Drag along a subject’s edge while sampling the backdrop under the brush crosshair to erase that color.",
          "svg": "<path d='m2.8 11 8.7-8.6 5.8 5.9-8.9 8.9H7.2z'/><path d='m6.3 7.6 5.3-5.2 5.6 5.8-5.3 5.3Z' fill='currentColor' stroke='none'/><g stroke-width='1.5'><circle cx='13.1' cy='19.2' r='2.1'/><circle cx='19.5' cy='19' r='1.9'/><path d='m14.6 17.6 6.3-6.7m-2.8 6.7-4.8-5'/></g>"
        },
        {
          "id": "magic-eraser",
          "name": "Magic Eraser",
          "key": "E",
          "use": "Turns similarly colored pixels transparent with a single click.",
          "prompt": "Make a sticker’s solid yellow background transparent in one click, using Tolerance to set the color range.",
          "svg": "<path d='m2.5 13 8-7.9 5.8 5.7-8.3 8.3H7z'/><path d='m6.2 9.3 4.4-4.2 5.6 5.8-4.4 4.1Z' fill='currentColor' stroke='none'/><path d='M7.8 19.1h10'/><path d='m16.1 1.7.8 2.5 2.4.8-2.4.8-.8 2.5-.8-2.5-2.4-.8 2.4-.8Zm4.7 6.5.5 1.5 1.4.5-1.4.6-.5 1.5-.5-1.5-1.4-.6 1.4-.5Z' fill='currentColor' stroke='none'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/photoshop/using/tool-techniques/magic-eraser-tool.html",
        "https://helpx.adobe.com/photoshop/using/tool-techniques/background-eraser-tool.html",
        "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "dodge",
      "children": [
        {
          "id": "dodge",
          "name": "Dodge",
          "key": "O",
          "use": "Lightens the tones in the areas you brush.",
          "prompt": "Lighten one shaded cheek with a few brush strokes while leaving the rest of the portrait alone."
        },
        {
          "id": "burn",
          "name": "Burn",
          "key": "O",
          "use": "Darkens the tones in the areas you brush.",
          "prompt": "Brush over the bright outer corners of a photo to darken the edges locally.",
          "svg": "<path d='m3.2 15.7.5-5.1c.1-.9.8-1.4 1.4-1.2l.8.4.5-3.5c.2-1 1.4-1.4 2-.8l.5.6.4-2.5c.1-.9 1.3-1.3 1.9-.6l.7.9 1.1-1c.7-.7 1.8-.3 1.9.7l.6 5.4 2.8 1.1 1.9 3.5-.1 3.4-4.3 4.5H9.4l-5.1-3.8Z' fill='currentColor' stroke='none'/><path d='m7.6 9.1 3.5 2.2 2.6-.1m1.6 1.4-2.6 2.7-2.4-.3' fill='none' stroke='#393939' stroke-width='1.2'/>"
        },
        {
          "id": "sponge",
          "name": "Sponge",
          "key": "O",
          "use": "Locally increases or reduces color saturation with brush strokes.",
          "prompt": "Mute the color in a bright red scarf by brushing over it in Desaturate mode.",
          "svg": "<path d='M4.5 9.2c1.6-2.2 4.1-2 5.9-3.1 2.2-1.3 3.2-2.9 6.1-2.2 3.4.8 4.2 3.5 3.6 6.2-.2 1.2 1 2.5.6 4.2-.4 2.1-2.5 2.7-4 3.9-1.4 1.1-2.4 2.9-5.3 2.4-1.2-.2-2.2-1.1-3.6-1.3-2.6-.4-5-1.2-5.3-4.1-.2-2 .6-4 2-6Z' fill='currentColor' stroke='none'/><g fill='#424242' stroke='none'><ellipse cx='6.9' cy='12.2' rx='1.5' ry='1.1'/><circle cx='12' cy='9.1' r='1.3'/><circle cx='16.4' cy='7.1' r='.9'/><ellipse cx='16' cy='13.2' rx='1.5' ry='1.1'/><circle cx='10.4' cy='16.6' r='1.2'/></g>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/photoshop/using/tool-techniques/sponge-tool.html",
        "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
      ]
    }
  ],
  "illustrator": [
    {
      "parent": "pen",
      "children": [
        {
          "id": "pen",
          "name": "Pen",
          "key": "P",
          "use": "Builds a new path point by point, with straight sections or curves.",
          "prompt": "Draw a new closed outline for a logo by clicking its corners and dragging some points to set curve handles."
        },
        {
          "id": "add-anchor-point",
          "name": "Add Anchor Point",
          "key": "+",
          "use": "Inserts an anchor on an existing path segment.",
          "prompt": "Insert one extra anchor between two existing anchors on a badge outline so the segment can be shaped more precisely.",
          "svg": "<g transform='translate(-.6 3.5) scale(.83)'><path d=\"m16 2 6 5.9-2.4 2.4-6-6ZM12.4 5.8l5.8 5.8-4.1 6.6-9.9 3 4.7-5.1a1.6 1.6 0 1 0-1.1-1l-4.6 4.8 2.7-9.4Z\" fill=\"currentColor\" stroke=\"none\"/></g><path d='M15.4 5.1h6.8m-3.4-3.4v6.8' stroke='currentColor' stroke-width='1.9'/>"
        },
        {
          "id": "delete-anchor-point",
          "name": "Delete Anchor Point",
          "key": "-",
          "use": "Removes an anchor and keeps the neighboring parts of the path connected.",
          "prompt": "Remove a redundant anchor from a logo outline while keeping the path connected on both sides.",
          "svg": "<g transform='translate(-.6 3.5) scale(.83)'><path d=\"m16 2 6 5.9-2.4 2.4-6-6ZM12.4 5.8l5.8 5.8-4.1 6.6-9.9 3 4.7-5.1a1.6 1.6 0 1 0-1.1-1l-4.6 4.8 2.7-9.4Z\" fill=\"currentColor\" stroke=\"none\"/></g><path d='M15.4 5.1h6.8' stroke='currentColor' stroke-width='1.9'/>"
        },
        {
          "id": "anchor-point",
          "name": "Anchor Point",
          "key": "Shift+C",
          "use": "Changes corners into smooth points or reshapes a segment by dragging it.",
          "prompt": "Pull direction handles out of a sharp corner to turn it into a smooth curve.",
          "svg": "<path d='m3 18.2 8.9-13 8.6 12.2-8.5-7.7Z' fill='currentColor' stroke='none'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html",
        "https://helpx.adobe.com/illustrator/desktop/draw-shapes-and-paths/modify-paths/convert-anchor-points-on-a-path.html",
        "https://helpx.adobe.com/illustrator/using/tool-techniques/anchor-point-tool.html"
      ]
    },
    {
      "parent": "direct-selection",
      "children": [
        {
          "id": "direct-selection",
          "name": "Direct Selection",
          "key": "A",
          "use": "Selects individual anchors or segments so you can reshape part of a path.",
          "prompt": "Move only the highlighted corner of this logo. The rest of its path should stay in place.",
          "scene": "logo-corner"
        },
        {
          "id": "group-selection",
          "name": "Group Selection",
          "key": "",
          "use": "Selects an object inside a group, then successive parent groups with repeated clicks.",
          "prompt": "Pick one wheel inside a grouped bicycle, then click the same wheel again to select its containing group.",
          "svg": "<g transform='translate(-1.2 2.1) scale(.84)'><path d=\"M5.5 2.1 20.4 17h-8.5l-6.4 5.2Z\" fill=\"#f3f3f3\" stroke=\"#242424\" stroke-width=\"0.95\" stroke-linejoin=\"round\"/></g><path d='M15 5.1h7m-3.5-3.5v7' stroke='currentColor' stroke-width='1.9'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/illustrator/desktop/manage-objects/select-objects/object-selection-methods-and-preferences.html",
        "https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html"
      ]
    },
    {
      "parent": "rectangle",
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "M",
          "use": "Draws rectangular or square vector shapes with straight sides.",
          "prompt": "Draw a plain square with four sharp corners for a sponsor logo."
        },
        {
          "id": "rounded-rectangle",
          "name": "Rounded Rectangle",
          "key": "",
          "use": "Draws a rectangle whose corners have a radius.",
          "prompt": "Draw a button that starts with rounded corners on all four sides.",
          "svg": "<rect x='2.6' y='5' width='18.8' height='14' rx='4' fill='none'/>"
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "L",
          "use": "Draws an oval or, when constrained, a circle.",
          "prompt": "Drag out a smooth oval for the face of a mascot without placing anchor points by hand.",
          "svg": "<ellipse cx='12' cy='12' rx='9.4' ry='7.1'/>"
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "",
          "use": "Draws a regular, straight-sided shape with a chosen number of sides.",
          "prompt": "Make a six-sided badge by entering the side count rather than clicking six separate corners.",
          "svg": "<path d='m7.2 3.9 9.6 0 4.8 8.1-4.8 8.1H7.2L2.4 12Z'/>"
        },
        {
          "id": "star",
          "name": "Star",
          "key": "",
          "use": "Draws a shape with alternating inner and outer points.",
          "prompt": "Create a five-point award symbol and adjust how deeply the gaps run between its points.",
          "svg": "<path d='m12 2.1 2.9 6.2 6.8.8-5.1 4.7 1.4 6.8-6-3.4-6 3.4 1.4-6.8-5.1-4.7 6.8-.8Z'/>"
        },
        {
          "id": "flare",
          "name": "Flare",
          "key": "",
          "use": "Creates a lens-flare object with a center, rays, and rings.",
          "prompt": "Add a lens reflection to an illustration by positioning a bright center and a trail of rings.",
          "svg": "<path d='m8 3 1.6 4.2 4.2 1.3-4.2 1.7L8 15l-1.6-4.8L2 8.5l4.4-1.3Z' fill='currentColor' stroke='none'/><circle cx='14.4' cy='14.7' r='3.4'/><circle cx='19.7' cy='19.8' r='2.2'/><path d='m11.3 11.2 9.7 9.6' stroke-width='.9'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/illustrator-tools-reference.html",
        "https://helpx.adobe.com/illustrator/desktop/draw-shapes-and-paths/modify-live-shapes/change-corner-radius-of-live-shapes.html",
        "https://helpx.adobe.com/content/dam/help/en/pdf/illustrator_reference.pdf#page=140"
      ]
    },
    {
      "parent": "line-segment",
      "children": [
        {
          "id": "line-segment",
          "name": "Line Segment",
          "key": "\\",
          "use": "Draws a single straight open line between two endpoints.",
          "prompt": "Drag once from the start of a caption to its end to create one straight divider."
        },
        {
          "id": "arc",
          "name": "Arc",
          "key": "",
          "use": "Draws one curved arc segment.",
          "prompt": "Draw one open quarter-ellipse to form the rounded edge of a bracket in one drag.",
          "svg": "<path d='M3.2 20.1C3.2 10.6 10.4 3.5 20.2 3.5' stroke-width='2'/>"
        },
        {
          "id": "spiral",
          "name": "Spiral",
          "key": "",
          "use": "Draws a path that curls inward around its center.",
          "prompt": "Draw a single coiling path for a shell illustration and change how tightly it winds.",
          "svg": "<path d='M21.4 16.5c-1.9 4.3-7 6.1-11.6 4.4C3.5 18.6 1.2 11 5.1 6.1 8.4 1.8 15.5 1.5 18.4 6.1c2.6 4-.2 9.6-4.6 9.4-3.8-.2-5.6-4.6-2.8-6.6 1.8-1.4 4.1.2 3.4 1.9'/>"
        },
        {
          "id": "rectangular-grid",
          "name": "Rectangular Grid",
          "key": "",
          "use": "Draws a rectangular grid with horizontal and vertical dividers.",
          "prompt": "Create a planner grid with four columns and six rows in a single operation.",
          "svg": "<rect x='2.6' y='4.3' width='18.8' height='15.4'/><path d='M8.9 4.3v15.4m6.2-15.4v15.4M2.6 9.4h18.8M2.6 14.6h18.8' stroke-width='1.3'/>"
        },
        {
          "id": "polar-grid",
          "name": "Polar Grid",
          "key": "",
          "use": "Draws a circular grid with concentric rings and radial dividers.",
          "prompt": "Build a radar dial from rings and spokes that all share the same center.",
          "svg": "<circle cx='12' cy='12' r='9.4'/><g stroke-width='1.2'><circle cx='12' cy='12' r='5.6'/><path d='M2.6 12h18.8M12 2.6v18.8M5.3 5.3l13.4 13.4m0-13.4L5.3 18.7'/></g>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/illustrator-tools-reference.html",
        "https://helpx.adobe.com/content/dam/help/en/pdf/illustrator_reference.pdf#page=135"
      ]
    },
    {
      "parent": "eraser",
      "children": [
        {
          "id": "eraser",
          "name": "Eraser",
          "key": "Shift+E",
          "use": "Brushes away portions of vector artwork along the stroke.",
          "prompt": "Brush a wide, open gap through the painted area of a vector shape."
        },
        {
          "id": "scissors",
          "name": "Scissors",
          "key": "C",
          "use": "Splits a path at the point you click.",
          "prompt": "Split an open vector line at one exact spot so its two sections have separate endpoints.",
          "svg": "<circle cx='5.4' cy='17.8' r='3.1'/><circle cx='12.3' cy='19.4' r='2.9'/><path d='m7.5 15.6 11.8-13M11.5 16.4 6.9 3.1m3.1 6.2 2.4 1.1' stroke-width='1.8'/><circle cx='10.8' cy='11.9' r='.95' fill='currentColor' stroke='none'/>"
        },
        {
          "id": "knife",
          "name": "Knife",
          "key": "",
          "use": "Slices a filled shape into separate pieces along the cut you draw.",
          "prompt": "Draw a wavy cut across a filled paper-shape illustration and move the two resulting pieces apart.",
          "svg": "<path d='m2.4 20.7 4.9-8.4L16.4 3c1.5-1.4 3.7-1.1 4.5.8.5 1.1.1 2.6-.8 3.5L10.8 16Z' fill='currentColor' stroke='none'/><path d='m7.3 12.5 3.1 3M4.2 18.9l4.6-5' stroke='#444' stroke-width='1.1'/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/illustrator/using/tool-techniques/scissors-tool.html",
        "https://helpx.adobe.com/illustrator/desktop/get-started/learn-the-basics/illustrator-tools-reference.html",
        "https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html"
      ]
    }
  ],
  "indesign": [
    {
      "parent": "type",
      "children": [
        {
          "id": "type",
          "name": "Type",
          "key": "T",
          "use": "Creates a text frame and edits the characters it contains.",
          "prompt": "Drag out a column on a newsletter page and begin typing the article into it."
        },
        {
          "id": "type-on-a-path",
          "name": "Type on a Path",
          "key": "Shift+T",
          "use": "Sets editable lettering along an existing open or closed path.",
          "prompt": "The circular badge already has an outline. Make its school name follow the top arc.",
          "svg": "<path d=\"M2.2 18.6c3.9-4.4 6.4-4.7 10.2-2.1 3.8 2.6 5.7 2.1 9.4-2.5\" stroke-width=\"1.55\"/><path d=\"M6 3.9h12l.4 3.8h-1c-.4-1.8-1.2-2.4-3.3-2.4H13v8c0 .9.7 1.2 2.1 1.2v1H8.9v-1c1.5 0 2.1-.3 2.1-1.2v-8H9.9c-2.1 0-2.8.6-3.2 2.4h-1z\" fill=\"currentColor\" stroke-width=\".45\" transform=\"rotate(15 12 10)\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/indesign/desktop/add-and-manage-text/type-on-a-path/add-delete-text-on-path.html",
        "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "rectangle-frame",
      "children": [
        {
          "id": "rectangle-frame",
          "name": "Rectangle Frame",
          "key": "F",
          "use": "Draws an empty four-sided graphics frame ready to receive an image.",
          "prompt": "Reserve a wide rectangular photo opening for the team picture before the photographer sends the file."
        },
        {
          "id": "ellipse-frame",
          "name": "Ellipse Frame",
          "key": "",
          "use": "Draws a circular or oval placeholder for a graphic.",
          "prompt": "Reserve a round opening for a student portrait in a yearbook spread.",
          "svg": "<ellipse cx=\"12\" cy=\"12\" rx=\"9.3\" ry=\"7.3\"/><path d=\"m5.4 6.8 13.2 10.4m0-10.4L5.4 17.2\" stroke-width=\"1.3\"/>"
        },
        {
          "id": "polygon-frame",
          "name": "Polygon Frame",
          "key": "",
          "use": "Draws a many-sided placeholder that can hold a placed graphic.",
          "prompt": "Create an empty six-sided window that will crop a photo for the science spread.",
          "svg": "<path d=\"m6.9 4.4 10.2 0 4.6 7.6-4.6 7.6H6.9L2.3 12z\"/><path d=\"m7.2 5 9.6 14m0-14L7.2 19\" stroke-width=\"1.3\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/indesign/desktop/create-lines-and-shapes/draw-lines-and-shapes/draw-placeholder-shapes.html",
        "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "rectangle",
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "M",
          "use": "Draws a four-sided shape with a fill and stroke.",
          "prompt": "Draw a solid rectangular color bar behind the folio at the bottom of the page."
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "L",
          "use": "Draws a circle or oval as a shape.",
          "prompt": "Draw the solid circular dot that marks a stop on a printed campus map.",
          "svg": "<ellipse cx=\"12\" cy=\"12\" rx=\"9.3\" ry=\"7.3\"/>"
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "",
          "use": "Draws a shape with a chosen number of sides and optional star inset.",
          "prompt": "Make a five-point star from a shape by setting its number of sides and star inset.",
          "svg": "<path d=\"m6.9 4.4 10.2 0 4.6 7.6-4.6 7.6H6.9L2.3 12z\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/indesign/desktop/get-started/toolbox/view-select-tools.html",
        "https://helpx.adobe.com/indesign/desktop/create-lines-and-shapes/draw-lines-and-shapes/draw-basic-lines-and-shapes.html",
        "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "free-transform",
      "children": [
        {
          "id": "free-transform",
          "name": "Free Transform",
          "key": "E",
          "use": "Combines resizing, rotation and skewing in one tool.",
          "prompt": "Resize a sticker and then turn it slightly with the same tool still selected."
        },
        {
          "id": "rotate",
          "name": "Rotate",
          "key": "R",
          "use": "Turns a selection around a reference point.",
          "prompt": "Pick the dedicated tool for turning a page decoration around a chosen pivot.",
          "svg": "<path d=\"M4 11.2a7.9 7.9 0 1 1 2.2 6.6\" stroke-width=\"2\"/><path d=\"m1.8 8.3 2.3 5.2 3.8-4.1\" fill=\"currentColor\" stroke-width=\".75\"/><circle cx=\"12\" cy=\"12\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"/>"
        },
        {
          "id": "scale",
          "name": "Scale",
          "key": "S",
          "use": "Resizes a selection relative to a reference point.",
          "prompt": "Use the dedicated sizing tool to enlarge an illustration to 150 percent around its lower-left corner.",
          "svg": "<path d=\"M8.9 3.4h11.8v11.8H8.9z\" fill=\"none\"/><path d=\"M3.2 12.8h8.1v8.1H3.2z\" fill=\"currentColor\" stroke=\"none\"/>"
        },
        {
          "id": "shear",
          "name": "Shear",
          "key": "O",
          "use": "Slants a selection along an axis.",
          "prompt": "Choose the dedicated skewing tool to lean a rectangular label sideways into a parallelogram.",
          "svg": "<path d=\"M8.7 5H21l-5.7 13.6H3z\"/><path d=\"M3 20.8h13.7\" stroke-width=\"1.15\" opacity=\".72\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/indesign/desktop/add-graphics-and-media/transform-and-arrange-objects/transform-objects.html",
        "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/keyboard-shortcuts.html"
      ]
    }
  ],
  "premiere": [
    {
      "parent": "track-select-forward",
      "children": [
        {
          "id": "track-select-forward",
          "name": "Track Select Forward",
          "key": "A",
          "use": "Selects a clip and the clips following it in the timeline.",
          "prompt": "Select the first shot of act two and everything after it so those shots can move together."
        },
        {
          "id": "track-select-backward",
          "name": "Track Select Backward",
          "key": "Shift+A",
          "use": "Selects a clip and the clips preceding it in the timeline.",
          "prompt": "Click the final shot of the opening and select the earlier shots leading up to it.",
          "svg": "<g transform=\"translate(24 0) scale(-1 1)\"><path stroke-dasharray=\"2.4 2\" stroke-linecap=\"butt\" d=\"M2.7 5h14.5v14H2.7Z\"/><path d=\"m14 7 7 5-7 5v-3H7v-4h7Z\" fill=\"currentColor\" stroke=\"none\"/></g>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/get-started/tour-the-workspace/tools-panel-and-options-panel.html",
        "https://helpx.adobe.com/premiere/desktop/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "ripple-edit",
      "children": [
        {
          "id": "ripple-edit",
          "name": "Ripple Edit",
          "key": "B",
          "use": "Trims one clip edge and shifts later clips to keep the sequence together.",
          "prompt": "Shorten an interview answer by two seconds and pull all later shots forward to close the gap."
        },
        {
          "id": "rolling-edit",
          "name": "Rolling Edit",
          "key": "N",
          "use": "Moves a cut by trimming the touching ends of two neighboring clips equally in opposite directions.",
          "prompt": "Hold the first camera angle three frames longer and take those three frames from the start of the next angle.",
          "svg": "<path d=\"M10.3 2.7v18.6m3.4-18.6v18.6M2.5 5h5.3m8.4 0h5.3M2.5 19h5.3m8.4 0h5.3\" stroke-width=\"1.45\"/><path d=\"m1 12 5.5-3.7v2.5h3v2.4h-3v2.5zm22 0-5.5-3.7v2.5h-3v2.4h3v2.5z\" fill=\"currentColor\" stroke=\"none\"/>"
        },
        {
          "id": "rate-stretch",
          "name": "Rate Stretch",
          "key": "R",
          "use": "Changes playback speed as you drag a clip edge to fit a new duration.",
          "prompt": "A two-second action shot must fill a three-second gap using the same source frames. Stretch it to slow its playback.",
          "svg": "<path d=\"M4 3.7v10M8.2 5v8.7m4.2-7.4v7.4m4.2-6.3v6.3m4.1-5.1v5.1\" stroke-width=\"1.9\"/><path d=\"M3 18h18m-14.8-2.7L3 18l3.2 2.7m11.6-5.4L21 18l-3.2 2.7\" stroke-width=\"1.55\"/>"
        },
        {
          "id": "remix",
          "name": "Remix",
          "key": "",
          "use": "Rearranges musical sections to fit a target duration while preserving the beat.",
          "prompt": "Fit a long music bed to a 30-second promo by letting Premiere find musical cut points and keep the tempo.",
          "svg": "<path d=\"M9 14.8V5.3l10-2v8.3\" stroke-width=\"1.8\"/><path d=\"m9.2 5.3 9.7-2v3l-9.7 2z\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"6.3\" cy=\"15.6\" rx=\"2.9\" ry=\"2\" transform=\"rotate(-18 6.3 15.6)\" fill=\"currentColor\" stroke=\"none\"/><ellipse cx=\"16.4\" cy=\"12.6\" rx=\"2.9\" ry=\"2\" transform=\"rotate(-18 16.4 12.6)\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M3 20h18m-15.2-2.2L3 20l2.8 2.1m12.4-4.3L21 20l-2.8 2.1\" stroke-width=\"1.4\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/get-started/tour-the-workspace/tools-panel-and-options-panel.html",
        "https://helpx.adobe.com/premiere/desktop/add-audio-effects/apply-audio-effects/remix-audio-in-premiere.html",
        "https://helpx.adobe.com/premiere/desktop/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "slip",
      "children": [
        {
          "id": "slip",
          "name": "Slip",
          "key": "Y",
          "use": "Changes which source frames appear inside a clip while its timeline boundaries stay fixed.",
          "prompt": "A five-second clip starts too early in the source. Reveal a later five-second section between the same two cuts."
        },
        {
          "id": "slide",
          "name": "Slide",
          "key": "U",
          "use": "Moves a clip along the timeline while trimming its neighbors to make room.",
          "prompt": "Move a cutaway later in the sequence, keeping its own frames intact while the shots on either side change length.",
          "svg": "<path d=\"M6 5h12v14H6z\" stroke-width=\"1.6\"/><path d=\"M2 12h20\" stroke-width=\"1.9\"/><path d=\"m1 12 4.7-3.6v7.2zm22 0-4.7-3.6v7.2z\" fill=\"currentColor\" stroke=\"none\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-slip-edits.html",
        "https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-slide-edits.html",
        "https://helpx.adobe.com/premiere/desktop/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "rectangle",
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "",
          "use": "Draws a four-sided shape layer in the Program Monitor.",
          "prompt": "Draw a solid rectangular backing plate for a lower-third graphic."
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "",
          "use": "Draws a round or oval shape layer in the Program Monitor.",
          "prompt": "Add a circular graphic behind the jersey number on a player introduction.",
          "svg": "<ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"6.8\" stroke-width=\"1.8\"/>"
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "",
          "use": "Draws a straight-sided polygon as a graphic shape layer.",
          "prompt": "Create a six-sided graphic badge for an on-screen science segment.",
          "svg": "<path d=\"M7 4.4h10l4.8 7.6-4.8 7.6H7L2.2 12z\" stroke-width=\"1.8\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/add-text-images/draw-objects/create-a-shape.html",
        "https://helpx.adobe.com/premiere/desktop/get-started/tour-the-workspace/tools-panel-and-options-panel.html"
      ]
    },
    {
      "parent": "hand",
      "children": [
        {
          "id": "hand",
          "name": "Hand",
          "key": "H",
          "use": "Pans the visible timeline without moving clips.",
          "prompt": "Drag the timeline view sideways to inspect an earlier part of the edit at the current zoom level."
        },
        {
          "id": "zoom",
          "name": "Zoom",
          "key": "Z",
          "use": "Magnifies or reduces the timeline view.",
          "prompt": "Enlarge the time scale until you can see individual frames around a cut.",
          "svg": "<circle cx=\"9.8\" cy=\"9.8\" r=\"6.4\" stroke-width=\"1.9\"/><path d=\"m14.5 14.5 6.2 6.2\" stroke-width=\"3\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/get-started/tour-the-workspace/tools-panel-and-options-panel.html",
        "https://helpx.adobe.com/premiere/desktop/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html"
      ]
    },
    {
      "parent": "type",
      "children": [
        {
          "id": "type",
          "name": "Type",
          "key": "T",
          "use": "Creates editable horizontal text in the Program Monitor.",
          "prompt": "Click in the Program Monitor and type a horizontal title across the opening shot."
        },
        {
          "id": "vertical-type",
          "name": "Vertical Type",
          "key": "",
          "use": "Creates editable text that runs from top to bottom.",
          "prompt": "Enter the festival title as a column of upright letters down the side of the video.",
          "svg": "<path d=\"M2.8 4h13.5v3.4h-1.2l-.7-1.8h-3.7v12.5l2.5.4v1.4H5.9v-1.4l2.4-.4V5.6H4.7L4 7.4H2.8z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M19 4.7v13.8m-2.2-3 2.2 3.4 2.2-3.4\" stroke-width=\"1.45\"/>"
        }
      ],
      "source": [
        "https://helpx.adobe.com/premiere/desktop/get-started/tour-the-workspace/tools-panel-and-options-panel.html",
        "https://helpx.adobe.com/premiere-pro/how-to/add-image-text-adjust-size.html"
      ]
    }
  ]
};
const RELAY_STOP_PHOTO = 'data:image/webp;base64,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';
