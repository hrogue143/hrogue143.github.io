'use strict';
registerToolbar("photoshop", {
  "name": "Photoshop",
  "badge": "Ps",
  "cols": 1,
  "version": "Photoshop 2025 (26.x)",
  "preset": "Essentials · Photoshop 2025 (26.11)",
  "note": "The single-column Essentials toolbar represents Photoshop 26.11. Selection Brush and the three lasso tools share one slot. Choosing another flyout member changes the tool shown in that slot. Star joined the shape tools in 26.10. Frame shapes are choices in the Options bar. Content-Aware Tracing is an optional Technology Preview.",
  "sources": [
    {
      "title": "Photoshop desktop selection tools",
      "url": "https://helpx.adobe.com/photoshop/desktop/make-selections/get-started-selections/selection-tools-overview.html"
    },
    {
      "title": "Photoshop desktop drawing tools",
      "url": "https://helpx.adobe.com/photoshop/desktop/draw-shapes-paths/create-shapes/drawing-tools-overview.html"
    },
    {
      "title": "Photoshop desktop retouching tools",
      "url": "https://helpx.adobe.com/photoshop/desktop/repair-retouch/remove-objects-fill-space/retouch-tools-overview.html"
    },
    {
      "title": "Photoshop desktop painting tools",
      "url": "https://helpx.adobe.com/photoshop/desktop/apply-painting-techniques/fill-objects-selections-layers/painting-tools-overview.html"
    },
    {
      "title": "Photoshop desktop navigation and measuring tools",
      "url": "https://helpx.adobe.com/photoshop/desktop/use-grids-measurement-guides/alignment-grids-guides/navigation-and-measuring-tools-overview.html"
    },
    {
      "title": "Adobe Photoshop default keyboard shortcuts",
      "url": "https://helpx.adobe.com/photoshop/using/default-keyboard-shortcuts.html"
    },
    {
      "title": "Star tool in Photoshop 26.10",
      "url": "https://community.adobe.com/questions-712/photoshop-v26-10-create-the-perfect-star-shape-for-your-designs-and-multiple-enhancements-1181840"
    },
    {
      "title": "Content-Aware Tracing and Technology Previews",
      "url": "https://helpx.adobe.com/si/photoshop/desktop/whats-new/list-of-technology-preview-features.html"
    },
    {
      "title": "Native Content-Aware Tracing flyout",
      "url": "https://glensmith.co.uk/photoshop/content-aware-tracing-tool"
    },
    {
      "title": "Adobe Photoshop tool artwork",
      "url": "https://helpx.adobe.com/etc/clientlibs/helpx-icons/icons/css/icons.css"
    }
  ],
  "groups": [
    {
      "parent": "move",
      "slot": 0,
      "children": [
        {
          "id": "move",
          "name": "Move",
          "key": "V",
          "use": "Repositions layers, selections, and guides.",
          "description": "Four arrows pointing away from a center cross",
          "prompt": "Shift a logo layer to the left without changing its shape.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-move.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAuNjksMy44NmgyLjM4Yy4zOCwwLC40OS0uMjQuMjUtLjUzTDEwLjQ1LjIyYy0uMTgtLjI0LS41My0uMjktLjc3LS4xMS0uMDQuMDMtMi45NywzLjIyLTIuOTcsMy4yMi0uMjQuMjktLjE0LjUzLjI1LjUzaDIuMzd2NS40OUgzLjgxdi0yLjM5YzAtLjM4LS4yNC0uNDktLjUzLS4yNUwuMjQsOS41OGMtLjI0LjE4LS4yOS41My0uMTEuNzcuMDMuMDQsMy4xNSwyLjk1LDMuMTUsMi45NS4yOS4yNC41My4xNC41My0uMjV2LTIuMzNoNS41MXY1LjQ5aC0yLjM2Yy0uMzgsMC0uNTEuMjUtLjI3LjU1bDIuODcsMi45OWMuMTYuMjUuNS4zMi43NC4xNi4wNS0uMDMsMi44My0zLjE5LDIuODMtMy4xOS4yNi0uMjguMTYtLjUxLS4yMy0uNTFoLTIuMjF2LTUuNDloNS40OXYyLjMzYzAsLjM4LjI0LjQ5LjUzLjI1bDMuMDQtMi43NGMuMjQtLjE4LjI5LS41My4xMS0uNzctLjAzLS4wNC0zLjE1LTMuMDktMy4xNS0zLjA5LS4yOS0uMjQtLjUzLS4xNC0uNTMuMjV2Mi40aC01LjQ5VjMuODZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "artboard",
          "name": "Artboard",
          "key": "V",
          "use": "Creates, selects, and resizes artboards within a document.",
          "description": "A page with a plus sign at the upper left",
          "prompt": "Add a second artboard for a mobile version of the same layout.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-artboard.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTkuNDEsMTkuNDFINS4yOWMtLjMyLDAtLjU5LS4yNi0uNTktLjU5VjUuODhjMC0uMzIuMjYtLjU5LjU5LS41OWgxMS4xOGwzLjUzLDMuNTN2MTBjMCwuMzItLjI2LjU5LS41OS41OVpNNS44OCw2LjQ3djExLjc2aDEyLjk0di04LjI0aC0yLjY0Yy0uNjcsMC0uODktLjIxLS44OS0uODV2LTIuNjhINS44OFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0wLDUuMjloMy41M3YxLjE4SDB2LTEuMThaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNNC43MS41OWgxLjE4djMuNTNoLTEuMThWLjU5WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "rectangular-marquee",
      "slot": 1,
      "children": [
        {
          "id": "rectangular-marquee",
          "name": "Rectangular Marquee",
          "key": "M",
          "use": "Creates a rectangular or square pixel selection.",
          "description": "Dashed rectangle",
          "prompt": "Select a rectangular window pane to adjust its tint.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_rectangle-marquee.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMCwxMS4xOGgxLjc2djMuNTNIMHYtMy41M1pNMCw1LjI5aDEuNzZ2My41M0gwdi0zLjUzWk0xLjc2LDE4LjI0di0xLjE4SDB2Mi4zNUMwLDE5Ljc0LjI2LDIwLC41OSwyMGgyLjM1di0xLjc2aC0xLjE4Wk01LjI5LDE4LjI0aDMuNTN2MS43NmgtMy41M3YtMS43NlpNMTEuMTgsMTguMjRoMy41M3YxLjc2aC0zLjUzdi0xLjc2Wk0xOC4yNCw1LjI5aDEuNzZ2My41M2gtMS43NnYtMy41M1pNMTguMjQsMTEuMThoMS43NnYzLjUzaC0xLjc2di0zLjUzWk0xOC4yNCwxNy4wNnYxLjE4aC0xLjE4djEuNzZoMi4zNWMuMzIsMCwuNTktLjI2LjU5LS41OXYtMi4zNWgtMS43NlpNMTkuNDEsMGgtMi4zNXYxLjc2aDEuMTh2MS4xOGgxLjc2Vi41OUMyMCwuMjYsMTkuNzQsMCwxOS40MSwwWk0xMS4xOCwwaDMuNTN2MS43NmgtMy41M1YwWk01LjI5LDBoMy41M3YxLjc2aC0zLjUzVjBaTTIuOTQsMEguNTlDLjI2LDAsMCwuMjYsMCwuNTl2Mi4zNWgxLjc2di0xLjE4aDEuMThWMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIwcHgiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "elliptical-marquee",
          "name": "Elliptical Marquee",
          "key": "M",
          "use": "Creates an elliptical or circular pixel selection.",
          "description": "Dashed oval",
          "prompt": "Isolate a perfectly round button for a color change.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-ellipse-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAsMTguNzVjLS43NywwLTEuNTQtLjA3LTIuMjktLjI0LS4xMS0uMDItLjExLS4zOC0uMDgtLjcxLjAzLS4yNy4wOC0uNDcuMTMtLjQ3Ljc0LjE2LDEuNDkuMjUsMi4yNS4yNS43NiwwLDEuNTEtLjA4LDIuMjUtLjI1LjA2LDAsLjE2LjM4LjIuNzEuMDMuMjksMCwuNDYtLjA4LjQ4LS43OC4xNi0xLjU4LjI0LTIuMzcuMjRaTTUuNTQsMTcuODdjLTEuNzQtLjY4LTMuMjEtMS45LTQuMTktMy40OHYtLjAzYy4yMS0uMjUuNDctLjQ2Ljc1LS42Mi43NCwxLjYsMi4xNSwyLjc5LDMuODQsMy4yNmwtLjQxLjg3aDBaTTE0LjQ1LDE3Ljg1bC0uNC0uODNjMS42My0uNDEsMi45OS0xLjU0LDMuNy0zLjA3bC4xMi0uMnMuMDItLjAxLjAzLS4wMWMuMy4xMy41Ny4zMy43OC41NywwLC4wMSwwLC4wMiwwLC4wMi0uOTUsMS42NC0yLjQ1LDIuODgtNC4yMywzLjUyaDBaTS41NCwxMi41NWMtLjA4LDAtLjEzLS4wMi0uMTQtLjA1Qy4xMywxMS42OSwwLDEwLjg1LDAsMTBjLjAyLS44Ni4xOS0xLjcxLjUyLTIuNSwwLDAsLjAyLS4wMS4wNS0uMDEuMzQuMDMuNjcuMTMuOTcuMjgsMCwwLDAsLjAxLDAsLjAyLS41LDEuNDItLjUxLDIuOTcsMCw0LjM5LDAsLjAyLDAsLjAzLDAsLjA0LS4yOS4yLS42My4zMS0uOTguMzNaTTE5LjU0LDEyLjQ5Yy0uMzctLjA2LS43Mi0uMTktMS4wNC0uMzksMCwwLDAtLjAyLDAtLjAyLjQ3LTEuNDEuNDUtMi45NC0uMDYtNC4zM2wxLjA4LS4yNWMuMzEuOC40OCwxLjY0LjQ4LDIuNSwwLC44NC0uMTQsMS42OC0uNDEsMi40NywwLC4wMS0uMDIuMDItLjA1LjAyaDBaTTIuMjQsNi4yNmMtLjMyLS4xNy0uNjEtLjQtLjg2LS42NywwLS4wMSwwLS4wMiwwLS4wMi45Ni0xLjYyLDIuNDgtMi44Myw0LjI3LTMuNDFsLjMyLjkzYy0xLjYzLjUtMi45NywxLjY1LTMuNzIsMy4xOCwwLDAsMCwwLS4wMiwwWk0xNy43MSw2LjI1aC0uMDFjLS42OS0xLjU1LTItMi43Mi0zLjYxLTMuMjRsLjQtLjg5YzEuNzkuNTksMy4yOCwxLjg0LDQuMTcsMy40OXYuMDJjLS4yNy4yNi0uNTkuNDctLjk0LjYyWk03Ljg0LDIuNjVjLS4wNywwLS4xNS0uMzItLjE4LS42Mi0uMDMtLjIzLS4wMy0uNTEuMDYtLjUyLjc1LS4xNywxLjUyLS4yNiwyLjI5LS4yNS42OS4wMSwxLjM4LjExLDIuMDUuMjhsLjIuMDVjLjA3LjAxLjA5LjE2LjA3LjQtLjAzLjMtLjE0LjY1LS4yMy42NWgwYy0xLjQtLjI4LTIuODUtLjI3LTQuMjUuMDJoMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "single-row-marquee",
          "name": "Single Row Marquee",
          "key": "",
          "use": "Selects one horizontal row of pixels across the document.",
          "description": "One horizontal dashed selection",
          "prompt": "Sample a stripe exactly one pixel high across the full image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-row-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTkuMzgsMTEuODhoLTMuNzVjLS4zNSwwLS42Mi0uMjgtLjYyLS42MnMuMjgtLjYyLjYyLS42MmgzLjEydi0xLjI1aC0xLjg4Yy0uMzUsMC0uNjItLjI4LS42Mi0uNjJzLjI4LS42Mi42Mi0uNjJoMi41Yy4zNSwwLC42Mi4yOC42Mi42MnYyLjVjMCwuMzUtLjI4LjYyLS42Mi42MlpNMTEuODgsMTEuODhoLTVjLS4zNSwwLS42Mi0uMjgtLjYyLS42MnMuMjgtLjYyLjYyLS42Mmg1Yy4zNSwwLC42Mi4yOC42Mi42MnMtLjI4LjYyLS42Mi42MlpNMy4xMiwxMS44OEguNjJjLS4zNSwwLS42Mi0uMjgtLjYyLS42MnYtMi41YzAtLjM1LjI4LS42Mi42Mi0uNjJoMy43NWMuMzUsMCwuNjIuMjguNjIuNjJzLS4yOC42Mi0uNjIuNjJIMS4yNXYxLjI1aDEuODhjLjM1LDAsLjYyLjI4LjYyLjYycy0uMjguNjItLjYyLjYyWk0xMy4xMiw5LjM4aC01Yy0uMzUsMC0uNjItLjI4LS42Mi0uNjJzLjI4LS42Mi42Mi0uNjJoNWMuMzUsMCwuNjIuMjguNjIuNjJzLS4yOC42Mi0uNjIuNjJaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "single-column-marquee",
          "name": "Single Column Marquee",
          "key": "",
          "use": "Selects one vertical column of pixels from top to bottom.",
          "description": "One vertical dashed selection",
          "prompt": "Mark a stripe exactly one pixel wide through the height of the image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-column-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTEuMzMsMjBoLTIuNjdjLS4zNywwLS42Ny0uMy0uNjctLjY3di00YzAtLjM3LjMtLjY3LjY3LS42N3MuNjcuMy42Ny42N3YzLjMzaDEuMzN2LTJjMC0uMzcuMy0uNjcuNjctLjY3cy42Ny4zLjY3LjY3djIuNjdjMCwuMzctLjMuNjctLjY3LjY3Wk0xMS4zMywxMy4zM2MtLjM3LDAtLjY3LS4zLS42Ny0uNjd2LTRjMC0uMzcuMy0uNjcuNjctLjY3cy42Ny4zLjY3LjY3djRjMCwuMzctLjMuNjctLjY3LjY3Wk04LjY3LDEyYy0uMzcsMC0uNjctLjMtLjY3LS42N3YtNGMwLS4zNy4zLS42Ny42Ny0uNjdzLjY3LjMuNjcuNjd2NGMwLC4zNy0uMy42Ny0uNjcuNjdaTTExLjMzLDUuMzNjLS4zNywwLS42Ny0uMy0uNjctLjY3VjEuMzNoLTEuMzN2MmMwLC4zNy0uMy42Ny0uNjcuNjdzLS42Ny0uMy0uNjctLjY3Vi42N2MwLS4zNy4zLS42Ny42Ny0uNjdoMi42N2MuMzcsMCwuNjcuMy42Ny42N3Y0YzAsLjM3LS4zLjY3LS42Ny42N1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "selection-brush",
      "slot": 2,
      "children": [
        {
          "id": "selection-brush",
          "name": "Selection Brush",
          "key": "L",
          "use": "Adds or subtracts selection areas with a brush or lasso gesture and a colored overlay.",
          "description": "Brush crossing a broken selection outline",
          "prompt": "Brush a selection over a scarf while checking the colored overlay.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-selection-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj4KICA8cGF0aCBkPSJNMy45MywxMy44MmMuMDgtLjc1LjE5LTEuODksMS4yMy0zLjQ4LjgyLTEuMjgsMi4xNy0yLjExLDMuNTctMi4yMS4wNC0uMjksMS41LTIuMzMsMi41NS0zLjY2QzkuMTgsMS40Niw2Ljk0LDEuMTEsNS40OCwxLjY3LjExLDMuNzIuMjQsMTAuMTQsMy41NCwxNC43MWMuMzItLjI0LjM0LS40LjM4LS44OGgwWiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIgb3BhY2l0eT0iIC4yNSIvPgogIDxwYXRoIGQ9Ik0xNi4wMiw4LjM4Yy0uODcsMS4xOC0xLjY2LDIuMTgtMi4xMiwyLjc3LS4yMy4zMS0uNTYuNTItLjkyLjYxLjAzLjgyLS4yMSwxLjgtLjk0LDIuOTUtMS4wMSwxLjU3LTMsMi42LTUuNDUsMi44OS44MS41MSwxLjY5LjkzLDIuNjUsMS4yLDEuMTYuMzMsMi4yMi40NywzLjE5LjQ3LDYuMjksMCw4LjUxLTYuNDksMy42LTEwLjg5WiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIgb3BhY2l0eT0iIC4yNSIvPgogIDxwYXRoIGQ9Ik0xNi45NywxNi42NGwxLjEuOTdjLjUzLS42LjkyLTEuMjgsMS4xNy0yLjAxbC0xLjM5LS40NmMtLjE4LjU1LS40OCwxLjA1LS44OCwxLjUxWiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIvPgogIDxwYXRoIGQ9Ik0xOS40OCwxMy4yNWMtLjA5LS43Ny0uMzUtMS41Mi0uNzYtMi4yMmwtMS4yNi43NGMuMzEuNTMuNSwxLjA5LjU3LDEuNjVsMS40NS0uMTdaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTkuNzYsMTkuNjhjLjc5LjE4LDEuNTcuMywyLjE4LjMybC4wNi0xLjQ2Yy0uNTItLjAyLTEuMi0uMTItMS45LS4yOWwtLjMzLDEuNDNaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTUuNDIsMTcuNjNjLjQyLjQyLDEuMzYsMS4wNiwyLjI4LDEuNDJsLjU0LTEuMzZjLS4yMS0uMDgtLjQ0LS4xNi0uNi0uMjYtMS4yMS4yMS0yLjIyLjIxLTIuMjIuMjFaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTEzLjg1LDE4LjM5bC4zLDEuNDNjLjc2LS4xNiwxLjQ3LS40MiwyLjEyLS43OGwtLjcxLTEuMjhjLS41Mi4yOS0xLjEuNS0xLjcxLjYzWiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIvPgogIDxwYXRoIGQ9Ik0xNi4yOSw3Ljk2bC0uODQsMS4xNWMuMzYuMy42Ny42Ny45OS45NmwxLjExLS45OWMtLjM4LS4zNC0uNzktLjgzLTEuMjYtMS4xMloiIGZpbGwtcnVsZT0iIGV2ZW5vZGQiLz4KICA8cGF0aCBkPSJNMi4wMiw5bC0xLjQ1LjE5Yy4wOS43MS4yNiwxLjQzLjQ5LDIuMTRsMS4zOS0uNDVjLS4yLS42My0uMzUtMS4yNi0uNDMtMS44OGgwWiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIvPgogIDxwYXRoIGQ9Ik0yLjM4LDUuMzFsLTEuMzctLjUyYy0uMjYuNjgtLjQyLDEuNDEtLjQ5LDIuMTlsMS40Ni4xM2MuMDYtLjY0LjE5LTEuMjUuNC0xLjhaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTEuODksMTMuMzNjLjMxLjYuNjcsMS4yLDEuMDYsMS43NiwwLDAsLjQyLS4xOC42Ny0uNDUuMjYtLjI5LjI2LS41LjI5LS43LS4yNy0uNDEtLjUtLjg2LS43MS0xLjI4bC0xLjMxLjY3aDBaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTExLjc0LDMuODZjLS4zMi0uMzgtLjc2LS45LTEuMjctMS4zOGwtMS4wMSwxLjA2Yy40NC40MiwxLjM1LDEuNDgsMS4zNSwxLjQ4LDAsMCwuOTMtMS4xNy45My0xLjE3WiIgZmlsbC1ydWxlPSIgZXZlbm9kZCIvPgogIDxwYXRoIGQ9Ik02LjI1LjdsLjA5LDEuNDZjLjA3LDAsLjE0LDAsLjIxLDAsLjUyLjAzLjk1LjExLDEuNDQuMzRsLjYzLTEuMzJjLS42Ny0uMzItMS4zNi0uNDgtMi4wNi0uNDgtLjEyLjAxLS4yLDAtLjMsMFoiIGZpbGwtcnVsZT0iIGV2ZW5vZGQiLz4KICA8cGF0aCBkPSJNMy4xNywxLjkyYy0uMzYuMjYtLjY4LjU2LS45OC44OWwxLjEuOTdjLjIyLS4yNS40Ny0uNDcuNzQtLjY3LjIzLS4xNy40Ni0uMzEuNjgtLjQzbC0uNy0xLjI5Yy0uMjcuMTUtLjU1LjMyLS44My41M1oiIGZpbGwtcnVsZT0iIGV2ZW5vZGQiLz4KICA8cGF0aCBkPSJNMTguODkuMDdjLS4wNy0uMDUtLjE1LS4wNy0uMjUtLjA3LTEuNDUuMDItNi4wMSw1LjItOC4xOCw3LjkyLS4xNS4yLS4wOS4zNy4xMS40MS43OC4xNSwxLjc5LDEuMTEsMiwxLjYxLjA4LjIuMjYuMjMuNDEuMDNDMTUuMSw3LjMyLDE5LjAzLDEuOTMsMTkuMDMuNDJjMC0uMTYtLjA0LS4yOC0uMTQtLjM1aDBaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+CiAgPHBhdGggZD0iTTEwLjQ4LDEwLjE1Yy0xLjI5LS45OC0zLjA0LS4zOC0zLjkzLDEtMS43NiwyLjY4LS4wMiwzLjMzLTIuMzUsNC43MywzLjM3LjM1LDUuNjYtLjcxLDYuNTUtMi4xLjg5LTEuMzgsMS4wMi0yLjY1LS4yNy0zLjY0aDBaIiBmaWxsLXJ1bGU9IiBldmVub2RkIi8+Cjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "lasso",
          "name": "Lasso",
          "key": "L",
          "use": "Draws a freehand selection boundary as you drag.",
          "description": "Loop of rope with a short tail",
          "prompt": "Trace a cloud by dragging around its soft, irregular outline.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-region-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNS4zLDIwLjAzaC0xLjMxczEuNjMtMS43OSwxLjU1LTIuNzVjLS4wNS0uNjktMS4wMi0xLjM1LTEuNDMtMS42My0uMTUuMDEtLjI5LjAyLS40NS4wMkMxLjY4LDE1LjY3LjA2LDE0LjY2LjA2LDEzLjQyYy4wNC0uNjIuMzgtMS4xOS45Mi0xLjUxQy4zLDEwLjkyLS4wNiw5Ljc0LS4wMyw4LjUzYy4xMS0yLjMsMS4yOC00LjQyLDMuMTctNS43NEM1LjMyLDEuMTYsNy45Mi4xOSwxMC42NCwwYy4zNi0uMDMuNzEtLjA0LDEuMDQtLjA0LDUuMiwwLDguMzMsMy4xNiw4LjM2LDYuMjItLjE2LDIuMTYtMS4zMiw0LjEzLTMuMTMsNS4zMy0yLjE3LDEuNjItNC43NywyLjU2LTcuNDgsMi42OS0uNDcuMDItLjg4LjA0LTEuMjQuMDQtLjQ0LDAtLjgxLS4wMi0xLjE1LS4wNS0uMzkuNTctLjk3Ljk5LTEuNjMsMS4xOC41NC40Ny45NCwxLjA4LDEuMTcsMS43Ni0uMjMsMS4wNC0uNjcsMi4wMy0xLjI4LDIuOVpNMi4xNCwxMi42M2MtLjM2LjEzLS42LjQ2LS42My44NSwwLC43Mi42NywxLjA0LDIuMTksMS4wNGguMTljLS40NC0uNTYtLjkzLTEuMDktMS40NS0xLjU5aDBzLS4xLS4xMS0uMS0uMTFoMHMtLjE5LS4xOS0uMTktLjE5aDBaTTMuNjgsMTIuMzVjLS4xNCwwLS4yNiwwLS4zOC4wMS42NC42NywxLjQsMS41NCwxLjc4LDIuMDEuNDUtLjA2Ljc5LS40Ni43Ny0uOTIsMC0uNzQtLjcxLTEuMS0yLjE3LTEuMVpNMy42NywxMS4xN2MxLjQxLS4xNCwyLjc4LjU0LDMuNTEsMS43Ni40LjAzLjc5LjA1LDEuMjIuMDUuMywwLC42NCwwLDEuMDEtLjAyLDMuMDItLjEyLDUuODgtMS40MSw3Ljk1LTMuNjEuODYtLjg1LDEuMzUtMiwxLjM2LTMuMi0uMTQtMS4zMy0uODYtMi41My0xLjk4LTMuMjgtMS42LTEuMDQtMy40OS0xLjU1LTUuMzktMS40Ny0uMjgsMC0uNTcsMC0uODcuMDMtMy4xNy4xNi02LjExLDEuNjgtOC4wNyw0LjE3LS45MiwxLjEzLTEuMjcsMi42Mi0uOTUsNC4wNC4xNS42Ni40MywxLjI4Ljg0LDEuODMuMDktLjAzLjE4LS4wNS4yNy0uMDguMzUtLjEyLjcxLS4xOSwxLjA4LS4yWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "polygonal-lasso",
          "name": "Polygonal Lasso",
          "key": "L",
          "use": "Connects the points you click with straight selection edges.",
          "description": "An angular rope loop with a tail",
          "prompt": "Select the face of the stop sign by clicking each of its eight corners.",
          "scene": "stop-sign",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-polygon-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNi40NiwyMC4wOWMtLjE4LDAtLjM1LS4wOC0uNDgtLjIxLS4xLS4xMi0uMTYtLjI3LS4xNC0uNDMuMDItLjE2LjEtLjMxLjIyLS40MS4xMy0uMS4yOC0uMjEuNDMtLjMzbC4wMy0uMDJjLjk5LS42NiwxLjg1LTEuNSwyLjUzLTIuNDgtLjEzLDAtLjI0LjAxLS4zMy4wMS0uNTIuMDItMS4wMy0uMTMtMS40NS0uNDItLjQyLS4zLS43NC0uNzEtLjkyLTEuMTktMS4yNCwxLjE2LTIuNywyLjA1LTQuMywyLjYxLS4wOC4wMy0uMTYuMDUtLjI0LjA1LS4yNSwwLS40Ny0uMTQtLjU3LS4zNi0uMDYtLjE0LS4wNi0uMywwLS40NS4wNi0uMTUuMTgtLjI3LjM0LS4zMywxLjg2LS43OCwzLjUyLTEuOTcsNC44Ny0zLjQ3LjA0LS4wOC4wOC0uMTYuMTItLjI0TC41OSwzLjIyYy0uMTQtLjIyLS4xMi0uNTEuMDYtLjcuMTItLjEzLjI5LS4yMS40OC0uMjEuMDksMCwuMTcuMDIuMjUuMDVsMTAuNjUsMy45TDE4LjQ2LjA2Yy4xMi0uMS4yNy0uMTYuNDItLjE2LjA5LDAsLjE3LjAyLjI1LjA1LjIyLjA5LjM3LjMuMzcuNTV2MTAuODRjMCwuMjQtLjE1LjQ2LS4zOC41NWwtNy44MiwzLjY2Yy0uMjEuMS0uNDIuMi0uNjQuMjgtLjg4LDEuNTYtMi4xLDIuOS0zLjU2LDMuOTNsLS4wNi4wNS0uMTkuMTVjLS4xMS4wOS0uMjYuMTQtLjQuMTRaTTguNjMsMTIuMzhoLS4wMmMtLjA5LDAtLjE3LDAtLjI2LjAyLS41NS4xMi0uOTUuNTktLjk2LDEuMTYtLjA0LjUyLjIsMS4wMi42MiwxLjMxLjIuMTMuNDQuMTkuNjguMTguMzUtLjAxLjcxLS4wNywxLjA1LS4xNy4xNS0uMzUuMjMtLjczLjI1LTEuMTEuMDMtLjM4LS4xMi0uNzYtLjQxLTEuMDItLjI2LS4yNC0uNi0uMzctLjk2LS4zN1pNOC42OCwxMS4xNmMuNjUuMDIsMS4yNy4yNywxLjc1LjcxLjU1LjQ4Ljg1LDEuMTkuODEsMS45MiwwLC4xNy0uMDMuMzUtLjA2LjUybDcuMDctMy4zNlYxLjg2bC01LjY4LDUuNTRjLS4xMi4xLS4yNy4xNi0uNDIuMTYtLjA5LDAtLjE3LS4wMi0uMjUtLjA1TDIuNzMsNC4yNGw0LjcsNy4yOGMuMzctLjI0LjgxLS4zNiwxLjI1LS4zNmgwWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "magnetic-lasso",
          "name": "Magnetic Lasso",
          "key": "L",
          "use": "Snaps a selection boundary to contrasting edges as you trace.",
          "description": "Rope loop with a horseshoe magnet",
          "prompt": "Follow the edge of a dark leaf against a white background and let the boundary snap into place.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-magnetic-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNi42MywyMC4wMmMtLjMyLDAtLjU5LS4yNi0uNTktLjU5LDAtLjE3LjA4LS4zNC4yMS0uNDUuMTMtLjExLjI4LS4yMi40NC0uMzUuOTQtLjY2LDEuNzUtMS40OSwyLjM4LTIuNDUtLjEyLDAtLjIyLjAxLS4zMS4wMS0uNDkuMDItLjk4LS4xMy0xLjM4LS40Mi0uNC0uMy0uNy0uNy0uODctMS4xNy0xLjE2LDEuMTMtMi41NSwyLjAxLTQuMDcsMi41Ny0uMy4xMy0uNjQtLjAxLS43Ny0uMzFzLjAxLS42NC4zMS0uNzdjMS43Ny0uNzgsMy4zNS0xLjk1LDQuNjEtMy40My4wMy0uMDguMDgtLjE2LjEyLS4yM0wxLjA5LDMuMzVjLS4xNy0uMjctLjA5LS42NC4xOC0uODEuMDktLjA2LjItLjA5LjMxLS4wOS4wOCwwLC4xNi4wMi4yMy4wNWw2LjYyLDIuOTh2MS4zbC01LjMzLTIuNDIsNC40NCw3LjE5Yy4xNS0uMS4zMi0uMTguNDktLjI0LjIyLS4wOC40NS0uMTIuNjktLjEyLjYyLjAyLDEuMi4yNywxLjY0LjcuNTIuNDkuODEsMS4xOC43NywxLjksMCwuMTctLjAyLjM0LS4wNS41MWw2LjcxLTMuMjh2LS45M2MuNDQtLjIuODQtLjQ4LDEuMTctLjgydjIuMTRjMCwuMjQtLjE0LjQ1LS4zNi41NGwtNy40MiwzLjU4Yy0uMi4xLS40LjE5LS42LjI3LS44MiwxLjUzLTEuOTcsMi44Ni0zLjM3LDMuODlsLS4yMy4xOWMtLjEuMDktLjIzLjEzLS4zNy4xNFpNOC42OSwxMi4zOWMtLjA5LDAtLjE3LDAtLjI2LjAzLS41My4xMi0uOTEuNi0uOTEsMS4xNC0uMDQuNS4xOCwxLC41OSwxLjMuMTkuMTMuNDIuMTkuNjQuMTcuMzQtLjAxLjY3LS4wNy45OS0uMTcuMTQtLjM1LjIyLS43Mi4yMy0xLjA5LjAzLS4zOC0uMTEtLjc1LS4zOS0xLS4yNC0uMjQtLjU2LS4zNy0uOS0uMzdoMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNC41Miw5LjM3Yy0uMDgsMC0uMTYsMC0uMjMsMC0uNDEtLjAyLTQuNjUtLjg2LTQuNjktLjg3di0zLjAzbDQuNjkuOTljLjkyLS4xLDEuNjMtLjg2LDEuNjYtMS43OC0uMDMtLjkzLS43NC0xLjY5LTEuNjYtMS43OWwtNC42OS45OVYuOGwuMi0uMDRDMTMuMjcuMTMsMTQuMTYsMCwxNC4yOS0uMDJoLjE4YzEuMjIsMCwyLjQuNDQsMy4zLDEuMjYuODUuOTMsMS4yOSwyLjE3LDEuMjEsMy40My4xMiwxLjUxLS41MywyLjk4LTEuNzQsMy45LS44MS41Mi0xLjc2LjgtMi43Mi44Wk0xMC4zMiw2LjI5djEuNjNsMi40MS40di0xLjUxbC0yLjQxLS41MVpNMTIuNzMsMWwtMi40MS40Mi4wMiwxLjY1LDIuMzktLjU0di0xLjU0WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "object-selection",
      "slot": 3,
      "children": [
        {
          "id": "object-selection",
          "name": "Object Selection",
          "key": "W",
          "use": "Finds and selects an object under the pointer or inside a rough selection region.",
          "description": "A pointer beside a dashed rectangular target",
          "prompt": "Point at a bicycle in a photo and select the detected bicycle.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-object-selection-lasso.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAuNzMsNi43YzEuMS40MiwyLjEzLjk5LDMuMDgsMS42OFYzLjU5SDQuMjR2OS41OGg0Ljc5di00LjY4Yy0uMS0uODguNTMtMS42OCwxLjQxLTEuNzkuMS0uMDEuMTktLjAxLjI5LDBaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNkZWRlZGUiLz48cGF0aCBkPSJNMTEuOTMsOS41OGMtLjEyLS4xMi0uMzEtLjExLS40MiwwLS4wNi4wNi0uMDkuMTMtLjA4LjIxdjkuOTVjMCwuMTQuMTEuMjYuMjUuMjZoMGMuMDcsMCwuMTMtLjAzLjE4LS4wOGwzLjE1LTMuMjFoNC4xNWMuMjMsMCwuMjUtLjM4LjEyLS41MS0uMTEtLjExLTUuNjMtNC45MS03LjM1LTYuNjNaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNkZWRlZGUiLz48cGF0aCBkPSJNMS44NCwxNS41NnYtMS4ySC42NHYxLjg2YzAsLjI5LjI0LjUzLjUzLjUzaDMuMDZ2LTEuMkgxLjg0WiIgZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSIjZGVkZWRlIi8+PHBhdGggZD0iTTkuMDIsMTUuNTZoLTIuOTl2MS4yaDIuOTl2LTEuMloiIGZpbGw9IiNkZWRlZGUiLz48cGF0aCBkPSJNMTcuNCw0LjE5aC0xLjJ2Mi45OWgxLjJ2LTIuOTlaIiBmaWxsPSIjZGVkZWRlIi8+PHBhdGggZD0iTTE2LjIxLDguOTh2MS44bDEuMiwxLjJ2LTIuOTloLTEuMloiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI2RlZGVkZSIvPjxwYXRoIGQ9Ik0xLjg0LDQuMTlILjY0djIuOTloMS4ydi0yLjk5WiIgZmlsbD0iI2RlZGVkZSIvPjxwYXRoIGQ9Ik0xLjg0LDguOThILjY0djIuOTloMS4ydi0yLjk5WiIgZmlsbD0iI2RlZGVkZSIvPjxwYXRoIGQ9Ik0xNi44MSwwaC0yLjM5djEuMmgxLjh2MS4yaDEuMlYuNmMwLS4zMy0uMjctLjYtLjYtLjZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNkZWRlZGUiLz48cGF0aCBkPSJNMTIuNjIsMGgtMi45OXYxLjJoMi45OVYwWiIgZmlsbD0iI2RlZGVkZSIvPjxwYXRoIGQ9Ik03LjgzLDBoLTIuOTl2MS4yaDIuOTlWMFoiIGZpbGw9IiNkZWRlZGUiLz48cGF0aCBkPSJNMy4wNCwwaC0xLjhjLS4zMywwLS42LjI3LS42LjZ2MS44aDEuMnYtMS4yaDEuMlYwWiIgZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSIjZGVkZWRlIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "quick-selection",
          "name": "Quick Selection",
          "key": "W",
          "use": "Expands a selection as you brush across similar textures and colors.",
          "description": "Brush beside a dashed circular selection",
          "prompt": "Brush over a jacket so the selection grows to its edges.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-quick-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTUuMzQsMTQuMDhjMS4wMS0xLjUyLDEuMTYtMi45Mi0uMzEtNC4wMS0xLjM2LS45My0zLjIyLS41OC00LjE1Ljc4LS4wNi4wOS0uMTEuMTgtLjE3LjI3LTIsMi45Ni0uNjEsMy4zMi0zLjI1LDQuODYsNC4yNiwxLjE1LDYuODYtLjM4LDcuODctMS45MVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNC42Niw4LjE0Yy0uMTUuMjctLjA1LjMuMTIuNDMuOTQuMjMsMS43My44NSwyLjE4LDEuNzEuMDQuMTkuMjYuMjYuMzUuMTUuNjMtLjc2LDEuODYtMi4wNSwyLjY4LTMuMTNWMi40OGMtMS43OCwxLjc1LTQuMTEsNC4yLTUuMzMsNS42NloiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik02LjY3LDE3LjUyaC0xLjExdi0xLjExaDEuMTF2MS4xMVpNNC40NSwxNy41MmgtMS4xMXYtMS4xMWgxLjExdjEuMTFaTTIuMjMsMTYuNDFoLTEuMTF2LTEuMTFoMS4xMXYxLjExWk0xLjEyLDE0LjE5SDB2LTEuMTFoMS4xMXYxLjExWk0xLjEyLDExLjk3SDB2LTEuMTFoMS4xMXYxLjExWk0xLjEyLDkuNzVIMHYtMS4xMWgxLjExdjEuMTFaTTEwLDcuNTNoLTEuMTF2LTEuMTFoMS4xMXYxLjExWk0xLjEyLDcuNTNIMHYtMS4xMWgxLjExdjEuMTFaTTguODksNS4zMWgtMS4xMXYtMS4xMWgxLjExdjEuMTFaTTIuMjMsNS4zMWgtMS4xMXYtMS4xMWgxLjExdjEuMTFaTTYuNjcsNC4yaC0xLjExdi0xLjExaDEuMTF2MS4xMVpNNC40NSw0LjJoLTEuMTF2LTEuMTFoMS4xMXYxLjExWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "magic-wand",
          "name": "Magic Wand",
          "key": "W",
          "use": "Selects pixels within the color tolerance of a clicked pixel.",
          "description": "Wand with small sparks",
          "prompt": "Click one blue background pixel to select nearby pixels with a similar blue.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-magic-wand.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTYuNDUuMDdsLjkxLDEuODYsMi4yNy44Ny0yLjI3Ljg3LS44OCwyLjI0LS44OC0yLjI0LTIuMjctLjg3LDIuMjctLjg3Ljg2LTEuODZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNNy4zMS4wM2wuOCwxLjk4LDIuMDYuNzktMi4wNi43OS0uOCwyLjAzLS44LTIuMDMtMi4wNi0uNzksMi4wNi0uNzlMNy4zMS4wM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNy42Miw3LjMxbC42NCwxLjYzLDEuNjUuNjMtMS42NS42My0uNjQsMS42My0uNjQtMS42My0xLjY1LS42MywxLjY1LS42My42NC0xLjYzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE0LjM5LDUuODhjLS40NC0uNDMtMS4wMi0uNjUtMS42LS42NXMtMS4xNi4yMi0xLjYuNjVMLjc1LDE2LjE4Yy0uNDQuNDMtLjY2LDEtLjY2LDEuNTdzLjIyLDEuMTQuNjYsMS41N2MuNDQuNDMsMS4wMi42NSwxLjYuNjVzMS4xNi0uMjIsMS42LS42NWwxMC40NS0xMC4zYy44OC0uODcuODgtMi4yOCwwLTMuMTVaTTEzLjU4LDguMjNsLTIuNjIsMi41OS0xLjU3LTEuNTUsMi42Mi0yLjU5Yy4yMS0uMjEuNDktLjMyLjc5LS4zMnMuNTguMTEuNzkuMzJjLjIxLjIxLjMzLjQ4LjMzLjc3cy0uMTIuNTctLjMzLjc3WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "crop",
      "slot": 4,
      "children": [
        {
          "id": "crop",
          "name": "Crop",
          "key": "C",
          "use": "Trims or expands the canvas and can straighten the composition.",
          "description": "Two crossing right-angle crop marks",
          "prompt": "Trim excess space from the edges of a portrait.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-crop.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImNyb3AgcHMiPjxwYXRoIGRhdGEtbmFtZT0iY3JvcCBwcyIgZD0iTTEzLjc1LDEyLjVoMi41VjQuMzdhLjYzLjYzLDAsMCwwLS42My0uNjJINy41djIuNWg2LjI1Wm0tNy41LDEuMjVWLjYyQS42My42MywwLDAsMCw1LjYyLDBINC4zOGEuNjMuNjMsMCwwLDAtLjYzLjYyVjMuNzVILjYyQS42Mi42MiwwLDAsMCwwLDQuMzdWNS42MmEuNjMuNjMsMCwwLDAsLjYyLjYzSDMuNzV2OS4zN2EuNjMuNjMsMCwwLDAsLjYzLjYzaDkuMzd2My4xMmEuNjMuNjMsMCwwLDAsLjYzLjYzaDEuMjRhLjYzLjYzLDAsMCwwLC42My0uNjNWMTYuMjVoMy4xM2EuNjMuNjMsMCwwLDAsLjYyLS42M1YxNC4zN2EuNjIuNjIsMCwwLDAtLjYyLS42MloiIGZpbGw9IiNkZWRlZGUiLz48L2c+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "perspective-crop",
          "name": "Perspective Crop",
          "key": "C",
          "use": "Crops the image while correcting perspective from four placed corners.",
          "description": "A perspective grid beside a crop corner",
          "prompt": "Straighten a photographed poster taken at an angle while cropping to its four corners.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-dektop-perspective-crop.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNOS40MSwxNi4wOHYtNS40OWgyLjM1djQuOTVsMS4yLS4yNy0uMDMtNC42OGgyLjM1di0xLjE4aC0yLjM1di00LjY4bC0xLjE4LS4yOHY0Ljk1aC0yLjM1VjMuOTFsLTEuMTgtLjI4djUuNzhoLTMuNTN2MS4xOGgzLjUzdjUuNzZsMS4xOC0uMjdaIiBvcGFjaXR5PSIuNSIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE3LjA2LDUuODhjLjMyLDAsLjU5LS4yNi41OS0uNTl2LTIuMzVjMC0uMzItLjI2LS41OS0uNTktLjU5aC0yLjM1Yy0uMzIsMC0uNTkuMjYtLjU5LjU5djEuMTVMNS44OCwxLjk0Vi41OUM1Ljg4LjI2LDUuNjIsMCw1LjI5LDBoLTIuMzVjLS4zMiwwLS41OS4yNi0uNTkuNTl2Mi4zNWMwLC4zMi4yNi41OS41OS41OWguNTl2MTIuOTRoLS41OWMtLjMyLDAtLjU5LjI2LS41OS41OXYyLjM1YzAsLjMyLjI2LjU5LjU5LjU5aDIuMzVjLjMyLDAsLjU5LS4yNi41OS0uNTl2LTEuMzZsOC4yNC0yLjAzdjEuMDRjMCwuMzIuMjYuNTkuNTkuNTloMi4zNWMuMzIsMCwuNTktLjI2LjU5LS41OXYtMi4zNWMwLS4zMi0uMjYtLjU5LS41OS0uNTloLS41OVY1Ljg4aC41OVpNMTUuMjksMy41M2gxLjE4djEuMThoLTEuMTh2LTEuMThaTTMuNTMsMS4xOGgxLjE4djEuMThoLTEuMTh2LTEuMThaTTQuNzEsMTguODJoLTEuMTh2LTEuMThoMS4xOHYxLjE4Wk0xNi40NywxNi40N2gtMS4xOHYtMS4xOGgxLjE4djEuMThaTTE1LjI5LDE0LjEyaC0uNTljLS4zMiwwLS41OS4yNi0uNTkuNTl2LjI5bC04LjI3LDEuODljLS4wNy0uMjUtLjMtLjQyLS41NS0uNDJoLS41OVYzLjUzaC41OWMuMjcsMCwuNS0uMTkuNTYtLjQ1bDguMjYsMS45M3YuMjljMCwuMzIuMjYuNTkuNTkuNTloLjU5djguMjRaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "slice",
          "name": "Slice",
          "key": "C",
          "use": "Divides an image into exportable rectangular slices.",
          "description": "An angled slicing blade",
          "prompt": "Draw a slice around a banner to export it as a separate piece of a web layout.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-slice.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMCwxNy4wNWw3LjE4LTgsMi42Ny0xLjU4LDIuMzIsMi4zOC0uNTMsMi42MUwwLDE3LjA1WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE0LjMxLDkuNDVjLS4yMS4yMy0uNTYuMjQtLjc5LjAzLDAsMC0uMDItLjAyLS4wMy0uMDNsLTMuNzMtMy45NWMtLjIyLS4yNC0uMjItLjYyLDAtLjg2bC45Mi0xLjI2Yy4yNy0uMjYuNjEtLjQxLjk4LS40M2g4LjA0Yy4zMiwwLC40LjE5LjE3LjQybC01LjU2LDYuMDhaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "slice-select",
          "name": "Slice Select",
          "key": "C",
          "use": "Selects, moves, and resizes existing slices.",
          "description": "Slicing blade next to a pointer",
          "prompt": "Move an existing export slice without creating another one.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-slice-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNLjQsMi4zNmMtLjIyLS4yMi0uMzktLjE1LS4zOS4xN3Y3LjE1YzAsLjMxLjE5LjQxLjQzLjIxbDEuNi0xLjc0Yy4yNS0uMjIuNTYtLjM1Ljg5LS4zN2gyLjMyYy4zMSwwLC4zOC0uMTguMTYtLjRMLjQsMi4zNloiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xLjExLDE3Ljc3bDYuNzgtNy41NiwyLjUzLTEuNDksMi4xOSwyLjI1LS41LDIuNDZMMS4xMSwxNy43N1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNC42MiwxMC41OWMtLjIuMjEtLjUzLjIyLS43NS4wMiwwLDAtLjAyLS4wMi0uMDItLjAybC0zLjUyLTMuNzNjLS4yMS0uMjMtLjIxLS41OCwwLS44MWwuOTctMS4xOGMuMjUtLjI0LjU4LS4zOS45My0uNDFoNy40OWMuMywwLC4zNy4xOC4xNi40bC01LjI2LDUuNzNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "frame",
      "slot": 5,
      "children": [
        {
          "id": "frame",
          "name": "Frame",
          "key": "K",
          "use": "Creates a placeholder that masks an image to its frame.",
          "description": "Rectangle with a diagonal cross",
          "prompt": "Create a placeholder on a photo collage that will accept a dragged-in image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-frame.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTkuNDEsMTguMTZoLTEuMThjLS4zMS4wMi0uNTctLjIxLS41OS0uNTIsMC0uMDIsMC0uMDQsMC0uMDZ2LS41OEgyLjM1di41OGMuMDIuMy0uMjIuNTYtLjUyLjU4LS4wMiwwLS4wNCwwLS4wNywwSC41OWMtLjMxLjAyLS41Ny0uMjItLjU5LS41MiwwLS4wMiwwLS4wNCwwLS4wNnYtMS4xN2MtLjAyLS4zLjIyLS41Ny41My0uNTguMDIsMCwuMDQsMCwuMDYsMGguNTlWNC4xN2gtLjU5Qy4yOCw0LjE5LjAyLDMuOTYsMCwzLjY2YzAtLjAyLDAtLjA0LDAtLjA2di0xLjE3Yy0uMDItLjMuMjItLjU3LjUzLS41OC4wMiwwLC4wNCwwLC4wNiwwaDEuMThjLjMxLS4wMi41Ny4yMS41OS41MiwwLC4wMiwwLC4wNCwwLC4wNnYuNThoMTUuMjl2LS41OGMtLjAyLS4zLjIyLS41Ni41Mi0uNTguMDIsMCwuMDQsMCwuMDcsMGgxLjE4Yy4zMS0uMDIuNTcuMjIuNTkuNTIsMCwuMDIsMCwuMDQsMCwuMDZ2MS4xN2MuMDIuMy0uMjIuNTYtLjUyLjU4LS4wMiwwLS4wNCwwLS4wNywwaC0uNTl2MTEuNjVoLjU5Yy4zMS0uMDIuNTcuMjIuNTkuNTIsMCwuMDIsMCwuMDQsMCwuMDZ2MS4xN2MuMDIuMy0uMjIuNTctLjUzLjU4LS4wMiwwLS4wNCwwLS4wNiwwWk0xNy42NSw0LjE3bC02LjcxLDUuODMsNi43MSw1LjgzVjQuMTdaTTEwLDEwLjgybC01Ljc2LDUuMDFoMTEuNTNsLTUuNzYtNS4wMVpNMi4zNSw0LjE3djExLjY1bDYuNzEtNS44M0wyLjM1LDQuMTdaTTQuMjQsNC4xN2w1Ljc2LDUuMDEsNS43Ni01LjAxSDQuMjRaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "eyedropper",
      "slot": 6,
      "children": [
        {
          "id": "eyedropper",
          "name": "Eyedropper",
          "key": "I",
          "use": "Samples a color from an image for painting or editing.",
          "description": "An angled pipette",
          "prompt": "Set the foreground color from the teal jacket in a photo.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-psd-eyedropper-white.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTIuNTUsOS43OWwtOC4zNyw4LjM3Yy0uMzEuMzEtLjczLjQ5LTEuMTcuNDlzLS44Ni0uMTctMS4xNy0uNDljLS4zMS0uMzEtLjQ5LS43My0uNDktMS4xN3MuMTctLjg2LjQ5LTEuMTdMMTAuMiw3LjQ0bDIuMzUsMi4zNVpNMTcuMTksMEMxNi41NywwLDE1Ljk1LjI0LDE1LjQ4LjcxbC0yLjgsMi44LS45NS0uOTVjLS4xMy0uMTMtLjMtLjItLjQ3LS4ycy0uMzQuMDctLjQ3LjJsLTIuMjYsMi4yNmMtLjI2LjI2LS4yNi42OSwwLC45NWwuNzMuNzNMLjg4LDE0Ljg2Qy4yNiwxNS40OC0uMDMsMTYuMzEsMCwxNy4xMmMuMDMuNzIuMzIsMS40NC44OCwxLjk5LjU5LjU5LDEuMzUuODgsMi4xMi44OHMxLjU0LS4yOSwyLjEyLS44OGw4LjM3LTguMzcuNzMuNzNjLjEzLjEzLjMuMi40Ny4ycy4zNC0uMDcuNDctLjJsMi4yNi0yLjI2Yy4yNi0uMjYuMjYtLjY5LDAtLjk1bC0uOTUtLjk1LDIuOC0yLjhjLjQ3LS40Ny43MS0xLjA5LjcxLTEuNzFzLS4yNC0xLjI0LS43MS0xLjcxbC0uMzgtLjM4QzE4LjQzLjI0LDE3LjgxLDAsMTcuMTksMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik00LjgzLDEyLjgxbC0zLDNjLS4zMS4zMS0uNDkuNzMtLjQ5LDEuMTdzLjE3Ljg2LjQ5LDEuMTdjLjMxLjMxLjczLjQ5LDEuMTcuNDlzLjg2LS4xNywxLjE3LS40OWw1LjM1LTUuMzVoLTQuNjlaIiBmaWxsPSIjNDQ0ODRhIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "color-sampler",
          "name": "Color Sampler",
          "key": "I",
          "use": "Places persistent sample points so the Info panel can compare color values.",
          "description": "Pipette beside a target",
          "prompt": "Monitor the color readings at several skin tones while adjusting a portrait.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-color-sampler.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNC41NywxMC41MmMtLjI4LDAtLjUxLS4yMy0uNTEtLjUxdi0xLjU3Yy0xLS4yLTEuNzgtLjk4LTEuOTgtMS45OEguNTFDLjIzLDYuNDYsMCw2LjIzLDAsNS45NXMuMjMtLjUxLjUxLS41MWgxLjU3Yy4yLTEsLjk4LTEuNzgsMS45OC0xLjk4di0xLjU3YzAtLjI4LjIzLS41MS41MS0uNTFzLjUxLjIzLjUxLjUxdjEuNTdjMSwuMiwxLjc4Ljk4LDEuOTgsMS45OGgxLjU3Yy4yOCwwLC41MS4yMy41MS41MXMtLjIzLjUxLS41MS41MWgtMS41N2MtLjIsMS0uOTgsMS43OC0xLjk4LDEuOTh2MS41N2MwLC4yOC0uMjMuNTEtLjUxLjUxWk00LjU3LDQuMjhjLTEuMiwwLTEuNjcuNDctMS42NywxLjY3cy40NywxLjY1LDEuNjcsMS42NSwxLjY1LS40OCwxLjY1LTEuNjUtLjQ2LTEuNjctMS42NS0xLjY3Wk00LjU3LDYuNDZjLS4yOCwwLS41MS0uMjMtLjUxLS41MXMuMjMtLjUxLjUxLS41MS41MS4yMy41MS41MS0uMjMuNTEtLjUxLjUxWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTYuNTYsMTguNjJjLS42MiwwLTEuMjEtLjIzLTEuNjUtLjY3LS40My0uNDQtLjY3LTEuMDMtLjY2LTEuNjQsMC0uNjMuMjctMS4yNC43My0xLjY4bDYuNDUtNi41My0xLjE2LTEuMTYsMi41MS0yLjUyLDEuNTMsMS41MiwyLjU5LTIuNTJjLjY2LS43MSwxLjc3LS43NSwyLjQ4LS4wOS4wMi4wMi4wNC4wNC4wNi4wNS43MS43Mi43MywxLjg3LjA0LDIuNjFsLTIuNTksMi41MywxLjUsMS41LTIuNTEsMi41MS0xLjE1LTEuMTUtNi40Niw2LjUzYy0uNDYuNDQtMS4wNy42OC0xLjcxLjY5Wk0xMi4xNiw4LjgzbC02LjQ2LDYuNTNjLS4yNy4yNS0uNDIuNi0uNDMuOTYsMCwuMzQuMTIuNjcuMzYuOTEuMjUuMjQuNTkuMzYuOTMuMzYuMzcsMCwuNzMtLjEzLDEtLjM4bDYuNDUtNi41My0xLjg2LTEuODZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "ruler",
          "name": "Ruler",
          "key": "I",
          "use": "Measures the distance and angle between points in an image.",
          "description": "A ruler with tick marks",
          "prompt": "Measure the angle of a tilted roofline.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-measure.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNLjU5LDUuODhjLS4zMiwwLS41OS4yNi0uNTkuNTl2Ny4wNmMwLC4zMi4yNi41OS41OS41OWgxLjc2di0zLjUzaDEuMTh2My41M2gxLjE4di0xLjE4aDEuMTh2MS4xOGgyLjM1di0zLjUzaDEuMTh2My41M2gxLjE4di0xLjE4aDEuMTh2MS4xOGgyLjM1di0zLjUzaDEuMTh2My41M2gxLjE4di0xLjE4aDEuMTh2MS4xOGgxLjc2Yy4zMiwwLC41OS0uMjYuNTktLjU5di03LjA2YzAtLjMyLS4yNi0uNTktLjU5LS41OUguNTlaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "note",
          "name": "Note",
          "key": "I",
          "use": "Attaches a text annotation to a location in a document.",
          "description": "A folded note sheet",
          "prompt": "Leave a location-specific comment for the next retoucher.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-notes.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNSwxMy4xMmMwLS4zNS4yOC0uNjMuNjMtLjYzaDMuNzVjLjM1LDAsLjYzLjI4LjYzLjYzcy0uMjguNjMtLjYzLjYzaC0zLjc1Yy0uMzUsMC0uNjMtLjI4LS42My0uNjNaTTUsMTAuNjJjMC0uMzUuMjgtLjYzLjYzLS42M2g4Ljc2Yy4zNSwwLC42My4yOC42My42M3MtLjI4LjYzLS42My42M0g1LjYyYy0uMzUsMC0uNjMtLjI4LS42My0uNjNaTTUsOC4xMmMwLS4zNS4yOC0uNjMuNjMtLjYzaDguNzZjLjM1LDAsLjYzLjI4LjYzLjYzcy0uMjguNjMtLjYzLjYzSDUuNjJjLS4zNSwwLS42My0uMjgtLjYzLS42M1pNNSw1LjYxYzAtLjM1LjI4LS42My42My0uNjNoOC43NmMuMzUsMCwuNjMuMjguNjMuNjNzLS4yOC42My0uNjMuNjNINS42MmMtLjM1LDAtLjYzLS4yOC0uNjMtLjYzWk0xLjg5LDBjLS4zNiwwLS42NS4yOC0uNjUuNjN2MTguNzVjMCwuMzUuMjkuNjMuNjQuNjNoOS4zN3YtNy41MWg3LjUxVi42M2MuMDEtLjM1LS4yOC0uNjMtLjY0LS42M0gxLjg5Wk0xMi41LDIwbDYuMjUtNi4yNWgtNi4yNXY2LjI1WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "count",
          "name": "Count",
          "key": "I",
          "use": "Places numbered markers and records how many points you mark.",
          "description": "Numbered counting mark",
          "prompt": "Count the light fixtures in a project photograph by marking each one.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-counting.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTIuMSwxOC4wNWgtNi43OWMtLjA5LDAtLjEtLjA1LS4xLS4xMXYtLjY3YzAtLjA2LjAxLS4xMi4wNi0uMTYuNC0uMzYsMS44MS0xLjY0LDMuMzMtMy4yNS4yNC0uMjUuNDUtLjQ3LjY2LS42Ny43OS0uOCwxLjE1LTEuMTYsMS4xNS0yLjE2LjAzLTEuMTctLjg5LTIuMTQtMi4wNS0yLjE3LS4wOCwwLS4xNiwwLS4yNCwwLS45NC4wNC0xLjg1LjMzLTIuNjQuODQtLjAyLjAxLS4wNC4wMi0uMDYuMDItLjAyLDAtLjAzLDAtLjA0LS4wMi0uMDEtLjAyLS4wMi0uMDQtLjAyLS4wNnYtLjk3YzAtLjA2LjAyLS4xMS4wNy0uMTUuOS0uNTYsMS45My0uODUsMi45OS0uODUuOTQtLjA0LDEuODYuMywyLjUzLjk2LjU2LjYxLjg3LDEuNDIuODUsMi4yNSwwLDEuMjMtLjQ1LDEuNzItMS40MiwyLjc5bC0uMTUuMTYtLjA5LjFjLTEuMTMsMS4yNi0yLjA4LDIuMTgtMi43LDIuNzloMHMtLjA4LjA5LS4wOC4wOWwtLjE0LjEyYy45LS4wMywxLjkxLS4wMywyLjk4LS4wM2gyLjJjLjA1LDAsLjA4LDAsLjA5LjAyLjAxLjAyLjAxLjA1LDAsLjA3bC0uMjYuOTdjLS4wMS4wOS0uMDUuMS0uMTMuMVpNNC4yOCwxMi41OUguMDhzLS4wNiwwLS4wNy0uMDJjMC0uMDIsMC0uMDQsMC0uMDV2LS42OHMuMDQtLjA2LjExLS4wNmwxLjY0LS4xNy4wMi02LjI1Yy0uNDkuMTgtLjk4LjMzLTEuNDkuNDVoLS4wNHMtLjA0LDAtLjA2LS4wMmMtLjAxLS4wMi0uMDItLjA1LS4wMi0uMDdsLjMtLjk0YzAtLjA2LjAxLS4wOS4wOC0uMS41Ni0uMTMsMS4xMS0uMzEsMS42NC0uNTMuMDQtLjAxLjA4LS4wMi4xMi0uMDEuMSwwLC4yMy4wMS4zMy4wMi4wNiwwLC4xLDAsLjEyLDBoLjJzLjA4LjAzLjA4LjA3aDBzLS4wMyw3LjM4LS4wMyw3LjM4bDEuMjMuMTdjLjA3LDAsLjEuMDIuMTEuMDd2LjY2czAsLjA0LDAsLjA2YzAsLjAyLS4wMy4wMi0uMDguMDJoMFpNMTYuNTQsMTEuNjFjLS45LjAyLTEuNzktLjIxLTIuNTctLjY2LS4wNi0uMDMtLjA3LS4wNy0uMDctLjE0di0uOTZzLjAyLS4wOC4wNi0uMDhoMHMuMDMsMCwuMDQuMDFjLjc0LjQ4LDEuNi43NCwyLjQ5Ljc0LDEuMzgsMCwyLjE3LS43LDIuMTctMS45MiwwLTEuMTQtLjg0LTEuODUtMi4xOS0xLjg1aC0xLjAyYy0uMDYsMC0uMDgtLjAxLS4wOC0uMDl2LS44NGMwLS4wNywwLS4xMS4wNy0uMTFoMS4wMWMxLjE5LDAsMS44NS0uNDcsMS44NS0xLjMzLDAtLjY0LS41LTEuMzgtMS45LTEuMzgtLjguMDEtMS41Ny4yNS0yLjI0LjY4LS4wMiwwLS4wMy4wMS0uMDUuMDEtLjAyLDAtLjAzLDAtLjA1LS4wMi0uMDEtLjAxLS4wMi0uMDMtLjAyLS4wNXYtLjg2YzAtLjA1LjAyLS4xLjA3LS4xMy43Ni0uNDcsMS42My0uNzEsMi41My0uNzEsMS43MiwwLDIuOTMuOTIsMi45MywyLjIzLS4wMS44OS0uNjEsMS42Ny0xLjQ2LDEuOTJ2LjAzYzEuMTUuMjcsMS45NCwxLjMxLDEuOSwyLjQ5LjAzLjg2LS4zMywxLjY4LS45OSwyLjIzLS43MS41My0xLjU4LjgtMi40Ny43NmgwWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "spot-healing-brush",
      "slot": 7,
      "children": [
        {
          "id": "spot-healing-brush",
          "name": "Spot Healing Brush",
          "key": "J",
          "use": "Repairs small blemishes using pixels sampled automatically from the surroundings.",
          "description": "A bandage beside a dotted circle",
          "prompt": "Clear a small dust spot from a scan without choosing a source point.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-spot-heal-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTguOTQsMi43NmMtLjY4LS42OC0xLjYxLTEuMDYtMi41Ni0xLjA2cy0xLjg3LjM4LTIuNTYsMS4wNkwyLjc1LDEzLjgzYy0xLjQxLDEuNDEtMS40MSwzLjcsMCw1LjExLjY4LjY4LDEuNTksMS4wNiwyLjU2LDEuMDZzMS44Ny0uMzgsMi41Ni0xLjA2bDExLjA4LTExLjA4Yy42OC0uNjgsMS4wNi0xLjU5LDEuMDYtMi41NnMtLjM4LTEuODctMS4wNi0yLjU2Wk03LjgzLDEyLjY2Yy0uNjcsMC0xLjIxLS41NC0xLjIxLTEuMjFzLjU0LTEuMjEsMS4yMS0xLjIxLDEuMjEuNTQsMS4yMSwxLjIxLS41NCwxLjIxLTEuMjEsMS4yMVptMi40MSwyLjQxYy0uNjcsMC0xLjIxLS41NC0xLjIxLTEuMjFzLjU0LTEuMjEsMS4yMS0xLjIxLDEuMjEuNTQsMS4yMSwxLjIxLS41NCwxLjIxLTEuMjEsMS4yMVptMS4yMS02LjAzYy0uNjcsMC0xLjIxLS41NC0xLjIxLTEuMjFzLjU0LTEuMjEsMS4yMS0xLjIxLDEuMjEuNTQsMS4yMSwxLjIxLS41NCwxLjIxLTEuMjEsMS4yMVptMi40MSwyLjQxYy0uNjcsMC0xLjIxLS41NC0xLjIxLTEuMjFzLjU0LTEuMjEsMS4yMS0xLjIxLDEuMjEuNTQsMS4yMSwxLjIxLS41NCwxLjIxLTEuMjEsMS4yMVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Im0yLjI2LDMuN2wtLjk4LS43Yy0uNDIuNTktMS4wOSwxLjcyLTEuMjgsMy4zNGwxLjIuMTRjLjEyLTEsLjQ5LTEuOTYsMS4wNy0yLjc4aDAsMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Im02LjQ1LDEuMkw2LjMxLDBzMCwwLDAsMGMwLDAsMCwwLDAsMC0xLjg0LjE5LTMuMTgsMS4yLTMuMzMsMS4yOSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMGwuNy45OGMuODItLjU5LDEuNzgtLjk2LDIuNzgtMS4wOGgwWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0ibTIuNjQsMTEuMTRjLS42Ni0uNzYtMS4xMy0xLjY4LTEuMzQtMi42NmwtMS4xOC4yNmMuMTUuNy41NCwxLjk3LDEuNjEsMy4xOWwuOTEtLjc5czAsMCwwLDBaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJtMTEuOTEsMS43MWMtLjU0LS40Ny0xLjYxLTEuMjYtMy4yLTEuNmwtLjI1LDEuMThjLjk4LjIxLDEuOTEuNjcsMi42NywxLjMzbC43OS0uOTFoMFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "remove",
          "name": "Remove",
          "key": "J",
          "use": "Paints over unwanted elements and reconstructs the image behind them.",
          "description": "A brush passing over a dotted shape with sparkles",
          "prompt": "Brush over a stray cable and let Photoshop rebuild the background beneath it.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-remove-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTguOTYsMy41MmMtLjY1LS42NS0xLjU0LTEuMDEtMi40NS0xLjAxcy0xLjc5LjM2LTIuNDUsMS4wMUwzLjQ3LDE0LjEzYy0xLjM1LDEuMzUtMS4zNSwzLjU0LDAsNC44OS42NS42NSwxLjUyLDEuMDEsMi40NSwxLjAxczEuNzktLjM2LDIuNDUtMS4wMWwxMC42LTEwLjZjLjY1LS42NSwxLjAxLTEuNTIsMS4wMS0yLjQ1cy0uMzYtMS43OS0xLjAxLTIuNDVoMFptLTcuMTcsMy43MWMuNjQsMCwxLjE1LjUyLDEuMTUsMS4xNXMtLjUyLDEuMTUtMS4xNSwxLjE1LTEuMTUtLjUyLTEuMTUtMS4xNS41Mi0xLjE1LDEuMTUtMS4xNVptLTMuNDYsNS43N2MtLjY0LDAtMS4xNS0uNTItMS4xNS0xLjE1cy41Mi0xLjE1LDEuMTUtMS4xNSwxLjE1LjUyLDEuMTUsMS4xNS0uNTIsMS4xNS0xLjE1LDEuMTVabTIuMzEsMi4zMWMtLjY0LDAtMS4xNS0uNTItMS4xNS0xLjE1cy41Mi0xLjE1LDEuMTUtMS4xNSwxLjE1LjUyLDEuMTUsMS4xNS0uNTIsMS4xNS0xLjE1LDEuMTVabTMuNDYtMy40NmMtLjY0LDAtMS4xNS0uNTItMS4xNS0xLjE1cy41Mi0xLjE1LDEuMTUtMS4xNSwxLjE1LjUyLDEuMTUsMS4xNS0uNTIsMS4xNS0xLjE1LDEuMTVaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJtNC43Myw1Ljg3bC4wNiwxLjY0Yy4wMi40Ny4yOC44OS42OCwxLjEybDEuNDMuOC0xLjY0LjA2Yy0uNDcuMDItLjg5LjI4LTEuMTIuNjhsLS44LDEuNDMtLjA2LTEuNjRjLS4wMi0uNDctLjI4LS44OS0uNjgtMS4xMmwtMS40My0uOCwxLjY0LS4wNmMuNDctLjAyLjg5LS4yOCwxLjEyLS42OCwwLDAsLjgtMS40My44LTEuNDNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJtOC4yMi0uMDNsLjA4LDIuMTFjLjAyLjYuMzUsMS4xNS44OCwxLjQ0bDEuODQsMS4wMy0yLjExLjA4Yy0uNi4wMi0xLjE1LjM1LTEuNDQuODhsLTEuMDMsMS44NC0uMDgtMi4xMWMtLjAyLS42LS4zNS0xLjE1LS44OC0xLjQ0bC0xLjg0LTEuMDMsMi4xMS0uMDhjLjYtLjAyLDEuMTUtLjM1LDEuNDQtLjg4LDAsMCwxLjAzLTEuODQsMS4wMy0xLjg0WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "healing-brush",
          "name": "Healing Brush",
          "key": "J",
          "use": "Blends texture from a chosen sample with the tone and shading of the target.",
          "description": "A diagonal bandage",
          "prompt": "Sample clean fabric and blend that texture over a damaged part of the same sleeve.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-heal-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTguODQsMS4xNmMtLjc1LS43NS0xLjc2LTEuMTYtMi43OS0xLjE2cy0yLjA1LjQxLTIuNzksMS4xNkwxLjE2LDEzLjI2Yy0xLjU0LDEuNTQtMS41NCw0LjA1LDAsNS41OS43NS43NSwxLjc0LDEuMTYsMi43OSwxLjE2czIuMDUtLjQxLDIuNzktMS4xNmwxMi4xLTEyLjFjLjc1LS43NSwxLjE2LTEuNzQsMS4xNi0yLjc5cy0uNDEtMi4wNS0xLjE2LTIuNzloMFptLTguMTksNC4yNGMuNzMsMCwxLjMyLjU5LDEuMzIsMS4zMnMtLjU5LDEuMzItMS4zMiwxLjMyLTEuMzItLjU5LTEuMzItMS4zMi41OS0xLjMyLDEuMzItMS4zMlptLTMuOTUsNi41OGMtLjczLDAtMS4zMi0uNTktMS4zMi0xLjMycy41OS0xLjMyLDEuMzItMS4zMiwxLjMyLjU5LDEuMzIsMS4zMi0uNTksMS4zMi0xLjMyLDEuMzJabTIuNjMsMi42M2MtLjczLDAtMS4zMi0uNTktMS4zMi0xLjMycy41OS0xLjMyLDEuMzItMS4zMiwxLjMyLjU5LDEuMzIsMS4zMi0uNTksMS4zMi0xLjMyLDEuMzJabTMuOTUtMy45NWMtLjczLDAtMS4zMi0uNTktMS4zMi0xLjMycy41OS0xLjMyLDEuMzItMS4zMiwxLjMyLjU5LDEuMzIsMS4zMi0uNTksMS4zMi0xLjMyLDEuMzJaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "patch",
          "name": "Patch",
          "key": "J",
          "use": "Repairs a selected region by blending texture from another area.",
          "description": "A stitched patch",
          "prompt": "Select a torn corner in a scan and drag the selection to matching paper texture.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-patch-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTkuMzcsMTAuNjFjLjM1LDAsLjYzLS4yOC42My0uNjNzLS4yOC0uNjMtLjYzLS42M2gtMS44OHYtMi41MWgxLjg4Yy4zNSwwLC42My0uMjguNjMtLjYzcy0uMjgtLjYzLS42My0uNjNoLTEuODh2LTEuMjFjMC0uNjktLjU2LTEuMjktMS4yNS0xLjI5aC0yLjUxdi0xLjg0YzAtLjM1LS4yOC0uNjMtLjYzLS42M3MtLjYzLjI4LS42My42M3YxLjg0aC0yLjUxdi0xLjg0YzAtLjM1LS4yOC0uNjMtLjYzLS42M3MtLjYzLjI4LS42My42M3YxLjg0aC0yLjUxdi0xLjg0YzAtLjM1LS4yOC0uNjMtLjYzLS42M3MtLjYzLjI4LS42My42M3YxLjg0aC0xLjI1Yy0uNjksMC0xLjI1LjU2LTEuMjUsMS4yNXYxLjI1SC41N2MtLjM1LDAtLjYzLjI4LS42My42M3MuMjguNjMuNjMuNjNoMS44OHYyLjUxSC41N2MtLjM1LDAtLjYzLjI4LS42My42M3MuMjguNjMuNjMuNjNoMS44OHYyLjUxSC41N2MtLjM1LDAtLjYzLjI4LS42My42M3MuMjguNjMuNjMuNjNoMS44OHYxLjI1YzAsLjY5LjU2LDEuMjUsMS4yNSwxLjI1aDIuNTF2MS44OGMwLC4zNS4yOC42My42My42M3MuNjMtLjI4LjYzLS42M3YtMS44OGgyLjUxdjEuODhjMCwuMzUuMjguNjMuNjMuNjNzLjYzLS4yOC42My0uNjN2LTEuODhoMi41MXYxLjg4YzAsLjM1LjI4LjYzLjYzLjYzcy42My0uMjguNjMtLjYzdi0xLjg4aDEuMjVjLjY5LDAsMS4yNS0uNTYsMS4yNS0xLjI1di0xLjI1aDEuODhjLjM1LDAsLjYzLS4yOC42My0uNjNzLS4yOC0uNjMtLjYzLS42M2gtMS44OHYtMi41MWgxLjg4Wm0tMy4xMy01LjAxaC0uNjNjLS4zNCwwLS42My4yOC0uNjMuNjNzLjI4LjYzLjYzLjYzaC42M3YyLjUxaC0uNjNjLS4zNCwwLS42My4yOC0uNjMuNjNzLjI4LjYzLjYzLjYzaC42M3YyLjUxaC0uNjNjLS4zNCwwLS42My4yOC0uNjMuNjNzLjI4LjYzLjYzLjYzaC42M3YxLjI1aC0xLjI1di0uNjNjMC0uMzUtLjI4LS42My0uNjMtLjYzcy0uNjMuMjgtLjYzLjYzdi42M2gtMi41MXYtLjYzYzAtLjM1LS4yOC0uNjMtLjYzLS42M3MtLjYzLjI4LS42My42M3YuNjNoLTIuNTF2LS42M2MwLS4zNS0uMjgtLjYzLS42My0uNjNzLS42My4yOC0uNjMuNjN2LjYzaC0yLjUxdi0xLjI1aC42M2MuMzQsMCwuNjMtLjI4LjYzLS42M3MtLjI4LS42My0uNjMtLjYzaC0uNjN2LTIuNTFoLjYzYy4zNCwwLC42My0uMjguNjMtLjYzcy0uMjgtLjYzLS42My0uNjNoLS42M3YtMi41MWguNjNjLjM0LDAsLjYzLS4yOC42My0uNjNzLS4yOC0uNjMtLjYzLS42M2gtLjYzdi0xLjI1aDEuMjV2LjY3YzAsLjM1LjI4LjYzLjYzLjYzcy42My0uMjguNjMtLjYzdi0uNjdoMi41MXYuNjdjMCwuMzUuMjguNjMuNjMuNjNzLjYzLS4yOC42My0uNjN2LS42N2gyLjUxdi42N2MwLC4zNS4yOC42My42My42M3MuNjMtLjI4LjYzLS42M3YtLjY3aDIuNTF2MS4yNVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Im0xMy43Myw1LjAxYzAsLjM1LS4yOC42My0uNjMuNjNzLS42My0uMjgtLjYzLS42M3YtLjY3aC0yLjUxdi42N2MwLC4zNS0uMjguNjMtLjYzLjYzcy0uNjMtLjI4LS42My0uNjN2LS42N2gtMi41MXYuNjdjMCwuMzUtLjI4LjYzLS42My42M3MtLjYzLS4yOC0uNjMtLjYzdi0uNjdoLTEuMjV2MS4yNWguNjNjLjM0LDAsLjYzLjI4LjYzLjYzcy0uMjguNjMtLjYzLjYzaC0uNjN2Mi41MWguNjNjLjM0LDAsLjYzLjI4LjYzLjYzcy0uMjguNjMtLjYzLjYzaC0uNjN2Mi41MWguNjNjLjM0LDAsLjYzLjI4LjYzLjYzcy0uMjguNjMtLjYzLjYzaC0uNjN2MS4yNWgyLjUxdi0uNjNjMC0uMzUuMjgtLjYzLjYzLS42M3MuNjMuMjguNjMuNjN2LjYzaDIuNTF2LS42M2MwLS4zNS4yOC0uNjMuNjMtLjYzcy42My4yOC42My42M3YuNjNoMi41MXYtLjYzYzAtLjM1LjI4LS42My42My0uNjNzLjYzLjI4LjYzLjYzdi42M2gxLjI1di0xLjI1aC0uNjNjLS4zNCwwLS42My0uMjgtLjYzLS42M3MuMjgtLjYzLjYzLS42M2guNjN2LTIuNTFoLS42M2MtLjM0LDAtLjYzLS4yOC0uNjMtLjYzcy4yOC0uNjMuNjMtLjYzaC42M3YtMi41MWgtLjYzYy0uMzQsMC0uNjMtLjI4LS42My0uNjNzLjI4LS42My42My0uNjNoLjYzdi0xLjI1aC0yLjUxdi42N1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "content-aware-move",
          "name": "Content-Aware Move",
          "key": "J",
          "use": "Moves or extends selected content while blending the result with its surroundings.",
          "description": "Crossed directional arrows with a selection edge",
          "prompt": "Move a small tree across the lawn and fill the space it leaves behind.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-remix-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTUuMzcsMTIuMTljLTEuNy0uMTktMy42NC0yLjQ2LTQuODQtNC41NS0xLjczLTMuMDItMi45OS00Ljk5LTguMTUtNS4zM2gtLjcxYy0uMzQsMC0uNjEuMjctLjYxLjYxdjEuMjJjMCwuMzQuMjcuNjQuNjEuNjRsMS4wOC0uMDJjMi45NCwwLDQuMTQsMS4wOCw1Ljc4LDQuMTcuODQsMS4zMSwzLjA3LDQuODIsNi44NCw2LjIzdjIuMTljMCwuMzMuMjEuNDMuNDYuMjFsMy45OC0zLjQ1Yy4yNS0uMjIuMjUtLjU4LDAtLjhsLTMuOTgtMy40NWMtLjI1LS4yMi0uNDYtLjEzLS40Ni4yMXYyLjE1WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0ibTEwLjU3LDUuNTljMS43Ny0xLjgyLDMuNDgtMy4yNyw2Ljc1LTMuMjloMS4wMWMuMzQsMCwuNjEuMjcuNjEuNjF2MS4yMmMwLC4zNC0uMjcuNjEtLjYxLjYxaC0yLjA5Yy0xLjc1LDAtMy4wMSwxLjg3LTQuMDYsMi42NmwtMS42MS0xLjhaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJtNy42OSwxMC4wOGMtLjgyLDEuMzEtMS41MiwxLjk1LTMuMDYsMi40NSwwLC4wMiwwLTEuNTUsMC0yLjQ1LDAtLjM0LS4yMS0uNDMtLjQ2LS4yMUwuMTksMTMuMzJjLS4yNS4yMi0uMjUuNTgsMCwuOGwzLjk4LDMuNDVjLjI1LjIyLjQ2LjEzLjQ2LS4yMXYtMi4wN2MyLjYyLTEuMjEsMy42Ni0yLjEsNC41NC0zLjEzLS41Ny0uNzMtLjg3LTEuMDgtMS40OC0yLjA5WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "red-eye",
          "name": "Red Eye",
          "key": "J",
          "use": "Removes red flash reflections from eyes.",
          "description": "An eye with a cross",
          "prompt": "Click a pupil with a red flash reflection in a portrait.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-red-eye-remove-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJtMTUuMjUsNy44NGMtMS4wOS0uNTYtMi4yOS0uODYtMy41Mi0uODgtNC42MSwwLTguMzgsNC41OS04LjM4LDYuMDgsMCwxLjYsMy45Nyw1LjY5LDguMzUsNS42OXM4LjMtNC4xLDguMy01LjY5YzAtMS4yNi0yLjEzLTMuOTEtNC43NS01LjJoMFptLTMuNTIsOS45MmMtMi43MSwwLTQuOTEtMi4yLTQuOTEtNC45MXMyLjItNC45MSw0LjkxLTQuOTEsNC45MSwyLjIsNC45MSw0LjkxaDBjMCwyLjcxLTIuMiw0LjkxLTQuOTEsNC45MVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Im0xMy4xNSwxMi44OWMtLjc4LDAtMS40Mi0uNjQtMS40Mi0xLjQyLDAtLjUuMjgtLjk2LjcyLTEuMjEtLjIzLS4wNy0uNDctLjExLS43Mi0uMTEtMS40OSwwLTIuNjksMS4yMS0yLjY5LDIuNjlzMS4yMSwyLjY5LDIuNjksMi42OSwyLjY5LTEuMjEsMi42OS0yLjY5YzAtLjIyLS4wMy0uNDMtLjA5LS42NC0uMjUuNDItLjcuNjgtMS4xOC42OFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Im03LjY4LDMuMzVoLTMuMjFWLjE0YzAtLjA4LS4wNi0uMTQtLjE0LS4xNGgtLjg0Yy0uMDgsMC0uMTQuMDYtLjE0LjE0djMuMjFILjE0Yy0uMDgsMC0uMTQuMDYtLjE0LjE0di44NGMwLC4wOC4wNi4xNC4xNC4xNGgzLjIxdjMuMjFjMCwuMDguMDYuMTQuMTQuMTRoLjg0Yy4wOCwwLC4xNC0uMDYuMTQtLjE0di0zLjIxaDMuMjFjLjA4LDAsLjE0LS4wNi4xNC0uMTR2LS44NGMwLS4wOC0uMDYtLjE0LS4xNC0uMTRaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "brush",
      "slot": 8,
      "children": [
        {
          "id": "brush",
          "name": "Brush",
          "key": "B",
          "use": "Paints foreground color with a brush tip and configurable softness.",
          "description": "Slanted paintbrush",
          "prompt": "Paint a soft-edged highlight using the foreground color.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImJydXNoIHRvb2wgcHMiPjxnIGRhdGEtbmFtZT0iYnJ1c2ggdG9vbCBwcyI+PHBhdGggZD0iTTYuNTQsMTJBMy4wNiwzLjA2LDAsMCwwLDQsMTIuNzFhOCw4LDAsMCwwLTEuNjUsM0EzLjQ3LDMuNDcsMCwwLDEsLjIyLDE4LjYxYS4zNy4zNywwLDAsMC0uMjEuNDQuNTcuNTcsMCwwLDAsLjQuNDFjLjM2LjA5Ljc4LjE3LDEuMjIuMjQsMS42MS4yNiw0LjYyLjQ2LDYuNjctMUE0LjI2LDQuMjYsMCwwLDAsMTAsMTUuODgsNC4yMSw0LjIxLDAsMCwwLDYuNTQsMTJaIiBmaWxsPSIjZGVkZWRlIi8+PHBhdGggZD0iTTExLjExLDEzLjg3QzE1LjU3LDguNzksMjEuMjQsMS44MSwxOS43Ni4zMlMxMi4xMiw1Ljc3LDcuNywxMC42MUE2LjI2LDYuMjYsMCwwLDEsMTEuMTEsMTMuODdaIiBmaWxsPSIjZGVkZWRlIi8+PC9nPjwvZz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "pencil",
          "name": "Pencil",
          "key": "B",
          "use": "Paints hard-edged, non-antialiased strokes.",
          "description": "Slanted pencil",
          "prompt": "Draw a crisp single-pixel line in pixel art.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-3d-draw.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMy44NCwxMi45MUwxMy4zMSwzLjU0bDMuMTgsMy4xOS05LjQxLDkuNDItMy4yNC0zLjI1WiIgb3BhY2l0eT0iLjE4IiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTkuNDYsMy4wNGwtMi40Mi0yLjVjLS4zNi0uMzctLjgyLS41NS0xLjI3LS41NXMtLjkxLjE4LTEuMjcuNTVMMi4wNiwxMi44NS4wNywxOC42NmMtLjIyLjgyLjExLDEuMzQuNzksMS4zNC4xNCwwLC4zLS4wMi40Ny0uMDdsNS44LTIsMTIuMzItMTIuMzRjLjcyLS43My43Mi0xLjkxLDAtMi41NVpNMy44NCwxMi45MUwxMy4zMSwzLjU0bDMuMTgsMy4xOS05LjQxLDkuNDItMy4yNC0zLjI1Wk0zLjA1LDEzLjk2bDIuOTgsMi45OS00LjU1LDEuNTcsMS41Ni00LjU2WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "color-replacement",
          "name": "Color Replacement",
          "key": "B",
          "use": "Replaces sampled colors as you paint while retaining image detail.",
          "description": "Brush and circular color swatch",
          "prompt": "Brush a new foreground color over a shirt while preserving its texture.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-color-replace-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMCw2LjExdjUuNTZoNS41NnYtNS41NkgwWk00LjQ1LDEwLjU2SDEuMTF2LTMuMzNoMy4zM3YzLjMzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTQuNDUsNy4yMkgxLjExdjMuMzNoMy4zM3YtMy4zM1oiIG9wYWNpdHk9Ii41IiBmaWxsPSIjZGVkZWRlIi8+PHBhdGggZD0iTTEwLjU2LDYuMTFoLS41NnYtMS42N2MwLTEuNTMtMS4yNS0yLjc4LTIuNzgtMi43OGgtMS42N3YtLjU2YzAtLjMxLS4yNS0uNTYtLjU2LS41NnMtLjU2LjI1LS41Ni41NnYuNTZoLS41NmMtLjMxLDAtLjU2LjI1LS41Ni41NnMuMjUuNTYuNTYuNTZoLjU2di41NmMwLC4zMS4yNS41Ni41Ni41NnMuNTYtLjI1LjU2LS41NnYtLjU2aDEuNjdjLjkyLDAsMS42Ny43NSwxLjY3LDEuNjd2MS42N2gtLjU2Yy0uMzEsMC0uNTYuMjUtLjU2LjU2cy4yNS41Ni41Ni41NmguNTZ2LjU2YzAsLjMxLjI1LjU2LjU2LjU2cy41Ni0uMjUuNTYtLjU2di0uNTZoLjU2Yy4zMSwwLC41Ni0uMjUuNTYtLjU2cy0uMjUtLjU2LS41Ni0uNTZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTkuODUsMi44NWMtLjA3LS4wNS0uMTYtLjA3LS4yNi0uMDctMS41My4wMi02LjM0LDUuNDktOC42NCw4LjM1LS4xNi4yMS0uMS4zOS4xMS40My44Mi4xNiwxLjg5LDEuMTcsMi4xMSwxLjcuMDkuMjEuMjcuMjQuNDMuMDMsMi4yNC0yLjgsNi4zOS04LjQ4LDYuMzktMTAuMDgsMC0uMTctLjA0LS4zLS4xNS0uMzdaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTEuMzIsMTMuMDVjLTEuNDItMS4wOC0zLjM0LS40Mi00LjMyLDEuMTEtMS45NCwyLjk2LS4wMywzLjY3LTIuNTgsNS4yMSwzLjcuMzgsNi4yMS0uNzksNy4xOS0yLjMxLjk4LTEuNTIsMS4xMi0yLjkzLS4zLTQuMDFaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "mixer-brush",
          "name": "Mixer Brush",
          "key": "B",
          "use": "Mixes canvas colors with paint on the brush to simulate wet painting.",
          "description": "Paintbrush with a droplet",
          "prompt": "Blend adjacent bands of paint together as if the canvas were wet.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-wet-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTkuODUsMS4yNWMtLjA4LS4wNS0uMTctLjA4LS4yOC0uMDctMS42Mi4wMi02LjcxLDUuODEtOS4xNCw4Ljg0LS4xNy4yMy0uMTEuNDEuMTIuNDYuODcuMTYsMiwxLjI0LDIuMjMsMS44LjA5LjIyLjI5LjI2LjQ2LjA0LDIuMzctMi45Nyw2Ljc2LTguOTgsNi43Ni0xMC42NywwLS4xOC0uMDUtLjMxLS4xNS0uMzlaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTAuODEsMTIuMDZjLTEuNS0xLjE1LTMuNTMtLjQ0LTQuNTcsMS4xNy0yLjA1LDMuMTMtLjAzLDMuODktMi43Myw1LjUyLDMuOTIuNDEsNi41OC0uODMsNy42Mi0yLjQ1LDEuMDQtMS42MSwxLjE5LTMuMS0uMzItNC4yNVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0zLjE0LDUuNTJjMS4wNCwxLjE2LDEuOTMsMi4xNiwxLjk5LDMuMTQuMDMuNDYtLjE1LjkyLS40OSwxLjI3LS4zNi4zOC0uODUuNi0xLjMzLjZoLS4wNWMtMS4wMS0uMDYtMi4wOC0uNjctMi4wOC0xLjY5LDAtLjU3LjQ2LTEuMjYuOTUtMiwuMjktLjQ0LjYyLS45My44OC0xLjQ4LDAsMCwuMDkuMS4xNC4xNlpNMi4xLDIuMzZDMy4yLDQuODIsMCw2LjY1LDAsOC44NGMwLDEuNjksMS41NywyLjc4LDMuMTksMi44Ni4wNCwwLC4wOCwwLC4xMiwwLDEuNTcsMCwzLjA5LTEuMzYsMi45OS0zLjExLS4xMi0yLjE2LTIuNTYtMy43Ny00LjIxLTYuMjNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMy4xNCw1LjUyYy0uMDUtLjA1LS4wOS0uMS0uMTQtLjE2LS4yNi41NS0uNTksMS4wNC0uODgsMS40OC0uNDkuNzQtLjk1LDEuNDMtLjk1LDIsMCwxLjAyLDEuMDcsMS42MywyLjA4LDEuNjloLjA1Yy40OCwwLC45Ny0uMjIsMS4zMy0uNi4zNC0uMzYuNTEtLjgxLjQ4LTEuMjctLjA2LS45Ny0uOTUtMS45OC0xLjk5LTMuMTRaIiBvcGFjaXR5PSIuNSIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "adjustment-brush",
          "name": "Adjustment Brush",
          "key": "B",
          "use": "Paints localized, editable adjustment layers with masks.",
          "description": "Brush beside a half-filled adjustment circle",
          "prompt": "Brush a brightness adjustment onto a face and keep the adjustment editable.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_adjustment-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTYuMzQuNjZjLTEuMjEtLjgzLTYuODMsNS41My05LjQyLDguNzYtLjE3LjIzLS4xMS40MS4xMi40Ni44Ny4xNiwyLDEuMjQsMi4yMywxLjguMDkuMjIuMjkuMjYuNDYuMDQsMi42Mi0zLjI4LDcuNzMtMTAuMjgsNi42MS0xMS4wNlpNNy4zLDExLjQ3Yy0xLjUtMS4xNS0zLjUzLS40NC00LjU3LDEuMTdDLjY4LDE1Ljc3LDIuNywxNi41MiwwLDE4LjE2YzMuOTIuNDEsNi41OC0uODMsNy42MS0yLjQ1LDEuMDQtMS42MSwxLjE4LTMuMS0uMzItNC4yNGgwWk0xOC42MiwxMS4zOGMtMS44NC0xLjg0LTQuODItMS44NC02LjY2LDAtMS44NCwxLjg0LTEuODQsNC44MiwwLDYuNjZzNC44MiwxLjg0LDYuNjYsMGMxLjg0LTEuODQsMS44NC00LjgyLDAtNi42NlpNMTIuOCwxMi4yMWMxLjM4LTEuMzgsMy42MS0xLjM4LDQuOTksMCwuMDcuMDcuMTIuMTUuMTkuMjNsLTQuOTUsNC45NWMtLjA4LS4wNi0uMTYtLjEyLS4yMy0uMTktMS4zOC0xLjM4LTEuMzgtMy42MSwwLTQuOTlaIiBmaWxsPSIjZGVkZWRlIiBzdHJva2Utd2lkdGg9IjBweCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "clone-stamp",
      "slot": 9,
      "children": [
        {
          "id": "clone-stamp",
          "name": "Clone Stamp",
          "key": "S",
          "use": "Copies image pixels from a chosen source onto another area.",
          "description": "A rubber stamp",
          "prompt": "Duplicate a brick pattern by sampling it and painting the same pixels elsewhere.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-clone-stamp.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImNsb25lIHN0YW1wIHBzIj48cGF0aCBkYXRhLW5hbWU9ImNsb25lIHN0YW1wIHBzIiBkPSJNMTEuNjMsMTIuMzhhMTguMTksMTguMTksMCwwLDEtLjQ3LTMuMTksNi4yNyw2LjI3LDAsMCwxLC4zNy0xLjgyLDMuNTUsMy41NSwwLDAsMCwyLjI0LTMuNTRBMy43NywzLjc3LDAsMSwwLDYuMjQsMy43di4xM0EzLjUzLDMuNTMsMCwwLDAsOC40Nyw3LjM3YTYuNjMsNi42MywwLDAsMSwuMzgsMS44MiwxOS4yLDE5LjIsMCwwLDEtLjQ4LDMuMTlBNjQuNjgsNjQuNjgsMCwwLDAsLjY4LDEzLjgyYS43LjcsMCwwLDAtLjUzLjd2Mi4zYS43MS43MSwwLDAsMCwuNy43MmgxOC4zYS43MS43MSwwLDAsMCwuNy0uNzJ2LTIuM2EuNy43LDAsMCwwLS41My0uN0E2NC42OCw2NC42OCwwLDAsMCwxMS42MywxMi4zOFpNMS42OSwxOC43N0gxOC4zMWEuMzEuMzEsMCwwLDEsLjMxLjMxdi42MWEuMzEuMzEsMCwwLDEtLjMxLjMxSDEuNjlhLjMxLjMxLDAsMCwxLS4zMS0uMzF2LS42MUEuMzEuMzEsMCwwLDEsMS42OSwxOC43N1oiIGZpbGw9IiNkZWRlZGUiLz48L2c+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "pattern-stamp",
          "name": "Pattern Stamp",
          "key": "S",
          "use": "Paints with a selected repeating pattern.",
          "description": "Stamp above a patterned base",
          "prompt": "Paint a repeating herringbone pattern onto a blank layer.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-clone-pattern.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNi4xMSw4LjMzaC0xLjY3di0yLjIyaC0yLjIydi0yLjIySDB2LTEuNjdjMC0uMzEuMjUtLjU2LjU2LS41NmgxLjY3djIuMjJoMi4yMnYyLjIyaDIuMjJ2MS42N2MwLC4zMS0uMjUuNTYtLjU2LjU2Wk0yLjIyLDguMzNILjU2Yy0uMzEsMC0uNTYtLjI1LS41Ni0uNTZ2LTEuNjdoMi4yMnYyLjIyWk02LjY2LDMuODloLTIuMjJWMS42N2gxLjY3Yy4zMSwwLC41Ni4yNS41Ni41NnYxLjY3WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEyLjgsMS42N2MtMS45LS4wMy0zLjQ2LDEuNDktMy40OSwzLjM5aDBjLjAxLDEuNDYuOTQsMi43NSwyLjMyLDMuMjEtLjA1LDEuMy0uMTksMy40My0uNTQsMy40Ni0uNzgsMC01LjU1LjgzLTUuNTUsMS42MmwuMDIsMi4yYzAsLjMxLjI2LjU2LjU3LjU2aDEzLjMxYy4zMSwwLC41Ny0uMjQuNTctLjU2di0yLjIyYzAtLjc4LTQuNzEtMS42LTUuNDktMS42LS4zNS0uMDMtLjQ5LTIuMTYtLjU0LTMuNDYsMS4zOC0uNDYsMi4zMS0xLjc1LDIuMzItMy4yLS4wMi0xLjktMS41OC0zLjQyLTMuNDktMy40aDBaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTguODksMTcuNzdjMCwuMzEtLjI2LjU2LS41Ny41Nkg3LjIzYy0uMzEsMC0uNTctLjI0LS41Ny0uNTYsMC0uMzEuMjYtLjU2LjU3LS41NmgxMS4wOWMuMzEsMCwuNTYuMjUuNTcuNTZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "history-brush",
      "slot": 10,
      "children": [
        {
          "id": "history-brush",
          "name": "History Brush",
          "key": "Y",
          "use": "Paints selected areas back to pixels from a chosen history state or snapshot.",
          "description": "Paintbrush beside a curved history arrow",
          "prompt": "Restore the original colors on one flower from an earlier history state.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-history-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNC44NCw1LjQ4YzEuMjktMS4wNiwyLjg1LTEuNzYsNC41MS0yLjAxLDEuMTQuMDIsMi4yNy4yOCwzLjMxLjc3LjI3LjE3LS4wNS43Mi0uMy41OS0uOTgtLjM3LTIuMDItLjU4LTMuMDctLjYyLTEuNDguMjQtMi44Ny44OC00LjAzLDEuODRsMS4zNSwxLjc4Yy4yLjI2LjA5LjQ4LS4yNC40OEguMzRjLS4zMywwLS40NC0uMjEtLjI0LS40OGwyLjg5LTMuNzZjLjE0LS4yLjQxLS4yNS42MS0uMTIuMDUuMDMuMDkuMDcuMTIuMTJsMS4xMiwxLjQxWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE0Ljc4LDE2LjYyYy0uMzItLjA1LS41NS0uMzUtLjUtLjY3LjA1LS4zMi4zNS0uNTUuNjctLjUuMzIuMDUuNTUuMzUuNS42Ny0uMDQuMjYtLjI0LjQ3LS41LjUtLjA2LDAtLjExLDAtLjE3LDBaTTE3LjE5LDE0LjI3Yy0uMzMsMC0uNTktLjI3LS41OS0uNiwwLS4zMy4yNy0uNTkuNi0uNTkuMzMsMCwuNTkuMjcuNTkuNiwwLC4zMi0uMjcuNTktLjU5LjU5aDBaTTE4LjM5LDExLjkyYy0uMzMsMC0uNTktLjI3LS41OS0uNnMuMjctLjU5LjYtLjU5Yy4zMywwLC41OS4yNy41OS42LDAsLjMyLS4yNy41OS0uNTkuNTloMFpNMTguMzksOS41NmMtLjMzLDAtLjYtLjI2LS42LS41OWgwYy4wMS0uMzMuMy0uNTkuNjMtLjU4LjMxLjAxLjU2LjI2LjU4LjU4LDAsLjMzLS4yNy41OS0uNi41OWgwWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLjE2LDE2LjUxYzEuMDktMS42MywxLjI1LTMuMTMtLjMzLTQuMjktMS41OS0xLjAxLTMuNzEtLjU1LTQuNzIsMS4wNS0uMDMuMDUtLjA2LjA5LS4wOC4xNC0yLjE2LDMuMTYtLjAzLDMuOTItMi44Nyw1LjU3LDQuMTIuNDEsNi45Mi0uODQsOC4wMS0yLjQ3WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTkuOTMsOS44NmMtLjE2LjI5LS4wNi4zMi4xMy40NiwxLC4zMSwxLjgyLDEuMDQsMi4yNiwxLjk5LjA0LjIuMjguMjguMzguMTcsMi43Mi0zLjI3LDguMzQtMTAuNjgsNy4xNC0xMS40OC0xLjI3LS44NC03LjE4LDUuNTktOS45LDguODVaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "art-history-brush",
          "name": "Art History Brush",
          "key": "Y",
          "use": "Transforms pixels from a history state into stylized painted strokes.",
          "description": "Paintbrush with a curling flourish",
          "prompt": "Turn a saved history state into loose impressionistic strokes.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-history-art-brush.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTEuMDYsMTguMTRjNS45Ni0uOTEsOC4zNS02LjA1LDguMDktOC45NC0uMDUtLjU3LS4yNy0xLjc5LS4zOC0yLjI5LjI4LjA4LjUxLjI2LjY1LjUyLjM5Ljc3LjU4LDEuNjIuNTYsMi40OS0uMjgsNC42Mi0zLjg1LDguMzYtOC40Niw4Ljg0LS4wMywwLS43OC0uNTctLjQ3LS42MloiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMi42MiwyLjYzYy0uNDQtLjQtLjk1LS43Mi0xLjUtLjk0LTEuMTEtLjQxLTIuMjktLjYtMy40OC0uNTQtNS40Ny4wNi02LjYxLDMuMi02LjU2LDQuNDcuMTUsMS4zLDEuMTMsMi4zNSwyLjQyLDIuNTcsMS42Ny4wMywyLjMyLS41LDIuMzMtMS4yLDAtLjk2LS4wMy0xLjY1LS44Mi0xLjQ1LS43OS4yLS4yNSwxLjE3LS42MiwxLjMyLS4zOC4wOC0uNzYtLjE0LS44OC0uNTEtLjA3LS45LjYxLTEuNjgsMS41LTEuNzUuMDcsMCwuMTQsMCwuMjEsMCwxLjMsMCwxLjcsMS4zMywxLjczLDIuNDEsMCwxLjM3LTEuNywyLjI1LTMuMzYsMi4yNUMxLjcyLDkuMjEuMTksNy43Ny4wMiw1LjktLjA1LDMuNDYsMS42NywwLDcuNjEsMGMxLjk4LS4wMiwzLjg5Ljc1LDUuMzEsMi4xMi4xNC4xNC0uMzEuNTEtLjMxLjUxWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTguOTEsMTcuNDhjMS4wOC0xLjYxLDEuMjMtMy4wOS0uMzMtNC4yNC0xLjU4LTEtMy42Ny0uNTQtNC42NywxLjA0LS4wMy4wNS0uMDYuMDktLjA4LjE0LTIuMTMsMy4xMi0uMDMsMy44Ny0yLjg0LDUuNSw0LjA4LjQxLDYuODQtLjgzLDcuOTItMi40NFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik04LjY4LDEwLjkxYy0uMTYuMjgtLjA2LjMxLjEzLjQ2Ljk5LjMxLDEuOCwxLjAzLDIuMjMsMS45Ny4wNC4yLjI4LjI3LjM3LjE2LDIuNjktMy4yMyw4LjI1LTEwLjU2LDcuMDYtMTEuMzQtMS4yNS0uODMtNy4wOSw1LjUzLTkuNzksOC43NVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "eraser",
      "slot": 11,
      "children": [
        {
          "id": "eraser",
          "name": "Eraser",
          "key": "E",
          "use": "Removes pixels as you brush, exposing transparency or the background color.",
          "description": "Tilted block eraser",
          "prompt": "Erase part of an unlocked raster layer with a round brush.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-eraser.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImVyYXNlciBwcyI+PGcgZGF0YS1uYW1lPSJlcmFzZXIgcHMiPjxwYXRoIGQ9Ik0xMC42NCwxNi4zYS42LjYsMCwwLDAsLjg2LDBsOC4yNS04LjI1YS42LjYsMCwwLDAsMC0uODZoMEwxMi44Ny4zMWEuNi42LDAsMCwwLS44NiwwaDBMMy43Niw4LjU2YS42LjYsMCwwLDAsMCwuODZsLjQzLjQzTC4zNiwxMy42OGExLjIxLDEuMjEsMCwwLDAsMCwxLjcybDQsNGExLjcyLDEuNzIsMCwwLDAsMS4xNy41MUgxOS43YS4zMS4zMSwwLDAsMCwuMy0uMzFWMTlhLjMxLjMxLDAsMCwwLS4zLS4zMUg3LjQzbDIuNzgtMi43OFpNNiwxOC40MWEuNi42LDAsMCwxLS44NiwwTDEuMjIsMTQuNTRsMy44My0zLjgzTDkuMzUsMTVaIiBmaWxsPSIjZGVkZWRlIi8+PC9nPjwvZz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "background-eraser",
          "name": "Background Eraser",
          "key": "E",
          "use": "Samples color beneath its brush and erases matching pixels while protecting contrasting edges.",
          "description": "Eraser with scissors",
          "prompt": "Erase the backdrop around a subject by sampling background colors under the brush.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-erase-background.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNy42OCwxMC4xOWMtMS4wNy0uMDMtMS45MS0uOTEtMS44OS0xLjk4LDAtLjI1LjA1LS41LjE0LS43NC0uMzctLjI3LS43NS0uNTEtMS4xNS0uNzMtLjE0LS4xLS4zMS0uMTUtLjQ4LS4xNS0uMTYsMC0uMzIuMDUtLjQ1LjE0LS4yMS4xNS0uNDguMzYtLjc2LjU5bC0uMDkuMDdoLS4wMWMtLjY1LjUxLTEuMzgsMS4wOS0xLjk4LDEuNDdsLS4wNy4wNWMtLjE0LjExLS4zLjE4LS40Ny4yLS4xNy0uMDEtLjMxLS4xMS0uMzktLjI1LS4yMy0uNDQuMTEtLjY5LjM1LS44N2wuMDgtLjA2LDIuMzQtMS44OWMuMzYtLjI3LjU3LS40My41Ny0uNnMtLjE3LS4zLS41Ny0uNjFMLjUsMi44NHMtLjA2LS4wNS0uMS0uMDdoLS4wMWMtLjIzLS4xOC0uNTQtLjQtLjMxLS44MS4wOS0uMTUuMjQtLjI2LjQyLS4yNy4xNy4wMi4zNC4wOS40OC4ybC4wMy4wMmMuNjYuNDQsMS4yOS45MywxLjg5LDEuNDRoMGMuMzQuMjguNjkuNTYuOTQuNzUuMDkuMDYuMi4wOS4zMS4wOS4yMy0uMDEuNDQtLjA4LjY0LS4xOC4yMi0uMTIuNDEtLjIzLjYyLS4zNWguMDJzLjAyLS4wMi4wMi0uMDJjLjE1LS4wOS4zLS4xOC40Ni0uMjctLjA5LS4yMy0uMTQtLjQ4LS4xNC0uNzQtLjA1LTEuMDQuNzUtMS45MywxLjc5LTEuOTgsMS4wNC0uMDUsMS45My43NSwxLjk4LDEuNzksMCwuMDYsMCwuMTIsMCwuMTguMDIsMS4wNi0uODIsMS45NS0xLjg4LDEuOTgtLjM0LDAtLjY4LS4xLS45Ny0uMjgtLjE0LjA2LS4yNy4xMS0uMzguMTVsLS4wNC4wMmMtLjI3LjEtLjUzLjIxLS43OC4zNC0uMjguMDktLjQ3LjM0LS41LjYzLDAsLjIzLjE5LjQzLjUuNTRsLjA2LjAzYy4zNi4yMS43NC4zNywxLjE0LjQ4LjI5LS4xOC42Mi0uMjguOTctLjI4LDEuMDYuMDMsMS45MS45MSwxLjg4LDEuOTguMDIsMS4wNy0uODIsMS45NS0xLjg4LDEuOThaTTcuNjMsNy4xNWMtLjU2LjAyLS45OS40OC0uOTcsMS4wNGgwYy0uMDMuNTguNDEsMS4wNS45NywxLjA4LjU2LjAzLDEuMDQtLjQxLDEuMDctLjk3LDAtLjAzLDAtLjA3LDAtLjEtLjAxLS41OC0uNDgtMS4wNS0xLjA3LTEuMDVaTTcuNjgsMS41NGMtLjU4LjAyLTEuMDMuNDktMS4wMiwxLjA3LDAsLjU0LjQ1Ljk4Ljk5Ljk3LjAxLDAsLjAzLDAsLjA0LDAsLjUzLjAzLjk4LS4zOCwxLS45MSwwLS4wMiwwLS4wNCwwLS4wNy4wMS0uNTgtLjQ0LTEuMDYtMS4wMi0xLjA3WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLjQxLDE5LjM3aC0zLjU4bC0zLjA2LTMuMDhjLS4yMS0uMjMtLjIxLS41OSwwLS44Mmw0LjE5LTQuMzFjMS40NS0uMTMsMi41OS0xLjI5LDIuNjgtMi43NWwzLjk5LTQuMDljLjIxLS4yMi41Ny0uMjMuNzktLjAybC4wMi4wMiw0LjQyLDQuNTRjLjIxLjI0LjIxLjU5LDAsLjgzbC05LjQzLDkuNjhoMFpNOSwxMS43NGwtMy44OCw0LDIuNDEsMi40OGgyLjQxbDIuNjgtMi43Ni0zLjYxLTMuNzFaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "magic-eraser",
          "name": "Magic Eraser",
          "key": "E",
          "use": "Erases similarly colored pixels in a clicked region.",
          "description": "Eraser with sparkles",
          "prompt": "Make a flat-colored backdrop transparent with one click.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-similar-erase.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMi42MywxMGwuNzEsMS45MiwxLjkyLjcxLTEuOTIuNzEtLjcxLDEuOTItLjcxLTEuOTJMMCwxMi42M2wxLjkyLS43MS43MS0xLjkyWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTExLjM4LDE4LjQyaC0zLjIybC0yLjc1LTIuNzdjLS4xOS0uMjEtLjE5LS41MywwLS43NEwxNS4xNiw0Ljg5Yy4xOS0uMi41MS0uMjEuNzEtLjAxaC4wMXMzLjk4LDQuMSwzLjk4LDQuMWMuMTkuMjEuMTkuNTMsMCwuNzRsLTguNDgsOC43MWgwWk0xMC4xMSwxMS41N2wtMy40OSwzLjYsMi4xNywyLjIzaDIuMTdsMi40MS0yLjQ4LTMuMjUtMy4zNFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMS4wNSwxLjU4bC43MSwxLjkyLDEuOTIuNzEtMS45Mi43MS0uNzEsMS45Mi0uNzEtMS45Mi0xLjkyLS43MSwxLjkyLS43MS43MS0xLjkyWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTQuNzQsMy4yOGwuODIsMi4yMSwyLjIxLjgyLTIuMjEuODItLjgyLDIuMjEtLjgyLTIuMjEtMi4yMS0uODIsMi4yMS0uODIuODItMi4yMVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "gradient",
      "slot": 12,
      "children": [
        {
          "id": "gradient",
          "name": "Gradient",
          "key": "G",
          "use": "Creates a gradual transition between colors or levels of transparency.",
          "description": "Rectangle filled with a tonal ramp",
          "prompt": "Build a sky that changes smoothly from deep blue to pale blue.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-gradient.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBzMjVUb29sR3JhZGllbnQiIHgxPSIzMDYuODYiIHkxPSItMzk5IiB4Mj0iMjg2LjkiIHkyPSItMzk5IiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKC0yODcuNSAtMzg5KSBzY2FsZSgxIC0xKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZhZmFmYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI5MjkyOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik0xLjI3LDMuMTRoMTcuNDd2MTMuNzJIMS4yN1YzLjE0WiIgZmlsbD0idXJsKCNwczI1VG9vbEdyYWRpZW50KSIvPjxwYXRoIGQ9Ik0xOS4zNiwxOC4xMUguNjRjLS4zNCwwLS42Mi0uMjgtLjYyLS42MlYyLjUxYzAtLjM0LjI4LS42Mi42Mi0uNjJoMTguNzFjLjM0LDAsLjYyLjI4LjYyLjYydjE0Ljk3YzAsLjM0LS4yOC42Mi0uNjIuNjJaTTEuMjcsMy4xNHYxMy43MmgxNy40N1YzLjE0SDEuMjdaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "paint-bucket",
          "name": "Paint Bucket",
          "key": "G",
          "use": "Fills a region of similar color with the foreground color or pattern.",
          "description": "A tipped paint bucket and droplet",
          "prompt": "Fill a contiguous area of flat line art with the foreground color.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-paint-bucket.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNy41MywyMGMtLjMsMC0uNTktLjEzLS44LS4zNUwuMzMsMTIuOTNjLS40NC0uNDctLjQ0LTEuMjEsMC0xLjY4bDQuNjQtNC44OGMtLjY5LTEuNzEtMi4xMy01LjI3LS4xOC02LjIzQzQuOTcuMDUsNS4xNiwwLDUuMzYsMGMuMTksMCwuMzcuMDQuNTQuMTEuNDkuMiwxLjIuNzEsMi4zMiwyLjgzbC41LS41M2MuNDEtLjQ0LDEuMTEtLjQ3LDEuNTUtLjA1LjAyLjAyLjA0LjAzLjA1LjA1bDYuNCw2LjczYy40NC40Ny40NCwxLjIxLDAsMS42OGwtOC40LDguODNjLS4yMS4yMi0uNS4zNS0uOC4zNVpNNy43Nyw1LjFMMS4xMywxMi4wOGw2LjQsNi43Myw4LjQtOC44My02LjQtNi43My0uNzYuNzljLjQ1Ljk1LjkyLDIuMDYsMS40LDMuMy44Mi4wMywxLjQ2LjczLDEuNDIsMS41NS0uMDMuODItLjczLDEuNDYtMS41NSwxLjQyLS44LS4wMy0xLjQyLS42OS0xLjQyLTEuNDksMC0uMzQuMTEtLjY3LjMyLS45NC0uMzktMS4wMS0uNzktMS45NS0xLjE3LTIuNzlaTTUuMzYsMS4zOGMtLjI3LjEzLS41NS44Mi42MywzLjkxbDEuMjUtMS4zMWMtMS4yOS0yLjU3LTEuODUtMi42LTEuODgtMi42WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE3LjQyLDExLjgzYy0uNi44Mi0xLjE1LDEuNjctMS42NSwyLjU1LS40MywxLjE4LjE5LDIuNDksMS4zNywyLjkxLjE5LjA3LjQuMTEuNi4xMywxLjQtLjE0LDIuMjYtLjc2LDIuMjYtMi44NCwwLTEuNzktMS4zOS0zLjE5LTIuNDItNC41Ny4xNS42MS4wOSwxLjI1LS4xNiwxLjgzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "blur",
      "slot": 13,
      "children": [
        {
          "id": "blur",
          "name": "Blur",
          "key": "",
          "use": "Softens local detail as you brush.",
          "description": "A teardrop",
          "prompt": "Soften the sharp edge of a distant tree without blurring the whole image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-blur.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAuMDYsMTkuOTljLTEuODkuMTEtMy43My0uNjItNS4wMy0yLTEuMjQtMS4yNS0xLjg1LTMtMS42Ni00Ljc1LjM3LTIuMDcsMS4yNC00LjAxLDIuNTUtNS42Ni45Ny0xLjI5LDEuNy0yLjc0LDIuMTYtNC4yOS4yNy0uOTguNDQtMS45OS41MS0zLC4wNi0uMjguMzEtLjYzLjc2LjQyLjg0LDIuMDIsMi4wNiwzLjg3LDMuNTksNS40NCwxLjkyLDIuMjcsMy43Myw0LjQxLDMuNzMsNi45MSwwLDUuMDUtMy4zNCw2Ljg5LTYuNDcsNi45M2gtLjEzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "sharpen",
          "name": "Sharpen",
          "key": "",
          "use": "Increases contrast across local edges as you brush.",
          "description": "A pointed triangle",
          "prompt": "Strengthen fine edge contrast along a single leaf vein.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-sharpen.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAsMEwxLjMzLDIwaDE3LjMzTDEwLDBaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "smudge",
          "name": "Smudge",
          "key": "",
          "use": "Pushes and blends existing pixels in the direction of a stroke.",
          "description": "A dragging fingertip",
          "prompt": "Drag the wet-looking edge of a colored stroke into the area beside it.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-smudge.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTguNTYsNC4xMmMtLjI0LS44NS0uNTItMi4yNS0uNi0yLjQzLS4yNC0uNTQtLjQtMS4xMS0uNDgtMS42OWwtLjY1LjAyczAsLjAyLDAsLjAzTDcuMS4wMlMzLjEzLDIuOTEsMi45Miw0Ljc3Yy0uMzUuNDUsMCwuODgtLjIyLDEuODgtLjE0LjQ4LS4wOS45OS4xMywxLjQzLjI1LjMyLjU1LjU5Ljg5LjguMDEuMTMtLjAxLDEuMzUsMCwxLjQ3LjIyLDEuNzcsMCwxLjA5LjMsMS40Mi4xOC4xOS4yOC4zNy40Ny40NGwuMTItLjEyczMuMi01LjA3LDMuODEtNC44YzEuMDkuNDgtMi4wNSw0LjUxLTIuOSw1LjUzLDAsLjA1LS4zNy43Ni0uMzguOC0uMDMuMTgtLjA5LjM2LS4xOS41Mi0uMDEuMDMtLjAyLjI5LS4wMy4yOWgtLjAzYy0uMTEsMC0uMjUuMi0uNDMuNTMtMS4yMywyLjM3LTIuNjIsMS41Mi0yLjk5LDMuMTQtLjI1LDEuMDgtLjM5LDIuMDQsMi40NiwxLjg5LDEuODQtLjEyLDUtNC45Miw1LTQuOTIsMCwwLDMuOTctNS4wNSw0LjIyLTUuMDIuMTctLjA2LDEuODItMi40NCwxLjk0LTIuMDEtLjA2LjQzLS4xNy44NS0uMzIsMS4yNi0uMTksMS4zMywwLDEuODYtLjM2LDIuNTMtLjI5LjUyLS44Mi40NS0xLjM2LjgzLS43OS43Ny0xLjQ4LDEuNjQtMi4wNCwyLjU5LDEuMTcsMCwyLjMzLS4zMiwzLjMzLS45Mi4wOC0uMDUsMy45OS0yLjg0LDQuMTYtNS4wMi4yLTEuNzIuMjItMy40Ni4wNy01LjE4WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "dodge",
      "slot": 14,
      "children": [
        {
          "id": "dodge",
          "name": "Dodge",
          "key": "O",
          "use": "Lightens local tones where you brush.",
          "description": "A darkroom paddle on a thin handle",
          "prompt": "Lighten a small shadow under a subject's eye.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-dodge.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImRvZGdlIHBzIj48cGF0aCBkYXRhLW5hbWU9ImRvZGdlIHBzIiBkPSJNMTMuMDcsMTMuODZhNi43Nyw2Ljc3LDAsMCwxLTQtMS4zMkwxLjg3LDE5LjY4YTEuMDksMS4wOSwwLDAsMS0xLjU1LDBoMGExLjEsMS4xLDAsMCwxLDAtMS41Nkw3LjQ2LDExYTYuOCw2LjgsMCwwLDEtMS4zMi00LDYuOTMsNi45MywwLDEsMSw2LjkzLDYuOTNaIiBmaWxsPSIjZGVkZWRlIi8+PC9nPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "burn",
          "name": "Burn",
          "key": "O",
          "use": "Darkens local tones where you brush.",
          "description": "A cupped hand",
          "prompt": "Deepen the tone around a portrait's edges by brushing over them.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps_tool-burn.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48ZyBkYXRhLW5hbWU9ImJ1cm4gcHMiPjxwYXRoIGRhdGEtbmFtZT0iYnVybiBwcyIgZD0iTTExLjg5LDNjLTIuNDQtLjc0LTMuNzYtMS4wNi00Ljc3LS44UzIuNzMsMy4yNywyLjIsNC4xMmwtLjExLjUyQTksOSwwLDAsMSw1Ljc0LDMuNDlhOC4zLDguMywwLDAsMSwyLjQ4LjM0LjMzLjMzLDAsMCwxLC4yOC4zNy4zMy4zMywwLDAsMS0uMzYuMjhoMGE0LjkxLDQuOTEsMCwwLDAtMi40Mi0uNDJjLTEuMTIuMTItNC4yNiwxLTQuOTEsMi40OUExMC4yNCwxMC4yNCwwLDAsMCwwLDEwLjc1YTEuNDEsMS40MSwwLDAsMCwxLjY1LDEuMDhoLjA2YzEuNTMtLjI3LDEuNDUtMy4xMSwxLjgyLTMuMzhhNi40Nyw2LjQ3LDAsMCwxLDIuOTEtLjYzYy41OC4xNiwzLDIsMywyLjU4QTUuNDYsNS40NiwwLDAsMSw4LDEyLjY3YTMuODEsMy44MSwwLDAsMS0yLjQ0Ljg2Yy0uNDktLjEtMi4xOS0xLjY2LTMtMS44N0ExLjQ5LDEuNDksMCwwLDAsLjgyLDEyLjg3YTEuNDcsMS40NywwLDAsMCwuMDUuNzVjLjI4LDEsMywzLjI1LDMuODEsMy42OHMzLjc5LDAsNS4zMi0uMjQsNC4zNC0xLjQzLDUuMTktMS40M1MyMCwxNy45MSwyMCwxNy45MVY4LjE1UzE0LjMyLDMuNzIsMTEuODksM1oiIGZpbGw9IiNkZWRlZGUiLz48L2c+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "sponge",
          "name": "Sponge",
          "key": "O",
          "use": "Increases or decreases color saturation where you brush.",
          "description": "A porous sponge",
          "prompt": "Reduce the saturation of a bright scarf without changing the rest of the photo.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-saturation.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNy4zMSwxOC43NWMtLjU1LDAtMS4wOS0uMDQtMS42My0uMTQuMjQtLjEuNC0uMzQuNDEtLjYtLjAzLS40LS4zOC0uNzEtLjc4LS42OC0uMzYuMDMtLjY1LjMyLS42OC42OCwwLC4xNC4wNS4yOC4xMy4zOS0uNzUtLjIyLTEuNDUtLjU4LTIuMDgtMS4wNS4xNy0uMTIuMjctLjMxLjI3LS41MSwwLS4zNi0uMy0uNjUtLjY2LS42NC0uMjIsMC0uNDIuMS0uNTUuMjgtLjIxLS4yNC0uMzktLjQ4LS40Ny0uNTlsLS4wMi0uMDJoMHMtLjAyLS4wNC0uMDItLjA0aDBjLS4wNi0uMS0uMTMtLjE4LS4yLS4yNi0uNjEtMS41LS45NS0zLjEtMS4wMS00LjcxLjAxLjAyLjAzLjAyLjA1LjAzLjA1LDAsLjEtLjA2LjE2LS4xMS4wNi0uMDYuMTUtLjE0LjIzLS4xNC4zNy0uMDIuNjUtLjM0LjYzLS43MS0uMDItLjM0LS4yOS0uNjEtLjYzLS42My0uMTcsMC0uMzMuMDctLjQ0LjE5LjAyLS42Ny4xNC0xLjMyLjM2LTEuOTVDMS41Niw1LjIxLDMuNiwzLjQyLDYuMDUsMi41M2MuMDIsMCwuMDUtLjAxLjA3LS4wMS4xMSwwLC4yMS4xMy4yMS4zLDAsLjQuMzIuNzIuNzIuNzIuNCwwLC43Mi0uMzIuNzItLjcyLS4wNC0uMjMtLjE1LS40NC0uMzItLjYxaDBjLS4wNi0uMDgtLjEtLjEzLS4xLS4xNWgwYy40NC0uMTQuODgtLjI2LDEuMzMtLjM1LDEuMzUtLjI4LDIuNzItLjQzLDQuMS0uNDYsMy40NiwwLDUuODUsMS4yLDYuMzksMy4yMi4xLjM1LjIuNzUuMzIsMS4yNmgtLjAzYy0uMjguMDUtLjUzLjItLjY5LjQ0LS4wOS4yMy0uMDguNDkuMDQuNzIuMTQuMzUuNDguNTguODUuNTkuMDMsMCwuMDYsMCwuMDksMCwuMDQuMjQuMDkuNDguMTYuNzF2LjAyYy4wNy4yNS4xLjUyLjA3Ljc4di4wNmMuMDQuMjYuMDIuNTMtLjA2Ljc4LS4wNC4xMS0uMjEuMTktLjM4LjI3aC0uMDNjLS4yLjA5LS40LjE5LS40LjMyLDAsLjI0LjU2LjY3LjguNjctLjEsMS4xNi0uNTgsMi4yNS0xLjM2LDMuMTItLjA0LS4wNC0uMDctLjA4LS4xMi0uMTEuMTItLjIyLjE5LS40Ny4yLS43MiwwLS4zNS0uNzItLjgtMS4wNi0uOC0uMzUsMC0uNjMuMjktLjYzLjY0LjEyLjM5LjM3LjczLjcuOTYtLjIyLjI1LS4yLjY0LjA1Ljg3LjAxLDAsLjAyLjAyLjAzLjAzLTEuMjUsMS4wMS0yLjY2LDEuOC00LjE4LDIuMzMtLjQ2LjE4LS45OS4zNi0xLjYzLjU2LDAtLjAyLjAxLS4wNC4wMS0uMDYsMC0uMzMtLjkxLTEuNTMtMS4yNC0xLjUzLS40MS4xLS43My40My0uOC44NS4wNC40MS4xNS44MS4zNSwxLjE3LS45Ny4yMi0xLjk1LjM0LTIuOTQuMzZaTTcuMiwxNi40MWMtLjM2LDAtLjY1LjMtLjY1LjY2LDAsLjM2LjkzLjk2LDEuMjcuOTYuMzcsMCwuNTUtLjY1LjU1LTEuMDJzLS44My0uNTktMS4xOC0uNTloMFpNNC45LDE0LjM1Yy0uMjMsMC0uMzYuMjYtLjM3LjczLS4wMy4wNS0uMDguMTQtLjE2LjE0LS4zNiwwLS42Ni4zLS42Ni42NiwwLC4zNi4yOS42Ni42Ni42Ni4yNSwwLC40Ny0uMDIuNTgtLjIyLjA5LS4wMy4xOC0uMDUuMjgtLjA0LjMzLDAsLjQ4LS4xOS40OC0uNjEsMC0uMzYtLjQ1LTEuMzMtLjgxLTEuMzNaTTExLjAzLDE0LjczYy0uMywwLS40NC4wNy0uNDQuMjIuMDMuNDIuMzQuNzYuNzUuODNoLjE5Yy4wMi4zNi4zMy42NS42OS42NC40LDAsMS4yNS0uMzIsMS4yNS0uNjhzLS44OC0uNjYtMS4yNC0uNjdjLS4wNC0uMTctLjItLjI5LS4zOC0uMjktLjExLDAtLjIyLS4wMS0uMzQtLjAzaC0uMDZjLS4xNC0uMDItLjI4LS4wMy0uNDItLjAzaDBaTTkuMTUsMTQuNzRjLS4zNCwwLS4zOC41Mi0uMzguOTcsMCwuMzYuMzIuNDEuNjYuNDEuMzYsMCwuNjUtLjI5LjY1LS42NCwwLDAsMCwwLDAtLjAxLDAtLjM5LS41Ny0uNzMtLjkyLS43M2gwWk0xNC4yOSwxMy40OWMtLjA5LDAtLjE4LjAyLS4yNS4wOC0uMTEuMTEtLjExLjMtLjExLjUzdi4wNWMuMDMuMjkuMjQuNTMuNTIuNjEtLjAzLjA2LS4wNS4xMi0uMDUuMTgsMCwuMzYuMjkuNjUuNjUuNjYuMzYsMCwuNjQtLjI5LjY1LS42NCwwLDAsMC0uMDEsMC0uMDJ2LS4yMWMuMDEtLjI0LjAyLS40OC0uMDktLjYtLjA1LS4wNS0uMTEtLjA3LS4xOC0uMDctLjA3LDAtLjE0LjAyLS4yMS4wNS0uMDItLjM1LS41OC0uNjMtLjkzLS42M2gwWk0xLjc4LDEzLjA1Yy0uNSwwLTEuMDcuMTMtMS4wNy4yOCwwLC4zNi43LjU4LDEuMDguNTguMTMsMCwuMjguMzIuMjguNDksMCwuMzguMzguNDEuNzMuNDEuMTktLjE5LjMyLS40My4zNi0uNywwLS4yOS0uMjEtLjMyLS40NC0uMzJoLS4yMmMuMTQtLjE1LjA1LS4zLS4wMi0uNDEtLjAzLS4wMy0uMDQtLjA3LS4wNS0uMTFoMGMwLS4wOC0uMDctLjE0LS4xOS0uMTctLjE1LS4wNC0uMy0uMDUtLjQ2LS4wNVpNNi4wMiwxMy41NmMuMTEsMCwuMTcuMDQuMTcuMTIsMCwuMzYuMjkuNjUuNjUuNjYuMzcsMCwuOTgsMCwuOTgtLjM4LDAtLjI2LS4zNS0uNDctLjY0LS41Ni4zNC0uMTMuNTEtLjUxLjM4LS44NS0uMS0uMjUtLjMzLS40Mi0uNi0uNDMtLjMyLDAtLjU5LjIzLS42NC41NS0uMDQtLjMtLjI5LS41Mi0uNTktLjUyLS4yNiwwLS41LjE4LS41Ny40My0uMy4wMS0uNTQuMjYtLjU1LjU2LDAsLjMyLjI3LjU4LjU5LjU3LjExLDAsLjIxLS4wMy4zMi0uMDZoLjAzYy4xNS0uMDUuMzEtLjA4LjQ2LS4xWk0xMi44NCwxMS45OWMtLjM2LDAtLjY2LDEuMTctLjY2LDEuNTQsMCwuMzYuMjkuNjUuNjUuNjYuMzgsMCwxLjEtMS4xMywxLjEtMS40NywwLS4zOC0uNzUtLjczLTEuMDktLjczWk05LjU0LDEyLjU5Yy0uNDQtLjAzLS44OC4xMi0xLjIyLjQxLS4xLjE0LS4xMy4zMi0uMDguNDguMDkuMzQuODkuNDMsMS4zLjQzLjM0LjA0LjY1LS4yMS42OS0uNTZ2LS4wMmMwLS4zOS0uMy0uNzEtLjY5LS43NFpNMTAuNzMsMTIuMDFjLS4wNiwwLS4xMS4wMi0uMTUuMDYtLjEuMTEtLjA4LjM2LS4wNi42di4xMmMwLC4wNiwwLC4xMywwLC4xOC4wNS40My4zNy43OC44Ljg2LjM4LjAyLjctLjI1Ljc2LS42My4wMS0uMzYtMS0xLjE5LTEuMzUtMS4xOWgwWk0xNS44OCwxMS43Yy0uMzYsMC0uODQuNzctLjg0LDEuMTIsMCwuNDUuNTYuNDguNzMuNDguMzUsMCwuOTQtLjM3Ljk0LS43NS0uMDctLjQzLS40MS0uNzctLjg0LS44NVpNMi4yOCwxMC41OWMtLjI4LS4wNS0uNTQuMTQtLjU4LjQyLS4wNS4yOC4xNC41NC40Mi41OC4wNiwwLC4xMSwwLC4xNywwLC4wNSwwLC4xNi4yNC4xNi4zNSwwLC4yMS4xLjQxLjI3LjU0di4wNGMtLjA0LjE5LS4wMS4zOS4wOC41Ni4wMi4wMy4wNi4wNC4xLjA0LjQtLjI5LjY5LS43MS44NC0xLjE4LDAtLjA3LjM4LS4yMy40OC0uMjMuMzYsMCwuNjYtLjI5LjY2LS42NiwwLS4zNi0uMjktLjY2LS42Ni0uNjYtLjQuMDYtLjc2LjI3LTEuMDEuNTktLjA1LDAtLjEuMDEtLjE2LjAxLS4xOCwwLS4zNi0uMDgtLjQ3LS4yMy0uMDctLjEtLjE3LS4xNi0uMjktLjE3Wk05LjMyLDEwLjg0aC0uMDZjLS4zNi4wMi0uNjUuMzItLjYzLjY5LjAxLjM0LjI5LjYxLjYzLjYzLjM1LDAsMS4xLS42NSwxLjEtMS4wNCwwLS4yNS0uMzUtLjI5LS42Ni0uMjloLS4zOVpNMTcuNjksMTEuNzRjLjEzLjE0LjMxLjIxLjQ5LjIuMjkuMDMuNTUtLjE3LjU5LS40NiwwLS4xLjAyLS4xOS4wNS0uMjguMDUtLjIyLjEtLjQ4LjAzLS41OS0uMDItLjAzLS4wNS0uMDQtLjA5LS4wNS0uMDEtLjEzLS4xMy0uMTktLjM4LS4xOS0uMTQsMC0uMjguMDEtLjQyLjAzLS4xLjAxLS4yMS4wMi0uMzEuMDMtLjM2LDAtLjY1LjMtLjY1LjY2LDAsLjM2LjI3LjY1LjYzLjY2aDBzLjAzLDAsLjA1LDBoLjAxWk0xMS4zOCwxMC41MmMtLjMxLjAxLS41Ni4yOC0uNTQuNi4wMS4yOS4yNS41My41NC41NGguMDVjLjA3LDAsLjE0LDAsLjIuMDQuMS4wOC4yMi4xMi4zNS4xaC4xMWMuMjkuMDUuNTctLjE1LjYyLS40NS4wNS0uMjktLjE1LS41Ny0uNDUtLjYyLS4wNiwwLS4xMSwwLS4xNywwLS4wOCwwLS4xNy4wMi0uMjUuMDQtLjAxLDAtLjAzLDAtLjA0LDAtLjA5LDAtLjE3LS4wNS0uMjItLjEzaDBjLS4wNC0uMDgtLjExLS4xMi0uMTktLjEzWk0xNS4yNiw5LjFjLS4zOS0uMDEtLjcyLjI5LS43My42OCwwLC4wMiwwLC4wNSwwLC4wN3YuMDJjLS4yMy4xMi0uMzcuMzctLjM2LjYzLS4wNC4zMy4xOS42My41Mi42N3MuNjMtLjE5LjY3LS41MmMwLS4wNSwwLS4xLDAtLjE1LDAsMCwwLS4wMSwwLS4wMnYtLjAyczAsMCwwLS4wMWMuMzUtLjAzLjYyLS4zMi42My0uNjctLjAyLS4zOS0uMzUtLjY5LS43NC0uNjhaTTEyLjEzLDguNjVjLS4zOCwwLS44Mi41OS0uODIuOTZzLjQ1LjM2Ljc3LjM2aC4wNWMuMTgsMCwuMzguMDYuMzguMjMsMCwuMzYuMy42NC42Ni42NC4zNiwwLC42NC0uMy42NC0uNjYsMC0uMzUtLjI5LS42NC0uNjUtLjY0LS4wMiwwLS4wNCwwLS4wNS0uMDItLjA0LS4wNC0uMDMtLjE1LS4wMi0uMjMsMC0uMDUuMDEtLjEuMDEtLjE1LS4wMS0uMzYtLjU5LS40OS0uOTctLjQ5Wk03Ljk4LDkuNTRjLS4zNiwwLTEuMDkuNDUtMS4wOS44MXMuNzUuNSwxLjA5LjVjLjM2LS4wMi42NS0uMzIuNjMtLjY5LS4wMS0uMzQtLjI5LS42MS0uNjMtLjYzaDBaTTE2Ljk3LDguNjljLS4zNS4wMS0uNjMuMy0uNjIuNjYuMDEuMzUuMy42My42Ni42Mi4zNC0uMDEuNjItLjI5LjYyLS42NCwwLS4zNi0uMy0uNjUtLjY2LS42NGgwczAsMCwwLDBaTTMuMDgsNy4zM2MtLjQsMC0uNzQuMjgtLjguNjcsMCwuMzguNDgsMS4wMy44NCwxLjAzLjQ3LS4xMy44Mi0uNTIuOTEtMSwwLS4zNy0uNTktLjctLjk0LS43Wk0xMC44Myw3LjMzYy0uMzYsMC0uNjUuMjktLjY1LjY0LDAsMCwwLDAsMCwuMDEsMCwuMzguMjguODMuNjQuODNzMS4wOC0uNDIsMS4wOC0uNzgtLjczLS43MS0xLjA3LS43MVpNNS4zOSw2LjljLS4zNiwwLS42NS4yOS0uNjUuNjQsMCwwLDAsMCwwLC4wMSwwLC4yMi4xLjQzLjI5LjU1LjA1LjMxLjMyLjU0LjYzLjUzLjM2LDAsLjY1LS4yOS42NS0uNjUsMCwwLDAsMCwwLS4wMSwwLS4yMi0uMTEtLjQzLS4yOS0uNTUtLjA1LS4zMS0uMzItLjU0LS42NC0uNTRaTTE3LjQ4LDguMjljLjExLjIuMzEuMzMuNTQuMzMuMzctLjAzLjY1LS4zNS42Mi0uNzItLjAyLS4zMy0uMjktLjU5LS42Mi0uNjItLjE0LDAtLjI3LjA0LS4zOC4xMy0uMDgtLjE4LS4yNS0uMy0uNDQtLjMtLjMyLjAzLS41NS4zMi0uNTIuNjQtLjAzLjMyLjIuNi41Mi42NC4xLDAsLjE5LS4wNC4yNy0uMWgwWk03Ljk3LDYuOWMtLjQ1LjEtLjguNDctLjg4LjkyLDAsLjM4LjUxLjU3Ljg4LjU3cy44OC0uMzUuODgtLjcxYy0uMDgtLjQyLS40NC0uNzQtLjg3LS43OGgwWk0xNC43MSw2LjAxYy0uMzYsMC0uNjUuMjktLjY1LjY1LDAsMCwwLDAsMCwuMDEsMCwuMDMsMCwuMDYuMDIuMDkuMDIuMDguMDUuMTUtLjA2LjIxLS4yMi4xMS0uMjMuMzQtLjIzLjU4LDAsLjM2LjI5LjY1LjY0LjY1LjM2LDAsLjY1LS4yOS42NS0uNjQsMC0uMDYtLjA3LS4wNy0uMTQtLjA5LS4wNy0uMDItLjE0LS4wMi0uMTYtLjA3LjAyLS4yMi4xNi0uNDEuMzYtLjUuMTItLjA3LjIxLS4xMy4yMS0uMjQsMC0uMzYtLjI4LS42NS0uNjQtLjY1aDBaTTQuNDEsNS42OWMtLjM2LDAtLjY4LjYxLS42OC45OCwwLC4zNi4yOC42NS42My42NiwwLDAsMCwwLC4wMSwwLC40NS0uMDkuODEtLjQ0LjkxLS44OSwwLS4zNy0uNTEtLjc1LS44Ny0uNzVaTTkuMjcsNS41OWMtLjM2LDAtLjY3LjI4LS42Ny42NSwwLC4zNi4yOC42Ny42NS42Ny4zNiwwLC42Ny0uMjguNjctLjY1aDBjMC0uMzctLjI3LS42Ni0uNjMtLjY3LDAsMC0uMDEsMC0uMDIsMFpNMTEuODUsNC4yN2MtLjE4LDAtLjM2LjA3LS40OC4yMS0uMTEuMTMtLjE2LjI5LS4xNi40NS4wMi4yNS4xNy4zMy4zNS40My4yOC4xMi40OS4zNi41Ny42Ni4wMi4wNy4wNi4xLjExLjEuMDksMCwuMjItLjEuMzQtLjI3LjExLS4xNC4xOC0uMzEuMi0uNDksMC0uMjItLjYtMS4wOS0uOTItMS4wOVpNMTcuMDIsNC4yN2MtLjM2LDAtLjY2LjI4LS42Ny42NSwwLC4zNi4yOC42Ni42NS42Ny4zNiwwLC42Ni0uMjguNjctLjY1aDBjMC0uMzctLjI4LS42Ni0uNjMtLjY3LDAsMCwwLDAtLjAxLDBaTTE0LjQzLDQuMjdjLS4zNiwwLS42Ni4yOC0uNjcuNjUsMCwuMzYuMjguNjYuNjUuNjcuMzYsMCwuNjYtLjI4LjY3LS42NWgwYzAtLjM3LS4yNy0uNjYtLjYzLS42NywwLDAtLjAxLDAtLjAyLDBaTTQuNzksMy44OGMtLjM2LDAtLjY2LjI4LS42Ny42NSwwLC4zNi4yOC42Ni42NS42Ny4zNiwwLC42Ni0uMjguNjctLjY1LDAsMCwwLDAsMC0uMDEsMC0uMzYtLjI4LS42NS0uNjMtLjY2LDAsMCwwLDAtLjAxLDBaTTEzLjQyLDMuMzhjLS4zNiwwLS42Ni4yOC0uNjcuNjUsMCwuMzYuMjguNjYuNjUuNjcuMzYsMCwuNjYtLjI4LjY3LS42NSwwLDAsMCwwLDAtLjAxLDAtLjM2LS4yOC0uNjUtLjYzLS42NiwwLDAsMCwwLS4wMSwwWk05LjEzLDIuNzhjLS40My4xMy0uNzYuNDYtLjg4LjksMCwuMzguNjMuOS45OC45LjIyLS4wMy40NC0uMDkuNjQtLjE5aC4wM3MuMDIsMCwuMDIsMGguMDJzLjAyLS4wMS4wMi0uMDFjLjItLjEuNDItLjE2LjY0LS4xOS4zMy4wMS42MS0uMjQuNjItLjU3LDAtLjAxLDAtLjAzLDAtLjA0LjAxLS4zNy0uMjctLjY5LS42NS0uNzEtLjEyLjAyLS4yMy4wOS0uMzEuMTktLjEuMTMtLjI0LjIxLS40LjIzLS4xNywwLS4zNi0uMTQtLjU4LS40My0uMDMtLjA1LS4wOS0uMDgtLjE1LS4wN1pNMTMuMTQsMS42NGMtLjM2LDAtLjY1LjI5LS42NS42NCwwLDAsMCwwLDAsLjAxLDAsLjM2LjI4LjY1LjYzLjY2LDAsMCwwLDAsLjAxLDAsLjM4LDAsMS4yNC0uMjcsMS4yNC0uNjRzLS44OS0uNjgtMS4yNC0uNjhaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "pen",
      "slot": 15,
      "children": [
        {
          "id": "pen",
          "name": "Pen",
          "key": "P",
          "use": "Builds precise paths with straight segments and Bézier curves.",
          "description": "Fountain pen nib",
          "prompt": "Draw a product outline by clicking corners and dragging direction handles on curves.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-vector-draw.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMi40LDIwYy0uNSwwLS45OC0uMi0xLjMzLS41Ni0uMS0uMDgtLjM4LS4zNi0uNDctLjQ1LS41MS0uNDYtLjcxLTEuMTctLjUzLTEuODRMMy40NCw3LjAyYy4xMi0uMzYuMzctLjY1LjctLjgybDcuMDItMy42Yy4xMi0uMDguMjMtLjE4LjMyLS4zLjMyLS42OC43NC0xLjMyLDEuMjQtMS44OEMxMi45OS4xNiwxMy4zNiwwLDEzLjc0LDBjLjU5LDAsLjcyLjEyLDEuNjgsMS4wOWw0LjEsNC4xMS4wNS4wNWMuNTYuNTYuNTYsMS40NiwwLDIuMDItLjU0LjQ5LTEuMTUuOS0xLjgsMS4yNC0uMTQuMS0uMjYuMjItLjM2LjM1bC0zLjYyLDYuOTljLS4xNy4zMy0uNDYuNTgtLjgyLjdsLTEwLjEzLDMuMzhjLS4xNS4wNS0uMy4wNy0uNDUuMDdaTTguMywxMi42N2wtNS45LDUuOSwxMC4xMy0zLjM4LDMuNjItNi45OS00LjMyLTQuMzMtNy4wMiwzLjYtMy4zOCwxMC4xMyw1Ljg4LTUuODhjLS4zOS0uOS4wMy0xLjkzLjkyLTIuMzIuOS0uMzksMS45My4wMywyLjMyLjkyLjM5LjktLjAzLDEuOTMtLjkyLDIuMzItLjQyLjE4LS45LjE5LTEuMzMuMDNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "freeform-pen",
          "name": "Freeform Pen",
          "key": "P",
          "use": "Builds a path by following a freehand stroke.",
          "description": "Pen nib beside a dotted freehand line",
          "prompt": "Drag around a hand-drawn outline to make a path as you go.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-freeform-vector-draw.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMS4wMywyLjV2MWgxLjAzdi0xaC0xLjAzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTMuMDgsMy41djFoMS4wM3YtMWgtMS4wM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0zLjA4LDUuNXYxaDEuMDN2LTFoLTEuMDNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMi4wNSw3LjV2MWgxLjAzdi0xaC0xLjAzWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEuMDMsOS41djFoMS4wM3YtMWgtMS4wM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0wLDExLjV2MWgxLjAzdi0xSDBaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMCwxMy41djFoMS4wM3YtMUgwWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTMuMDgsMTYuNXYxaDEuMDN2LTFoLTEuMDNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMS4wMywxNS41djFoMS4wM3YtMWgtMS4wM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik02LjgsMTcuNWMtLjM4LDAtLjc0LS4xNS0xLS40Mi0uMDctLjA2LS4yOC0uMjctLjM1LS4zNC0uMzgtLjM1LS41NC0uODgtLjQtMS4zOGwyLjUzLTcuNmMuMDktLjI3LjI4LS40OS41My0uNjJsNS4yNy0yLjdjLjA5LS4wNi4xNy0uMTMuMjQtLjIyLjI0LS41MS41NS0uOTkuOTMtMS40MS4yLS4yLjQ4LS4zMi43Ni0uMzIuNDUsMCwuNTQuMDksMS4yNi44MmwzLjA4LDMuMDkuMDQuMDRjLjQyLjQyLjQyLDEuMSwwLDEuNTEtLjQxLjM3LS44Ni42OC0xLjM1LjkzLS4xMS4wNy0uMi4xNi0uMjcuMjZsLTIuNzIsNS4yNWMtLjEzLjI1LS4zNS40My0uNjEuNTJsLTcuNiwyLjUzYy0uMTEuMDMtLjIyLjA1LS4zNC4wNVpNMTEuMjMsMTJsLTQuNDMsNC40Myw3LjYtMi41MywyLjcyLTUuMjQtMy4yNC0zLjI1LTUuMjcsMi43LTIuNTMsNy42LDQuNDEtNC40MWMtLjI5LS42Ny4wMi0xLjQ1LjY5LTEuNzQuNjctLjI5LDEuNDUuMDIsMS43NC42OS4yOS42Ny0uMDIsMS40NS0uNjksMS43NC0uMzIuMTQtLjY4LjE0LTEsLjAyWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "curvature-pen",
          "name": "Curvature Pen",
          "key": "P",
          "use": "Builds and adjusts smoothly connected path segments from placed points.",
          "description": "Pen nib beside a curved line and points",
          "prompt": "Make a smooth curved path by placing points without dragging direction handles.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-curvature-pen.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNC44OCwxNi42OGMtMS40NS0uMTMtMi43Ny0uOTEtMy41OC0yLjEyLS44OC0uMTgtMS40NC0xLjA0LTEuMjYtMS45Mi4wNy0uMzIuMjItLjYuNDUtLjgzLjIxLTEuNTksMS4xMy0zLDIuNTEtMy44MiwwLS45LjcyLTEuNjMsMS42Mi0xLjY0LjksMCwxLjYyLjczLDEuNjIsMS42MiwwLC45LS43MywxLjYyLTEuNjIsMS42Mi0uNDksMC0uOTUtLjIyLTEuMjYtLjYtLjg0LjU2LTEuNDcsMS4zOS0xLjc3LDIuMzZoMGMuOSwwLDEuNjMuNzMsMS42NSwxLjYyLDAsLjU3LS4zMSwxLjExLS44LDEuNC41My42MywxLjI0LDEuMDcsMi4wNCwxLjI1LS4wMi4zOS4xMi43Ny4zOCwxLjA2aDBaTTEuNjMsMTIuMzNjLS4zNSwwLS42NC4yOS0uNjQuNjQsMCwuMzUuMjkuNjQuNjQuNjQuMzUsMCwuNjQtLjI5LjY0LS42NCwwLS4xNy0uMDctLjMzLS4xOS0uNDUtLjEyLS4xMi0uMjgtLjE5LS40NS0uMTlaTTQuNjMsNy4zM2MtLjM1LDAtLjY0LjI5LS42NC42NHMuMjkuNjQuNjQuNjQuNjQtLjI5LjY0LS42NGMwLS4zNS0uMjktLjY0LS42NC0uNjRaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNNi43OSwxNy41Yy0uMzcsMC0uNzMtLjE1LS45OS0uNDItLjA3LS4wNi0uMjgtLjI3LS4zNS0uMzQtLjM4LS4zNS0uNTQtLjg4LS40LTEuMzhsMi41My03LjZjLjA5LS4yNy4yOC0uNDkuNTMtLjYybDUuMjctMi43Yy4wOS0uMDYuMTctLjEzLjI0LS4yMi4yNC0uNTEuNTUtLjk5LjkyLTEuNDEuMi0uMjEuNDgtLjMyLjc2LS4zMi40NSwwLC41NC4wOSwxLjI2LjgybDMuMDgsMy4wOS4wNC4wNGMuNDIuNDIuNDIsMS4xLDAsMS41MS0uNDEuMzctLjg2LjY4LTEuMzUuOTMtLjExLjA3LS4yLjE2LS4yNy4yNmwtMi43Miw1LjI0Yy0uMTMuMjUtLjM1LjQ0LS42MS41MmwtNy42LDIuNTNjLS4xMS4wNC0uMjIuMDYtLjM0LjA2Wk0xMS4yMiwxMmwtNC40Myw0LjQzLDcuNi0yLjUzLDIuNzEtNS4yNC0zLjI0LTMuMjUtNS4yNiwyLjctMi41NCw3LjYsNC40MS00LjQxYy0uMjgtLjY2LjAzLTEuNDMuNjktMS43MS42Ni0uMjgsMS40My4wMywxLjcxLjY5LjI4LjY2LS4wMywxLjQzLS42OSwxLjcxLS4zMS4xMy0uNjUuMTQtLjk3LjAyWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "content-aware-tracing",
          "name": "Content-Aware Tracing",
          "key": "P",
          "use": "Detects an image edge and converts that edge into a path.",
          "description": "Pen nib and a dotted curve inside corner marks",
          "prompt": "Generate a vector outline by hovering over a high-contrast edge and clicking the detected segment.",
          "availability": "Enable Content-Aware Tracing Tool in Preferences > Technology Previews, then restart Photoshop. It can be added to the Pen group from Edit Toolbar.",
          "artSource": "https://glensmith.co.uk/photoshop/img/content-aware-tracing-tool/02.webp",
          "artQuality": "Photoshop flyout capture",
          "art": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAABOCAYAAACOqiAdAAALqUlEQVR42u2bW2xcRxnHf1nfsvHdcew6bhp36qTNpalapZc09EIJaQWUSAhQBapQVcQDEuIJhHhC8MQ7AiEkBIibKOUiWlRKL0lK1TZNSULjOhf3w3ZiO05ie2M7dW0nGx72P8r06Ky9612nFTqfdHR2vWfOzPzn/11nDIkkkkgiiSSSSCKJJJJIIokkkkgiiSRStKwo9EEzc8HXbOSOc26wiPZxMuGcmyjXxMzs+vC7c+70NQXOzLYCPwEuAxeAjwETwDzQAEwDBjzpnBte4D13A98DOoAaoEptK4A24CwwDjzhnLMlgtUMfBx4FGjV+F4Bfg5MOefOlQu4ygKeuQKkBJiXtC4vdUDtIu85B6wGuoEptb8RuCQA16uvdAnzuRHYqbF26F0tQCPwlJlRLvAKAS4r4LxaejZMaEBT+lu9mTU55zJm1hyjdquAkUi/VcA6TS4rDZhZIttuBh4U47qDn7qBZmBWz5UFvEKBq9Dnd4DvAL1StwZg2jnXY2Y7gLSZXdJKT0RszFEz+wZwEbhNgA8BnwJ+oDaVJTBuh5jmbemcxr4S6AT2BCCXDF6qyOebgT7gPJCRTUqb2f1S1TuAXcB9ZrbDzDZEwBvUZPqdc2/KJh6WqjZqPJcKYFdT5Pv9wGeAuwT8HFAt0ELmPQx8VuO8ZqoalToNclVg82o04JRWvsXMWgX0iHNu2jk3YfYB2/++rjldi6qqcy4jwDqAu4HdwD3AmkWabg3AngROOOfGlgu4y3mAaxRo/u4BWxHYrxagSfeUmQ158GLG4a9UAYyr08LsBD4h1Q9Bqy4EPOB5M3trKeAtlXEVAdNWBfZpPua5CgG3Xn87HnnGMzWle3oRFd0C3CDV2w1sFvsLAS0Ez899CnitbMCZWZ1zbloTGhGAR/S9XvYjrbv/fFa/OQ2oBtgv9nUBc2Z2PrLCGWAvMAk8E/S/1seFAmyb4r0HgM+rv0apd6/G5z30XMS+xcl64CEga2Y1zrm9Qd9rFnMeKxYArsE5N+mjfuecBfcNAqdWnrUW6Ndk7gLuAzbKtv1U3rNRC9CjdzQFtupBLeKAc+5kZBxbgE0KatfpvZ2yi/3Ay8CrWoAdchK3FUicGeAY8ALwZ41tsiTGhS/wkXwQ0c/L9oXXjFSmRexq0XWd2IRAbopJ1/ZG7FcKuBnYDtwJtOtzjQDaD4wqK3gZGHTOTZrZqBjfoAB4MdalgVv0uQZ41sxeLwS8ygIMcYMH0sxWS83GNQEfK80FgGSAU7I156W+s2JlVuHL6lBdzazLOdcvlezQux5XXOYzjaxiwF6B9RJwzDk3bWarNcaDZrZKC7sb2FAEeA3F2LwVlCBmtkZsaNVkvYFfLwM+BgwL6MYg6D3pnBsJbYnyzD0KiDuklk1qh8DygJ0CJr2qx4zrIb3nfoFSX8B03gcOAK865767rMBFAGyRx0tLbRukwnNiQIuAOw2cEEPOmdkNCituBe6ViiLQ+oCDSuleAk4tVoUJxrRbrCsGvGH1923n3PFSw5FFRQC0B+HEOjFuXLYok6fN9Zrc42Jpm0B/VxM4DPwTOFyo0Q7krZgCQOsibap1zZYjjitUtgSlpsfk2Y5IvY7ExIa+zaN6dkb57duyMc8pFTu7BNBwzo2ZWQjerJjXukC8eko2eWpZgTOztQFTMlKHdUE44GQ35rWSg8CAVBip5y2yY73Ab+VQDkbDkiVqwpiyg3eAJxXGtMp8VEZiyQGFJX8oJJNIlQBakzxlrbKHlfo8DRxV0fOQYreLumd8dmFmdyrqb9BqHxDLnisHaDHV3z8CfxKjqsXwGeCMxutBO1iulCuf+JisIfB8LQLsBb37rAz7pGzdGbGtSnHZJrE0A/SWG7AIeD1m9ibwuSDsmJQDegF4pVDQSgWuPmBclVYxLYdwWAObFdtmgGGf3KuqsVnAZ+VlLwTqP1PO/YdAQ05LIy5IAzxoTxeb6FcucRA+fusQcJVBmcn5Op0YdxboiwCxWs+3CeC/A2+IGcNxObPA7tCfR5xzI8WSDvii3uG95m+cc3/1AfSyAqeUqEUDqA+qw98Sg04oaR+SKoyEoGnl12oiNQo9ej3jYqTVzO4CvhkCZ2a/BF4rBEBlP9sCp5XRYh0InAjLzbi0vJMHrVpRty8bbQSe96DFxHDtwE1S1VrZvrcXGHyXqiHbBbgPVFPArJntUxVnIdkE3K7wJ6uQ59klsLYkr+rZFoI2o8Tbr+aoJjcRszhNSvxrxMrjYcIfI+3KWcNdtFqBsDtgYZxmhOCHbNsHnPB5+HJVgKMGtkH7AmkxqkoM+h3wDwE5GGPXvHQoJ51VGHA0pgDq+9ugMtUW9TkXKX7eERQXol50Wu/YCjyhTKYB+JXixDFKkGIZ16QNm2qtegu5vdB3lfdekmMYjgNNTsUFlZJBebqLefobEXvjxtksczCziD3eLidUo/7+zdVtyuUHTrReowFXyAlU6W+VCoDnyW08W0z7ZqnLVi1AWqAMxVVb5UVvFdviZEDGfXSBYd8LPKJsphr4r/Le/msGHB/crb8sJ/AY8H3gh2LcHDCeRw1qZWu6AtAmFrBvab3/sTy//15e9dwC4cQWMa5VQB+W7S1ZivWq87JNHvDNmqAPSU4D83l28hu18q1S6YPAyTjGmNl24KvAFwKm7JMZeE+hyz45F5/QN4TFADPbRm5n/ybFiq8Cz5QrsC4GuNmgtuaN8xkNbLxAxnbKLmYUEgxEi5EC7csCrUXR/YvAj4DRBTZRspHiwyOBmo+qv7KldKWkXH6DpG0B4x5Km0rZq4EeTWQwD2hfCkB7Ssn/6EJ1ssCLNovZu7RQZ1XTO1JK3FYu4LJinK9dVQYrXrFAUaBTTmQ6yrYIaG1SzxdVLdlfxNga1f462eIehUllLSCkinz2ClfPdtyuAaZl+OflZWuBzWFwaWYPiwEIkAFyW3v+950CbY/e2Qc8qzJQzwJePk42Al8Ts2fV14l8+xPXmnGXxbQnFJf1kts/rRWw7ynH9NuMbQotmlUNPhLs2e5USrVH5e0+qebfgLzHE6JVYQXna+RFN4pxh+R5e8tdpirFxmUFWjW5LbzG4H2VitTTZjahEGSL1HRU9nHJoAVA1alfp/46Fbu1a2H3qnTPRwm4SjGtm9xueF3gfbNBbb9Cn+d9wAtkFgHtUAEp0QYx2e/036PCQ1p99QH/cs6dDI5zXDvgdAThx6pMTABfl6HtBn4tkHwZ+orsXIVsS7MYkNakepRx1EvNt0m9h4CfkduZPxaNtWTP/D7rreSOOnSrr41BBfqCFm5I4csbocf9sBhXJ/rP6T6g9jURJzMfVFEqpT5dSv5NSf5XBNqdmuQvyO2bniB3CKZZ77hJ7dulimsDpnUK9IvA6xpTv65h4KVyhh9LAc4f82pS3DarNKeHq2ffGmPajatdtyocYwJ/h/LVKoH2vCZ5UOzqElDXkTs0uEuAtYi572scQ1rE0+S29V6WehpwudxetBTgVvLBM3CDUk+/1xA9lzYZlNdTAu22gIUh086b2aN6dpOKog+o72wQI86QO4e8j9zeq5HbTqxXsWBZwSoWOB+fTWm1V8luZGTkxzXwLk1sWurj7c0ZgdjJ1fNsPp6rFxvrxLB2MbRNDBtX+/+ozTGp85hCmnN8SFIM42rFunt0fvYSV0+Jp2RbLoaTMbPLqki4QNWqAxXrFHBdAtU7mXEx6ZBAG/JJ/lJ29ZdDCvnPmhuAvyhTQJPul+f05+IuAZ/MU7zcrtLQp6WC/qjqUYUhtcE+wqBYNURu224oUnRMxQW/H1XGxanuxsDmTEg9G81sJbl//ZmOFByfDkrcHrxKGfl3VJU9LrXsU7w3GbA9uxwhxXID588Ax+WGVzS5uXxVVanuOan3iGpknqkHdE3pt/Pl3oj+0FQ1CBFq89i/LDBfyD+uSe0ruXroZarUTZNEEsnLtoYEhUQSSSSRRBJJJJFEEkkkkUQSSSSR/xf5H7SqlH3ywqhRAAAAAElFTkSuQmCC"
        },
        {
          "id": "add-anchor-point",
          "name": "Add Anchor Point",
          "key": "",
          "use": "Inserts a new anchor on an existing path segment.",
          "description": "Pen nib with a plus",
          "prompt": "Add a control point halfway along an existing curve.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-anchor-add.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNLjYsMi45NUMuMjcsMi45NSwwLDMuMjEsMCwzLjU0cy4yNi41OS41OS41OWgxLjc2djEuNzZjMCwuMzIuMjYuNTkuNTkuNTlzLjU5LS4yNi41OS0uNTl2LTEuNzZoMS43NmMuMzIsMCwuNTktLjI2LjU5LS41OXMtLjI2LS41OS0uNTktLjU5aC0xLjc2di0xLjc2YzAtLjMyLS4yNi0uNTktLjU5LS41OXMtLjU5LjI2LS41OS41OXYxLjc2SC42WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTQuNDgsMTkuNGMtLjQ0LDAtLjg2LS4xOC0xLjE4LS40OS0uMDgtLjA3LS4zMy0uMzEtLjQxLS4zOS0uNDUtLjQxLS42My0xLjA0LS40Ny0xLjYybDIuOTgtOC45M2MuMS0uMzEuMzMtLjU3LjYyLS43Mmw2LjE5LTMuMTdjLjExLS4wNy4yLS4xNi4yOC0uMjYuMjgtLjYuNjUtMS4xNiwxLjA5LTEuNjYuMjQtLjI0LjU2LS4zOC45LS4zOC41MiwwLC42My4xMSwxLjQ4Ljk2bDMuNjIsMy42My4wNS4wNWMuNDkuNDkuNDksMS4yOSwwLDEuNzgtLjQ4LjQzLTEuMDEuOC0xLjU5LDEuMDktLjEyLjA4LS4yMy4xOS0uMzIuMzFsLTMuMTksNi4xNmMtLjE1LjI5LS40MS41MS0uNzIuNjFsLTguOTMsMi45OGMtLjEzLjA0LS4yNi4wNi0uNC4wNlpNOS42OCwxMi45NGwtNS4yLDUuMiw4LjkzLTIuOTgsMy4xOS02LjE2LTMuODEtMy44Mi02LjE5LDMuMTctMi45OCw4LjkzLDUuMTktNS4xOWMtLjM0LS43OS4wMi0xLjcxLjgxLTIuMDUuNzktLjM0LDEuNzEuMDIsMi4wNS44MS4zNC43OS0uMDIsMS43MS0uODEsMi4wNS0uMzcuMTYtLjc5LjE3LTEuMTcuMDJaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "delete-anchor-point",
          "name": "Delete Anchor Point",
          "key": "",
          "use": "Removes an anchor from an existing path.",
          "description": "Pen nib with a minus",
          "prompt": "Simplify a path by removing one unnecessary anchor.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-anchor-delete.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNLjU5LDIuMzVjLS4zMiwwLS41OS4yNi0uNTkuNTlzLjI2LjU5LjU5LjU5aDQuNzFjLjMyLDAsLjU5LS4yNi41OS0uNTlzLS4yNi0uNTktLjU5LS41OUguNTlaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNNC40NywxOC44MmMtLjQ0LDAtLjg2LS4xOC0xLjE4LS40OS0uMDgtLjA3LS4zMy0uMzEtLjQxLS4zOS0uNDUtLjQxLS42My0xLjA0LS40Ny0xLjYybDIuOTgtOC45NGMuMS0uMzEuMzMtLjU3LjYyLS43Mmw2LjE5LTMuMThjLjExLS4wNy4yMS0uMTYuMjgtLjI2LjI4LS42LjY1LTEuMTYsMS4wOS0xLjY2LjI0LS4yNC41Ni0uMzguOS0uMzguNTIsMCwuNjMuMTEsMS40OS45NmwzLjYyLDMuNjMuMDUuMDVjLjQ5LjQ5LjQ5LDEuMjksMCwxLjc4LS40OC40My0xLjAxLjgtMS41OSwxLjA5LS4xMi4wOC0uMjMuMTktLjMyLjMxbC0zLjIsNi4xN2MtLjE1LjI5LS40MS41MS0uNzIuNjJsLTguOTQsMi45OGMtLjEzLjA0LS4yNi4wNi0uNC4wNlpNOS42OCwxMi4zNWwtNS4yMSw1LjIxLDguOTQtMi45OCwzLjE5LTYuMTctMy44Mi0zLjgyLTYuMTksMy4xOC0yLjk4LDguOTQsNS4xOS01LjE5Yy0uMzQtLjc5LjAyLTEuNzEuODItMi4wNS43OS0uMzQsMS43MS4wMiwyLjA1LjgyLjM0Ljc5LS4wMiwxLjcxLS44MiwyLjA1LS4zNy4xNi0uNzkuMTctMS4xNy4wMloiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "convert-point",
          "name": "Convert Point",
          "key": "",
          "use": "Changes anchor points between corner and smooth types and adjusts their handles.",
          "description": "Two straight segments meeting at a sharp corner",
          "prompt": "Convert a sharp path corner into a smooth point with handles.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-convert-anchor.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTUuNSwxNC44M2wxLjkxLS4wMkwyLjU5LDB2MjBoMS40OFYzLjI3czExLjQzLDExLjU2LDExLjQzLDExLjU2WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "horizontal-type",
      "slot": 16,
      "children": [
        {
          "id": "horizontal-type",
          "name": "Horizontal Type",
          "key": "T",
          "use": "Creates and edits horizontal text on a type layer.",
          "description": "A capital T",
          "prompt": "Enter a headline that reads across the page from left to right.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-horizontal-type.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMi44NSwwYy0uNzcuMDQtMS4zOS42Ni0xLjQzLDEuNDN2Mi44MWMuMDIuNzMuNjIsMS4zMSwxLjM1LDEuMjloMGMuNzMuMDIsMS4zNC0uNTUsMS4zNi0xLjI4aDBzLjAyLTEuMzguMDItMS4zOGg0LjQxdjE0LjU3cy0yLjE2LDAtMi4xNiwwYy0uNzEsMC0xLjI5LjU4LTEuMjksMS4yOXMuNTgsMS4yOSwxLjI5LDEuMjloNy4xN2MuNzEsMCwxLjI5LS41OCwxLjI5LTEuMjlzLS41OC0xLjI5LTEuMjktMS4yOWgtMi4xOFYyLjg2aDQuNDNsLjAyLDEuMzhjLjAzLjc1LjY3LDEuMzMsMS40MiwxLjMuNy0uMDMsMS4yNi0uNTksMS4zLTEuM1YxLjQzYy0uMDUtLjc3LS42Ni0xLjM5LTEuNDQtMS40M0gyLjg1WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "vertical-type",
          "name": "Vertical Type",
          "key": "T",
          "use": "Creates and edits text set in vertical columns.",
          "description": "A capital T with a vertical arrow",
          "prompt": "Set a title in a vertical column on an editable type layer.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-vertical-type.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMi45NiwxNy41MmwyLjEyLTIuNTdjLjItLjI0LjExLS40NC0uMi0uNDRoLTEuNzRWMi42OWMwLS4zMS0uMjUtLjU2LS41Ni0uNTZzLS41Ni4yNS0uNTYuNTZ2MTEuODFILjMxYy0uMzEsMC0uNDEuMi0uMjEuNDRsMi4xMiwyLjU3Yy4xNS4yLjQzLjI1LjYzLjEuMDQtLjAzLjA3LS4wNi4xLS4xWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTcuNjIsMi4xM2MtLjYxLjAzLTEuMDkuNTItMS4xMiwxLjEydjIuMjFjLjAxLjU3LjQ5LDEuMDMsMS4wNywxLjAxaDBjLjU3LjAyLDEuMDUtLjQ0LDEuMDctMS4wMWgwcy4wMi0xLjA5LjAyLTEuMDloMy40OXYxMS40N2gtMS43MWMtLjU2LDAtMS4wMS40NS0xLjAxLDEuMDFzLjQ1LDEuMDEsMS4wMSwxLjAxaDUuNjVjLjU2LDAsMS4wMS0uNDUsMS4wMS0xLjAxcy0uNDUtMS4wMS0xLjAxLTEuMDFoLTEuNzFWNC4zOGgzLjQ5bC4wMiwxLjA4Yy4wMy41OS41MywxLjA1LDEuMTIsMS4wMi41NS0uMDMuOTktLjQ3LDEuMDItMS4wMnYtMi4yMWMtLjA0LS42MS0uNTItMS4wOS0xLjEzLTEuMTJINy42MloiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "vertical-type-mask",
          "name": "Vertical Type Mask",
          "key": "T",
          "use": "Creates a selection shaped like vertically arranged letters.",
          "description": "A dashed capital T with a vertical arrow",
          "prompt": "Make a letter-shaped selection that reads vertically through a photo.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-type-vertical-mask.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTUuNzQsMTcuNDVoLTEuMDZ2LTIuMTNoMS4wNnYyLjEzWk0xMy42MSwxNy40NWgtMi4xM3YtMS4wNmgyLjEzdjEuMDZaTTEwLjQyLDE3LjQ1aC0xLjA2di0yLjEzaDEuMDZ2Mi4xM1pNMTQuNjgsMTQuMjZoLTEuMDZ2LTIuMTNoMS4wNnYyLjEzWk0xMS40OCwxNC4yNmgtMS4wNnYtMi4xM2gxLjA2djIuMTNaTTE0LjY4LDExLjA2aC0xLjA2di0yLjEzaDEuMDZ2Mi4xM1pNMTEuNDgsMTEuMDZoLTEuMDZ2LTIuMTNoMS4wNnYyLjEzWk0xNC42OCw3Ljg3aC0xLjA2di0yLjEzaDEuMDZ2Mi4xM1pNMTEuNDgsNy44N2gtMS4wNnYtMi4xM2gtMi4xM3YtMS4wNmgyLjEzdjEuMDZoMS4wNnYyLjEzWk0yMCw2LjgxaC0yLjEzdi0xLjA2aDEuMDZ2LTEuMDZoMS4wNnYyLjEzWk03LjIyLDYuODFoLTIuMTN2LTIuMTNoMS4wNnYxLjA2aDEuMDZ2MS4wNlpNMTYuODEsNS43NGgtMi4xM3YtMS4wNmgyLjEzdjEuMDZaTTE4Ljk0LDMuNjFoLTIuMTN2LTEuMDZoMi4xM3YxLjA2Wk0xNS43NCwzLjYxaC0yLjEzdi0xLjA2aDIuMTN2MS4wNlpNMTIuNTUsMy42MWgtMy4xOXYtMS4wNmgzLjE5djEuMDZaTTguMjksMy42MWgtMi4xM3YtMS4wNmgyLjEzdjEuMDZaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMi44LDE3LjEybDIuMDEtMi40NGMuMTktLjIzLjExLS40Mi0uMTktLjQyaC0xLjY1VjMuMDhjMC0uMjktLjI0LS41My0uNTMtLjUzcy0uNTMuMjQtLjUzLjUzdjExLjE4SC4zYy0uMywwLS4zOS4xOS0uMTkuNDJsMi4wMSwyLjQ0Yy4xNC4xOS40LjIzLjU5LjEuMDQtLjAzLjA3LS4wNi4xLS4xWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "horizontal-type-mask",
          "name": "Horizontal Type Mask",
          "key": "T",
          "use": "Creates a selection shaped like horizontal text.",
          "description": "A dashed capital T",
          "prompt": "Select photo pixels in the shapes of letters that read across the image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-type-horizontal-mask.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTQuMjksMjBoLTEuNDN2LTIuODZoMS40M3YyLjg2Wk0xMS40MywyMGgtMi44NnYtMS40M2gyLjg2djEuNDNaTTcuMTQsMjBoLTEuNDN2LTIuODZoMS40M3YyLjg2Wk0xMi44NiwxNS43MWgtMS40M3YtMi44NmgxLjQzdjIuODZaTTguNTcsMTUuNzFoLTEuNDN2LTIuODZoMS40M3YyLjg2Wk0xMi44NiwxMS40M2gtMS40M3YtMi44NmgxLjQzdjIuODZaTTguNTcsMTEuNDNoLTEuNDN2LTIuODZoMS40M3YyLjg2Wk0xMi44Niw3LjE0aC0xLjQzdi0yLjg2aDEuNDN2Mi44NlpNOC41Nyw3LjE0aC0xLjQzdi0yLjg2aC0yLjg2di0xLjQzaDIuODZ2MS40M2gxLjQzdjIuODZaTTIwLDUuNzFoLTIuODZ2LTEuNDNoMS40M3YtMS40M2gxLjQzdjIuODZaTTIuODYsNS43MUgwdi0yLjg2aDEuNDN2MS40M2gxLjQzdjEuNDNaTTE1LjcxLDQuMjloLTIuODZ2LTEuNDNoMi44NnYxLjQzWk0xOC41NywxLjQzaC0yLjg2VjBoMi44NnYxLjQzWk0xNC4yOSwxLjQzaC0yLjg2VjBoMi44NnYxLjQzWk0xMCwxLjQzaC00LjI5VjBoNC4yOXYxLjQzWk00LjI5LDEuNDNIMS40M1YwaDIuODZ2MS40M1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "path-selection",
      "slot": 17,
      "children": [
        {
          "id": "path-selection",
          "name": "Path Selection",
          "key": "A",
          "use": "Selects and moves an entire path component.",
          "description": "A solid light pointer with a stem",
          "prompt": "Move a complete vector outline without changing its individual points.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-direct-selection-tool.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48Zz48cGF0aCBkPSJNNC43OC4zNWMtLjYxLS42Mi0xLjA5LS40LTEuMDkuNDZ2MTYuNTZjLS4wMS44Ny40NCwxLjA1LDEuMDEuMzlsMy43Ny00LjM1LDIuNjEsNi4yNWMuMTQuMy40OS40My43OS4yOWguMDJzMS4xLS41OCwxLjEtLjU4Yy4zLS4xNi40My0uNTMuMjgtLjg0bC0yLjY1LTYuMTRoNC45Yy44NSwwLDEuMDYtLjUuNDYtMS4xMUw0Ljc4LjM1WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "direct-selection",
          "name": "Direct Selection",
          "key": "A",
          "use": "Selects individual anchors, path segments, or direction handles.",
          "description": "A light outlined pointer with a darker interior",
          "prompt": "Move just one anchor in a vector outline while leaving the rest of its path in place.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-anchor-select.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNSwyLjIybDguOTksOC41MWgtMy4zOWMtMS4yMy0uMjMtMi40OC4zNC0zLjExLDEuNDJsLTIuNDksMi45OFYyLjIyWiIgZmlsbD0iIzQ0NDg0YSIgb3BhY2l0eT0iLjUiLz48cGF0aCBkPSJNMTIuMDIsMjAuMDFjLS4yNCwwLS40NS0uMTQtLjU1LS4zNWwtMy4xNS02LjYzLTMuNTQsNC4xM2MtLjE0LjIyLS4zNy4zNi0uNjMuNDEtLjI2LDAtLjQxLS4yOS0uNDEtLjhWLjgxYzAtLjUyLjE4LS44Mi40Ny0uODIuMjUuMDMuNDguMTYuNjMuMzZsMTEuMDYsMTAuNTJjLjMuMy40MS41OS4zMi44cy0uMzYuMzMtLjc4LjMzaC00Ljk3bDMuMjEsNi41M2MuMTUuMzEuMDMuNjktLjI4Ljg1bC0xLjExLjU3Yy0uMDkuMDQtLjE4LjA3LS4yOC4wN1pNNSwyLjIydjEyLjkybDIuNDktMi45OGMuNjMtMS4wOCwxLjg4LTEuNjUsMy4xMS0xLjQxaDMuMzlMNSwyLjIyWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "rectangle",
      "slot": 18,
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "U",
          "use": "Draws rectangular shapes and paths, including rounded corners through its settings.",
          "description": "Rectangular outline",
          "prompt": "Draw a vector card with four sides and adjust its corner radius.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-rectangle.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMS4yNSwzLjEyaDE3LjV2MTMuNzVIMS4yNVYzLjEyWiIgb3BhY2l0eT0iLjE4IiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMjAsMTguMTJIMFYxLjg4aDIwdjE2LjI1Wk0xLjI1LDMuMTJ2MTMuNzVoMTcuNVYzLjEySDEuMjVaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "U",
          "use": "Draws elliptical or circular shapes and paths.",
          "description": "Oval outline",
          "prompt": "Draw a perfectly circular vector seal on a document.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-ellipse.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAsMTguNjlDNC41LDE4LjY5LjAyLDE0Ljc5LjAyLDEwUzQuNSwxLjMxLDEwLDEuMzFzOS45OCwzLjksOS45OCw4LjY5LTQuNDgsOC42OS05Ljk4LDguNjlaTTEwLDIuNTFDNS4xNywyLjUxLDEuMjMsNS44NywxLjIzLDEwczMuOTMsNy40OSw4Ljc3LDcuNDksOC43Ny0zLjM2LDguNzctNy40OS0zLjkzLTcuNDktOC43Ny03LjQ5WiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLDIuNTFDNS4xNywyLjUxLDEuMjMsNS44NywxLjIzLDEwczMuOTMsNy40OSw4Ljc3LDcuNDksOC43Ny0zLjM2LDguNzctNy40OS0zLjkzLTcuNDktOC43Ny03LjQ5WiIgb3BhY2l0eT0iLjE4IiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "triangle",
          "name": "Triangle",
          "key": "U",
          "use": "Draws triangular shapes or paths.",
          "description": "Triangular outline",
          "prompt": "Add an editable three-sided vector warning shape.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-triangle.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMS4xOSwxOC4zNGgxNy42M2MuNDMsMCwuNy0uNDYuNDktLjgzTDEwLjQ5LDEuOTRjLS4yMS0uMzgtLjc2LS4zOC0uOTcsMEwuNywxNy41MWMtLjIxLjM3LjA2LjgzLjQ5LjgzWiIgb3BhY2l0eT0iLjE4IiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTguMzgsMTcuNzFIMS42MkwxMCwyLjkxbDguMzgsMTQuOFpNMTAsMS4xYy0uMiwwLS40LjEtLjUyLjNMLjA4LDE4LjAxYy0uMjIuNC4wNi44OS41Mi44OWgxOC44MWMuNDYsMCwuNzQtLjQ5LjUyLS44OUwxMC41MiwxLjRjLS4xMS0uMi0uMzItLjMtLjUyLS4zWiIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "U",
          "use": "Draws straight-sided polygons with a chosen number of sides.",
          "description": "A multi-sided outline",
          "prompt": "Draw a regular hexagon with a specific side count.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-polygon.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNNS4zOCwxLjU5Yy0uMjEsMC0uNDEuMTItLjUxLjNMLjc4LDkuNDFjLS4wOS4xNy0uMDkuMzgsMCwuNTVsNC4wOSw3LjU1Yy4xLjE5LjMuMy41MS4zaDkuMjZjLjIxLDAsLjQxLS4xMi41MS0uM2w0LjA3LTcuNTJjLjA5LS4xNy4wOS0uMzgsMC0uNTVMMTUuMTUsMS44OWMtLjEtLjE5LS4zLS4zLS41MS0uM0g1LjM4WiIgb3BhY2l0eT0iLjE4IiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTguNjcsOS43MmwtNC4wNCw3LjQ3SDUuNEwxLjMzLDkuNjgsNS40LDIuMjFoOS4yMmw0LjA1LDcuNTFaTTE0Ljk5Ljk2SDUuMDNjLS4yMywwLS40NC4xMy0uNTUuMzNMLjA4LDkuMzljLS4xLjE5LS4xLjQxLDAsLjZsNC40LDguMTRjLjExLjIuMzIuMzMuNTUuMzNoOS45N2MuMjMsMCwuNDQtLjEzLjU1LS4zM2w0LjM4LTguMWMuMS0uMTkuMS0uNDEsMC0uNTlMMTUuNTQsMS4yOWMtLjExLS4yLS4zMi0uMzMtLjU1LS4zM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        },
        {
          "id": "star",
          "name": "Star",
          "key": "U",
          "use": "Draws live stars with adjustable points, radii, and corner rounding.",
          "description": "Five-pointed star",
          "prompt": "Add an editable five-point star and change the length of its inner points.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-star-outline-filled.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTAuMDMsMS41NmwyLjQ4LDUuOTMsNi44MS40NC01LjI0LDQuMzYsMS42Myw2LjU2LTUuNjUtMy42NC01LjgxLDMuNTUsMS43My02LjQzTC45Niw4LjA2bDYuNjItLjQxLDIuNDUtNi4wOVoiIG9wYWNpdHk9Ii4xOCIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLDIuNTZsMS43OCw0LjcxYy4xOS40OS42NS44MywxLjE3Ljg1bDUuMDMuMjQtMy45MywzLjE1Yy0uNDEuMzMtLjU5Ljg3LS40NSwxLjM4bDEuMzMsNC44Ni00LjIxLTIuNzZjLS4yMi0uMTQtLjQ3LS4yMi0uNzItLjIycy0uNTEuMDctLjcyLjIybC00LjIxLDIuNzYsMS4zMy00Ljg1Yy4xNC0uNTEtLjA0LTEuMDUtLjQ1LTEuMzhsLTMuOTMtMy4xNSw1LjAzLS4yNGMuNTMtLjAyLjk5LS4zNiwxLjE3LS44NWwxLjc4LTQuNzFaTTEwLC40N2MtLjE4LDAtLjM3LjEtLjQ0LjMxbC0yLjMyLDYuMTNjLS4wNC4xLS4xMy4xNy0uMjQuMTdsLTYuNTUuMzFjLS40NC4wMi0uNjIuNTctLjI3Ljg0bDUuMTEsNC4xYy4wOC4wNy4xMi4xOC4wOS4yOGwtMS43Myw2LjMyYy0uMDkuMzIuMTcuNi40Ni42LjA5LDAsLjE4LS4wMi4yNi0uMDhsNS40OC0zLjZzLjEtLjA0LjE1LS4wNC4xLjAxLjE1LjA0bDUuNDgsMy42Yy4wOC4wNS4xNy4wOC4yNi4wOC4yOSwwLC41NS0uMjguNDYtLjZsLTEuNzMtNi4zMmMtLjAzLS4xLDAtLjIyLjA5LS4yOGw1LjExLTQuMWMuMzQtLjI3LjE2LS44Mi0uMjctLjg0bC02LjU1LS4zMWMtLjExLDAtLjItLjA3LS4yNC0uMTdMMTAuNDQuNzdjLS4wOC0uMi0uMjYtLjMxLS40NC0uMzFaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "line",
          "name": "Line",
          "key": "U",
          "use": "Draws straight line shapes or paths with configurable stroke options.",
          "description": "Single diagonal line",
          "prompt": "Draw a straight vector rule beneath a headline.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-line.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTguOTIuMUwuMSwxOC45MmMtLjEzLjEzLS4xMy4zNSwwLC40OWwuNDkuNDljLjEzLjEzLjM1LjEzLjQ5LDBMMTkuOSwxLjA4Yy4xMy0uMTMuMTMtLjM1LDAtLjQ5bC0uNDktLjQ5Yy0uMTMtLjEzLS4zNS0uMTMtLjQ5LDBaIiBmaWxsPSIjZGVkZWRlIi8+PC9zdmc+PC9zdmc+"
        },
        {
          "id": "custom-shape",
          "name": "Custom Shape",
          "key": "U",
          "use": "Draws a vector shape chosen from the custom shape library.",
          "description": "An irregular custom shape",
          "prompt": "Place a saved leaf shape from the shape picker onto the artwork.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-custom-shape.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTIuNDQsMi4zOGMuNDcsMCwuODUuOTYuODksMi4yMi4wMy45Ni44NCwxLjcxLDEuOCwxLjY4LjA2LDAsLjExLDAsLjE3LS4wMS44LS4wNCwxLjU4LS4yMSwyLjMzLS41aC4wMmMuNDMuMDQuODQuMiwxLjE4LjQ2LjEzLjQuMjksMS4zMi0yLjEzLDIuMzYtLjIuMDgtLjQyLjE3LS42Ni4yNi0xLjIyLjQ1LTIuNTkuOTctMi44NywyLjIyLS4xNC43OC4xNSwxLjU3Ljc1LDIuMDkuMjEuMi40My4zOC42Ny41NS4xOS4xMy4zNy4yOC41My40NC0uMTYuNjQtLjQ4LDEuMjMtLjkzLDEuNzItLjQxLjU1LTEuMDMuOS0xLjcxLjk2LS42MS0uMDQtMS4xNC0uNDEtMS4zOS0uOTctLjA2LS4xLS4xMS0uMjEtLjE3LS4zMi0uNDctLjg4LTEuMTktMi4yMS0yLjc2LTIuMjEtLjQsMC0uNzkuMDgtMS4xNi4yMy0uOTUuMzYtMS43NiwxLTIuMzMsMS44My0uMjguNDQtLjY4Ljc5LTEuMTYuOTktLjEzLjA1LS4yNy4wNy0uNDIuMDctLjc3LS4wNC0xLjQ2LS40OS0xLjgxLTEuMTgtLjIyLS41Ni0uMzgtLjk3Ljc2LTIuNTguNTQtLjc0LDEuMi0xLjM4LDEuOTUtMS44OWguMDJjLjU5LS4zNywxLjA1LS45LDEuMzEtMS41NC4yNS0uOTcuMDItMi4wMS0uNjMtMi43OC0uMjktLjQ1LS40Ni0uNzQtLjQyLS45Ni4xMS0uNS4yMi0uNjMuOS0uNjMuMjUsMCwuNTMuMDIuODMuMDUuMzMuMDMuNjcuMDYsMS4wMi4wNi45OS4wNywxLjk5LS4xNiwyLjg1LS42Ni40MS0uMjkuNzktLjYzLDEuMTItMS4wMS4yMS0uMjUuNDYtLjQ4LjczLS42Ny4yMi0uMTYuNDctLjI2Ljc0LS4yOVoiIG9wYWNpdHk9Ii4xOCIgZmlsbD0iI2RlZGVkZSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEyLjQ3LDE3LjkzYy0xLjAxLS4wMy0xLjkyLS42Mi0yLjM2LTEuNTQtLjA2LS4xMS0uMTItLjIyLS4xOC0uMzMtLjQzLS44LS44Ny0xLjYyLTEuNzgtMS42Mi0uMjYsMC0uNTIuMDYtLjc2LjE1LS43Ni4yOS0xLjQuODEtMS44NSwxLjQ4LS40LjYtLjk3LDEuMDctMS42NCwxLjM0LS4yNi4xLS41My4xNS0uODEuMTQtMS4yMy0uMDUtMi4zMy0uNzctMi44NC0xLjg5LS40MS0xLjA0LS4zOC0xLjg0Ljg5LTMuNjQuNi0uODMsMS4zNS0xLjU2LDIuMi0yLjE0bC4wMy0uMDJjLjM5LS4yMy43MS0uNTcuOTEtLjk4LjEzLS42Ni0uMDYtMS4zMy0uNTEtMS44My0uNDMtLjUtLjY0LTEuMTUtLjU2LTEuODEuMTMtLjk2LDEuMDEtMS42MywxLjk3LTEuNWgwYy4zLDAsLjYxLjAzLjkyLjA1LjMxLjAyLjYyLjA1LjkzLjA1Ljc4LjA2LDEuNTYtLjExLDIuMjUtLjQ4LjM0LS4yNC42NC0uNTIuOTEtLjgzLjI4LS4zMy42LS42MS45NS0uODYuMzktLjI3Ljg2LS40MywxLjMzLS40NSwxLjE4LDAsMS45NCwxLjI3LDIsMy4zMS4wMS4zOS4zLjU4Ljg2LjU4LjY4LS4wNSwxLjM1LS4yLDEuOTgtLjQ0LjEyLS4wNC4yNC0uMDYuMzYtLjA1Ljg4LDAsMS43MS40NCwyLjIxLDEuMTYuNTEsMS41My0uNCwyLjgxLTIuNzIsMy44LS4yMS4wOS0uNDUuMTgtLjcuMjctLjk1LjM2LTIuMDMuNzYtMi4xOCwxLjQyLS4wNC40MS4xNC44MS40NiwxLjA3LjE2LjE2LjM0LjMuNTMuNDMuNDMuMzIuODcuNjQuOTYsMS4xLjE3Ljg0LS43LDIuMTItMS4xOCwyLjY4LS42MS44LTEuNTUsMS4yOS0yLjU1LDEuMzRaTTguMTUsMTMuMzNjMS41OCwwLDIuMjksMS4zMywyLjc2LDIuMjEuMDcuMTIuMTIuMjIuMTguMzIuMjUuNTUuNzguOTIsMS4zOS45Ny42OC0uMDYsMS4zLS40MSwxLjcxLS45NS40NS0uNDguNzctMS4wOC45My0xLjcyLS4xNi0uMTctLjM0LS4zMi0uNTMtLjQ0LS4yNC0uMTYtLjQ2LS4zNS0uNjctLjU1LS42LS41MS0uODktMS4zMS0uNzUtMi4wOS4yOC0xLjI1LDEuNjYtMS43NiwyLjg3LTIuMjIuMjItLjA4LjQ2LS4xNy42Ny0uMjYsMi41My0xLjA4LDIuMjItMi4wNCwyLjEzLTIuMzYtLjM0LS4yNy0uNzUtLjQzLTEuMTgtLjQ2aC0uMDJjLS43NS4yOS0xLjUzLjQ2LTIuMzMuNS0uOTUuMTMtMS44My0uNTUtMS45NS0xLjUsMC0uMDYtLjAxLS4xMS0uMDEtLjE3LS4wNC0xLjI3LS40Mi0yLjIyLS44OS0yLjIyLS4yNy4wMi0uNTMuMTItLjc1LjI4LS4yNy4xOS0uNTEuNDItLjcyLjY3LS4zMy4zOC0uNzEuNzItMS4xMiwxLjAxLS44Ny41LTEuODYuNzMtMi44Ni42Ni0uMzUsMC0uNjktLjAzLTEuMDItLjA2aC0uMDFjLS4yOS0uMDItLjU3LS4wNS0uODEtLjA1LS42OCwwLS43OC4xMy0uOS42My0uMDUuMjEuMTIuNS40MS45Ni42NS43Ny44OCwxLjguNjMsMi43OC0uMjcuNjMtLjcyLDEuMTctMS4zMSwxLjUzbC0uMDIuMDJjLS43Ni41MS0xLjQyLDEuMTUtMS45NSwxLjg5LTEuMTQsMS42MS0uOTgsMi4wMi0uNzYsMi41Ny4zNS42OSwxLjA0LDEuMTQsMS44MSwxLjE4LjE0LDAsLjI4LS4wMi40Mi0uMDcuNDgtLjIuODgtLjU1LDEuMTYtLjk5LjU3LS44MywxLjM5LTEuNDcsMi4zMy0xLjgzLjM3LS4xNS43Ni0uMjIsMS4xNi0uMjNaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "hand",
      "slot": 19,
      "children": [
        {
          "id": "hand",
          "name": "Hand",
          "key": "H",
          "use": "Pans the document view without moving layers or pixels.",
          "description": "An open hand",
          "prompt": "At high magnification, move the view to another corner of the photograph.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-pan.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTguMDIsNi4wNmwtMS4wMiw0Ljk3Yy0uMjYtLjI1LTEuNDQtLjU5LTEuNDQtLjhsLS4wMy04LjI1Yy4wMi0uNTMtLjM5LS45Ny0uOTItLjk5cy0uOTcuMzktLjk5LjkyYzAsLjAyLDAsLjA1LDAsLjA3bC4wMyw3LjQycy0xLjk0LS4xLTEuOTQtLjEyVi45OWMuMDItLjUzLS4zOS0uOTctLjkyLS45OS0uNTMtLjAyLS45Ny4zOS0uOTkuOTIsMCwuMDIsMCwuMDUsMCwuMDdsLjAyLDguNDNjLS42NywwLTEuMzQuMTUtMS45My40N1YyLjk3Yy4wNS0uNTMtLjM1LS45OS0uODgtMS4wNC0uNTMtLjA1LS45OS4zNS0xLjA0Ljg4LDAsLjA1LDAsLjExLDAsLjE2djljLS4wNy4zOC0uMjEuNzMtLjQyLDEuMDVsLTMuMTYtMy40OWMtLjMyLS41Ny0xLjA0LS43Ny0xLjYxLS40Ni0uMDEsMC0uMDMuMDItLjA0LjAyLS40NC4xOS0uNjMuNzEtLjQ0LDEuMTQuMDQuMS4xMS4xOS4xOS4yNywwLDAsMS42NSwyLjE2LDMuOTUsNS43NCwyLjI1LDMuNTEsNC41NCwzLjc0LDYuNzYsMy43NCw2LjgyLDAsNy4zMy02LjU1LDcuMzMtNi41NWwxLjIyLTYuODljLjA4LS41NC0uMDUtMS4xLS42Ni0xLjI1LS41OC0uMTYtLjkxLjIxLTEuMDcuNzVaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz48L3N2Zz4="
        },
        {
          "id": "rotate-view",
          "name": "Rotate View",
          "key": "R",
          "use": "Rotates the viewing angle of the canvas while preserving the image orientation.",
          "description": "Hand with a curved rotation arrow",
          "prompt": "Turn the canvas view to a comfortable drawing angle.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-rotate-view.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTUuMTUsMi4wNmMtMS4zLTEuMTEtMi45Mi0xLjc2LTQuNjItMS44NkM3LjgyLjIsNC4zNCwyLjEzLDMuNTMsNC42OGwuNzIuMDljLjY4LTIuMjgsMy43NC0zLjc4LDYuMzQtMy44LDEuNTIuMjIsMi45Ni44Miw0LjE3LDEuNzdsLTEuMDIsMS41NWMtLjE3LjI3LS4wNi40OC4yNi40OGg1LjY4Yy4zMSwwLC40MS0uMi4yMS0uNDVsLTIuOTMtMy42Yy0uMTQtLjItLjQyLS4yNS0uNjItLjEtLjA0LjAzLS4wOC4wNi0uMS4xbC0xLjEsMS4zM1oiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMC43NiwxMC45N2wtLjYyLDIuOThjLS4xNS0uMTUtLjg3LS4zNS0uODctLjQ4bC0uMDItNC45NWMwLS4zMi0uMjYtLjU4LS41OC0uNThzLS41OC4yNi0uNTguNThsLjAyLDQuNDVzLTEuMTgtLjA2LTEuMTgtLjA3di00Ljk3Yy4wMy0uMzItLjIxLS42LS41My0uNjMtLjMyLS4wMy0uNi4yMS0uNjMuNTMsMCwuMDMsMCwuMDYsMCwuMDl2NS4wNmMtLjQsMC0uOC4wOS0xLjE2LjI4di00LjE1Yy4wMy0uMzItLjIxLS42LS41My0uNjItLjMyLS4wMy0uNi4yMS0uNjIuNTMsMCwuMDMsMCwuMDYsMCwuMXY1LjRjLS4wNC4yMy0uMTMuNDQtLjI1LjYzbC0xLjkxLTIuMDljLS4xOS0uMzUtLjYzLS40Ny0uOTgtLjI3aC0uMDJjLS4yNi4xMy0uMzguNDMtLjI3LjY5LjAzLjA2LjA3LjEyLjExLjE3LjcsMS4zNiwxLjUsMi42NywyLjM5LDMuOTIuODQsMS40NSwyLjQyLDIuMzEsNC4wOSwyLjI0LDIuMjkuMDgsNC4yNC0xLjY1LDQuNDMtMy45M2wuNzQtNC42Yy4wNS0uMzItLjAzLS42Ni0uNC0uNzUtLjM1LS4xLS41NS4xMy0uNjUuNDVaIiBmaWxsPSIjZGVkZWRlIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOS43NSwzLjM0bC0yLjM5LDIuNDdjLjcyLDAsLjc0LjkyLjc2LDEuNS4yOS0uNDUuMjktLjY1LDEuMTQtLjY1LDEuMDQsMCwxLjIsMS42MywxLjIsMi45LjM3LS4zMS44Mi0uNTEsMS4yOS0uNi40Ny4xNC44NC41Ljk5Ljk3LjIyLDEuOC4xOCwzLjYyLS4xMiw1LjQtLjI4Ljk5LS42NSwxLjk1LTEuMTIsMi44NmwuNDYuNDgsNi40Mi02LjczTDkuNzUsMy4zNFoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "zoom",
      "slot": 20,
      "children": [
        {
          "id": "zoom",
          "name": "Zoom",
          "key": "Z",
          "use": "Changes document magnification.",
          "description": "Magnifying glass",
          "prompt": "Increase magnification to inspect a fine edge without resizing the image.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ps-desktop-magnification.svg",
          "artQuality": "Adobe Photoshop tool glyph",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iI2RlZGVkZSIgc3Ryb2tlPSJub25lIj48cGF0aCBkPSJNMTguODUsMTkuOTljLS40MS0uMDMtLjgxLS4xOC0xLjEzLS40NGwtNS43Ny01LjczYy0zLjQzLDIuNDEtOC4xNywxLjU3LTEwLjU4LTEuODZDLTEuMDMsOC41My0uMiwzLjc5LDMuMjQsMS4zOCw2LjY3LTEuMDIsMTEuNDEtLjE5LDEzLjgxLDMuMjVjMS44NiwyLjY1LDEuODMsNi4xOC0uMDYsOC44LDEuMjgsMS4yNywzLjQ1LDMuMzgsNC43NCw0LjY0bC4wMy4wMmMuNTkuNTguOTguOTYsMS4wNCwxLjAxLjI2LjM1Ljc5LDEuMjMuMSwxLjkyLS4yMS4yMi0uNS4zNC0uOC4zNFpNNy42MywxLjQzYy0zLjQyLjA1LTYuMTUsMi44Ni02LjEsNi4yNy4wNSwzLjM1LDIuNzUsNi4wNSw2LjEsNi4xLDEuMjYsMCwyLjQ5LS4zOCwzLjUzLTEuMS41NC0uNDQsMS4wMy0uOTMsMS40OC0xLjQ2Ljc2LTEuMDUsMS4xOC0yLjMxLDEuMTctMy42MSwwLTMuNDItMi43Ni02LjE5LTYuMTgtNi4xOVoiIGZpbGw9IiNkZWRlZGUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPjwvc3ZnPg=="
        }
      ]
    }
  ]
});
