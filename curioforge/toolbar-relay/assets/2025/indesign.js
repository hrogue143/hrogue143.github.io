'use strict';
registerToolbar("indesign", {
  "name": "InDesign",
  "badge": "Id",
  "cols": 1,
  "version": "InDesign 2025 (20.x)",
  "preset": "Tools panel · English (US), single column",
  "note": "InDesign 2025 (20.x), English (US), single-column Tools panel. Each flyout starts with its default tool, including Color Theme. Fill and stroke, formatting target, view options, and screen modes are controls. East Asian composition tools belong to regional editions.",
  "sources": [
    {
      "title": "Adobe InDesign 2025 release (20.0)",
      "url": "https://community.adobe.com/questions-671/indesign-max-2025-generative-expand-export-id-docs-to-adobe-express-mathml-support-and-more-892271"
    },
    {
      "title": "InDesign 2025 Tools panel and shortcuts · visual cross-check",
      "url": "https://trainingonsite.com/useful-resources/adobe-indesign/indesign-2025-resources.html"
    },
    {
      "title": "Adobe InDesign toolbox and tool galleries",
      "url": "https://helpx.adobe.com/content/dam/help/en/pdf/indesign_reference.pdf#page=76"
    },
    {
      "title": "Adobe InDesign keyboard shortcuts",
      "url": "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/keyboard-shortcuts.html"
    },
    {
      "title": "Adobe desktop tool artwork",
      "url": "https://helpx.adobe.com/etc/clientlibs/helpx-icons/icons/css/icons.css"
    },
    {
      "title": "Adobe workspace overview and Tools panel",
      "url": "https://helpx.adobe.com/indesign/desktop/get-started/settings-and-preferences/create-and-manage-workspaces.html"
    },
    {
      "title": "Adobe Content Collector and Content Placer",
      "url": "https://helpx.adobe.com/content/dam/help/en/pdf/indesign_reference.pdf#page=173"
    },
    {
      "title": "Adobe Press · InDesign Tools panel artwork",
      "url": "https://api.pageplace.de/preview/DT0400.9780138264017_A49452116/preview-9780138264017_A49452116.pdf#page=24"
    }
  ],
  "groups": [
    {
      "parent": "selection",
      "slot": 0,
      "children": [
        {
          "id": "selection",
          "name": "Selection",
          "key": "V",
          "use": "Selects and moves a frame together with its content.",
          "description": "Dark pointer arrow with a light outline.",
          "prompt": "Move a whole frame and its contents together.",
          "alternateKeys": [
            "Escape"
          ],
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-selection.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPHBhdGggZD0iTTQuMzUsMEM0LjE5LDAsNC4wNi4xMyw0LjA2LjN2MTkuNDFjMCwuMTYuMTMuMy4zLjMuMDgsMCwuMTUtLjAzLjIxLS4wOWw1LjczLTUuNzRoNy43Yy4xNiwwLC4zLS4xMy4zLS4zLDAtLjA4LS4wMy0uMTUtLjA5LS4yMUw0LjU2LjA5QzQuNTEuMDMsNC40MywwLDQuMzUsMFoiIGZpbGw9IiMxNzE3MTciLz48cGF0aCBkPSJNNS4yNCwyLjM0bDEwLjY2LDEwLjY2aC01LjkybC00Ljc0LDQuNzRWMi4zNFpNNC4zNSwwQzQuMTksMCw0LjA2LjEzLDQuMDYuM3YxOS40MWMwLC4xNi4xMy4zLjMuMy4wOCwwLC4xNS0uMDMuMjEtLjA5bDUuNzMtNS43NGg3LjdjLjE2LDAsLjMtLjEzLjMtLjMsMC0uMDgtLjAzLS4xNS0uMDktLjIxTDQuNTYuMDlDNC41MS4wMyw0LjQzLDAsNC4zNSwwWiIgc3R5bGU9ImZpbGw6ICNlZGVkZWQ7IGZpbGwtcnVsZTogZXZlbm9kZDsiLz4KPC9zdmc+"
        }
      ]
    },
    {
      "parent": "direct-selection",
      "slot": 1,
      "children": [
        {
          "id": "direct-selection",
          "name": "Direct Selection",
          "key": "A",
          "use": "Selects individual anchor points or the content inside a frame.",
          "description": "Solid light pointer arrow.",
          "prompt": "Drag one anchor point to reshape a frame.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-direct-selection-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0zLjE4LDBDMy4xMSwwLDMuMDMuMDMsMi45Ny4wOWMtLjA2LjA2LS4wOS4xMy0uMDkuMjF2MTkuNDFjMCwuMDguMDMuMTUuMDkuMjEuMDYuMDYuMTMuMDkuMjEuMDkuMDQsMCwuMDgsMCwuMTEtLjAyLjA0LS4wMS4wNy0uMDQuMDktLjA2bDUuNzMtNS43NGg3LjdjLjA2LDAsLjEyLS4wMi4xNi0uMDVzLjA5LS4wOC4xMS0uMTNjLjAyLS4wNS4wMy0uMTEuMDItLjE3LS4wMS0uMDYtLjA0LS4xMS0uMDgtLjE1TDMuMzkuMDlzLS4wNi0uMDUtLjEtLjA2QzMuMjYsMCwzLjIyLDAsMy4xOCwwWiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7IiBzdHJva2U9IiMyMjIyMjIiIHN0cm9rZS13aWR0aD0iLjUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "page",
      "slot": 2,
      "children": [
        {
          "id": "page",
          "name": "Page",
          "key": "Shift+P",
          "use": "Selects a page so its size or position can be changed independently.",
          "description": "Dog-eared page outline with a small pointer.",
          "prompt": "Resize one page to make a foldout in the spread.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-page-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGcgaWQ9Imljb25zIj4KICAgIDxwYXRoIGQ9Ik05LjU5LDEuOTJsNC40OSw0LjQ5aC00LjQ5VjEuOTJaTTEwLjg3LDE2LjY2SDEuOVYxLjI4aDYuNDF2NS43N2MwLC4zNS4yOS42NC42NC42NGg1Ljc3djIuMDhsMS4yOCwxLjI4di00LjEyYzAtLjE3LS4wNy0uMzMtLjE5LS40NUw5LjUzLjE5Yy0uMTItLjEyLS4yOC0uMTktLjQ1LS4xOUgxLjI2Yy0uMzUsMC0uNjQuMjktLjY0LjY0djE2LjY2YzAsLjM1LjI5LjY0LjY0LjY0aDkuNjF2LTEuMjhaIiBzdHlsZT0iZmlsbDogI2VkZWRlZDsgZmlsbC1ydWxlOiBldmVub2RkOyIvPgogICAgPHBhdGggZD0iTTEyLjE1LDkuNzR2OS45NGMwLC4xOC4xNC4zMi4zMi4zMi4wOSwwLC4xOC0uMDQuMjQtLjFsMi45Ni0zLjI0aDMuNGMuMTgsMCwuMzItLjE0LjMyLS4zMiwwLS4wOC0uMDMtLjE3LS4wOS0uMjNsLTYuNi02LjZjLS4xMy0uMTMtLjMzLS4xMy0uNDUsMC0uMDYuMDYtLjA5LjE0LS4wOS4yM1oiIHN0eWxlPSJmaWxsOiAjZWRlZGVkOyBmaWxsLXJ1bGU6IGV2ZW5vZGQ7Ii8+CiAgPC9nPgo8L3N2Zz4="
        }
      ]
    },
    {
      "parent": "gap",
      "slot": 3,
      "children": [
        {
          "id": "gap",
          "name": "Gap",
          "key": "U",
          "use": "Adjusts the space between neighboring frames.",
          "description": "Opposing horizontal arrowheads between vertical bars.",
          "prompt": "Slide the gutter between adjacent frames while keeping its width.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-gap-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0yLjE5LDEuODhILjMxYy0uMTcsMC0uMzEuMTQtLjMxLjMxdjE1LjYyYzAsLjE3LjE0LjMxLjMxLjMxaDEuODdjLjE3LDAsLjMxLS4xNC4zMS0uMzFWMi4xOWMwLS4xNy0uMTQtLjMxLS4zMS0uMzFaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyIvPjxwYXRoIGQ9Ik0xOS42OSwxLjg4aC0xLjg3Yy0uMTcsMC0uMzEuMTQtLjMxLjMxdjE1LjYyYzAsLjE3LjE0LjMxLjMxLjMxaDEuODdjLjE3LDAsLjMxLS4xNC4zMS0uMzFWMi4xOWMwLS4xNy0uMTQtLjMxLS4zMS0uMzFaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyIvPjxwYXRoIGQ9Ik03LjUsMTAuNjJoNXYzYzAsLjE3LjE0LjMxLjMxLjMxLjA4LDAsLjE2LS4wMy4yMi0uMDlsMy44NC0zLjg0LTMuODQtMy44NGMtLjEyLS4xMi0uMzItLjEyLS40NCwwLS4wNi4wNi0uMDkuMTQtLjA5LjIydjNoLTV2LTNjMC0uMTctLjE0LS4zMS0uMzEtLjMxLS4wOCwwLS4xNi4wMy0uMjIuMDlsLTMuODQsMy44NCwzLjg0LDMuODRjLjEyLjEyLjMyLjEyLjQ0LDAsLjA2LS4wNi4wOS0uMTQuMDktLjIydi0zWiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "content-collector",
      "slot": 4,
      "children": [
        {
          "id": "content-collector",
          "name": "Content Collector",
          "key": "B",
          "use": "Collects page items into the Content Conveyor for reuse.",
          "description": "A tray of small squares with an arrow pointing in from above.",
          "prompt": "Collect a logo into the Content Conveyor for reuse.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/pdf/indesign_reference.pdf#page=173",
          "artQuality": "Adobe Content Conveyor glyph, extracted from its reference and tinted for a dark panel",
          "art": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAWElEQVR42rWRUQ7AIAhDW8P9b8oZ2C9RWQrL+BEMpQ+luyNFACCEWJson7KQnSFrq29iSYjJjujsaKmRomNUjpigRoF63I8dTXxRdlCr/D9UvqFa9+M/oz6UDhbmJaPZrQAAAABJRU5ErkJggg=="
        },
        {
          "id": "content-placer",
          "name": "Content Placer",
          "key": "B",
          "use": "Places a collected item from the Content Conveyor into a layout.",
          "description": "A tray of small squares with an arrow pointing out to the upper right.",
          "prompt": "Place the next saved logo from the Content Conveyor on the second page.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/pdf/indesign_reference.pdf#page=173",
          "artQuality": "Adobe Content Conveyor glyph, extracted from its reference and tinted for a dark panel",
          "art": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAVElEQVR42s1SOQ4AIAijhv//lDfUlRiPooudgKRQCogIE8AhRzMNGAsqkTdEzia3CxIUIlY7euoK0RhWzLGTOUwKVrE9TfTNPqg8wMdSffePlXPI6GbwFeu3OCslAAAAAElFTkSuQmCC"
        }
      ]
    },
    {
      "parent": "type",
      "slot": 5,
      "children": [
        {
          "id": "type",
          "name": "Type",
          "key": "T",
          "use": "Creates a text frame and edits the characters it contains.",
          "description": "Capital T with serifs.",
          "prompt": "Drag out a column on a newsletter page and begin typing the article into it.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-type.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPHBhdGggZD0iTS43MSwwQy4zMiwwLDAsLjMyLDAsLjcxdjQuMjljMCwuMzkuMzIuNzEuNzEuNzFoMS40M2MuMzksMCwuNzEtLjMyLjcxLS43MXYtMi4xNGg1LjcxdjE0LjI5aC0yLjE0Yy0uMzksMC0uNzEuMzItLjcxLjcxdjEuNDNjMCwuMzkuMzIuNzEuNzEuNzFoNy4xNGMuMzksMCwuNzEtLjMyLjcxLS43MXYtMS40M2MwLS4zOS0uMzItLjcxLS43MS0uNzFoLTIuMTRWMi44Nmg1LjcxdjIuMTRjMCwuMzkuMzIuNzEuNzEuNzFoMS40M2MuMzksMCwuNzEtLjMyLjcxLS43MVYuNzFjMC0uMzktLjMyLS43MS0uNzEtLjcxSC43MVoiIHN0eWxlPSJmaWxsOiAjZWRlZGVkOyIvPgo8L3N2Zz4="
        },
        {
          "id": "type-on-a-path",
          "name": "Type on a Path",
          "key": "Shift+T",
          "use": "Sets editable lettering along an existing open or closed path.",
          "description": "A tilted capital T on a curved line.",
          "prompt": "The circular badge already has an outline. Make its school name follow the top arc.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-type-on-path.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS45Miw2LjkzYy4xMS4xMS4xMS4yOCwwLC4zOWwtMS41MywxLjUzYy0uMTEuMTEtLjI4LjExLS4zOSwwbC0uMzktLjM5Yy0uMTEtLjExLS4xMS0uMjgsMC0uMzlsLjk0LS45NC0xLjU3LTEuNTctNS41MSw1LjUxLjU5LjU5Yy4xMS4xMS4xMS4yOCwwLC4zOWwtLjM5LjM5Yy0uMTEuMTEtLjI4LjExLS4zOSwwbC0yLjc2LTIuNzZjLS4xMS0uMTEtLjExLS4yOCwwLS4zOWwuMzktLjM5Yy4xMS0uMTEuMjgtLjExLjM5LDBsLjU5LjU5LDUuNTEtNS41MS0xLjU3LTEuNTctLjkyLjkzYy0uMTEuMTEtLjI4LjExLS4zOSwwbC0uMzktLjM5Yy0uMTEtLjExLS4xMS0uMjgsMC0uMzlsMS41Mi0xLjUyYy4xMS0uMTEuMjgtLjExLjM5LDBsNS45LDUuOVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xNy4zLDE1LjcyaC0xLjE2Yy4zMS44Ni0uMTQsMS44Mi0xLDIuMTMtLjYxLjIyLTEuMjkuMDYtMS43NC0uNC0uNTgtLjU4LTguNTYtOC44Mi04LjY0LTguOTEtMS4wOS0xLjA5LTIuODUtMS4wOS0zLjk0LDAtLjY2LjY2LS45NSwxLjYtLjc2LDIuNTJoMS4xNmMtLjEzLS4zOC0uMTMtLjc5LDAtMS4xNi4wOC0uMjIuMjEtLjQxLjM4LS41OC42NS0uNjUsMS43MS0uNjUsMi4zNiwwLDAsMCwwLDAsMCwwLC41OC41OCw4LjU2LDguODIsOC42NCw4LjkxLDEuMDksMS4wOSwyLjg1LDEuMDksMy45NCwwLC42Ni0uNjYuOTQtMS42Ljc2LTIuNTFaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L3N2Zz4="
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "line",
      "slot": 6,
      "children": [
        {
          "id": "line",
          "name": "Line",
          "key": "\\",
          "use": "Draws a straight line between two endpoints.",
          "description": "A single diagonal stroke.",
          "prompt": "Drag between two points to draw a straight rule.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-line.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPHJlY3QgeD0iLTMuMzciIHk9IjkuMDMiIHdpZHRoPSIyNi43NSIgaGVpZ2h0PSIxLjk0IiByeD0iLjUiIHJ5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQuMTQgMTApIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDogI2VkZWRlZDsiLz4KPC9zdmc+"
        }
      ]
    },
    {
      "parent": "pen",
      "slot": 7,
      "children": [
        {
          "id": "pen",
          "name": "Pen",
          "key": "P",
          "use": "Draws paths by placing anchors and dragging direction handles.",
          "description": "Angled fountain-pen nib.",
          "prompt": "Place anchor points to draw a custom frame outline.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-pen-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS44LDUuNUwxNC40Ny4xN2MtLjEzLS4xMy0uMy0uMi0uNDgtLjJzLS4zNS4wNy0uNDguMmwtMi4zNiwyLjM2Yy0uMS4xMS0uMTcuMjQtLjE5LjM5cy4wMi4zLjA5LjQybDUuMzQsNS4zNGgwcy4xMi4xMS4xMi4xMWMuMTMuMTMuMy4yLjQ4LjJzLjM1LS4wNy40OC0uMmwyLjMyLTIuMzJjLjA2LS4wNi4xMS0uMTQuMTUtLjIyLjAzLS4wOC4wNS0uMTcuMDUtLjI2LDAtLjA5LS4wMi0uMTgtLjA1LS4yNi0uMDMtLjA4LS4wOC0uMTYtLjE1LS4yMloiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik05Ljg3LDQuMzFsLTQuOTksMi4zYy0uMjkuMTMtLjUyLjM3LS42NC42N0wuMDUsMTcuMzdjLS4wNS4xMi0uMDYuMjQtLjA0LjM3LjAyLjEyLjA4LjI0LjE3LjMybC4zMy4zMyw1LjE3LTUuMTdjLS4wMS0uMDUtLjAyLS4xMS0uMDItLjE2LDAtLjI1LjA3LS41LjIxLS43LjE0LS4yMS4zNC0uMzcuNTctLjQ3LjIzLS4xLjQ5LS4xMi43My0uMDcuMjUuMDUuNDcuMTcuNjUuMzUuMTguMTguMy40LjM1LjY1LjA1LjI1LjAyLjUtLjA3LjczLS4xLjIzLS4yNi40My0uNDcuNTctLjIxLjE0LS40NS4yMS0uNy4yMS0uMDYsMC0uMTItLjAxLS4xNy0uMDNsLTUuMTYsNS4xNi4zOC4zOGMuMDkuMDkuMi4xNS4zMi4xNy4xMi4wMi4yNS4wMS4zNy0uMDRsMTAuMDktNC4xOGMuMjktLjEyLjUzLS4zNS42Ny0uNjRsMi4zLTQuOTktNS44NS01Ljg1WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        },
        {
          "id": "add-anchor-point",
          "name": "Add Anchor Point",
          "key": "=",
          "use": "Inserts a new anchor on an existing path segment.",
          "description": "A pen nib accompanied by a plus sign.",
          "prompt": "Add a new editable point halfway along one edge of a graphic frame.",
          "alternateKeys": [
            "+"
          ],
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-add-anchor-point.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xMi40OCw1LjcxbC0zLjk5LDEuODRjLS4yMi4xLS4zOS4yOC0uNDkuNTFsLTMuMTgsNy42OGMtLjA0LjA5LS4wNS4xOS0uMDMuMjguMDIuMDkuMDYuMTguMTMuMjVsLjMyLjMyLDMuODgtMy44OGMtLjA2LS4yMS0uMDUtLjQzLjAzLS42My4wOC0uMi4yMy0uMzcuNDEtLjQ4LjE5LS4xMS40LS4xNS42Mi0uMTMuMjIuMDMuNDIuMTIuNTcuMjguMTUuMTUuMjUuMzUuMjguNTcuMDMuMjEtLjAyLjQzLS4xMi42Mi0uMTEuMTktLjI4LjMzLS40OC40Mi0uMi4wOC0uNDIuMS0uNjMuMDRsLTMuODgsMy44OC4zNS4zNWMuMDcuMDcuMTUuMTEuMjUuMTMuMDkuMDIuMTksMCwuMjgtLjAzbDcuNjgtMy4xOGMuMjItLjA5LjQxLS4yNy41MS0uNDlsMS44NC0zLjk5LTQuMzUtNC4zNFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xOS44NSw2LjcxbC00LjA2LTQuMDZjLS4xLS4xLS4yMy0uMTUtLjM2LS4xNXMtLjI3LjA1LS4zNi4xNWwtMS43OSwxLjc5Yy0uMDguMDgtLjEzLjE5LS4xNC4zcy4wMS4yMy4wNy4zMmw0LjA2LDQuMDZoMHMuMDkuMDguMDkuMDhjLjEuMS4yMy4xNS4zNi4xNXMuMjctLjA1LjM2LS4xNWwxLjc3LTEuNzdzLjA5LS4xLjExLS4xN2MuMDMtLjA2LjA0LS4xMy4wNC0uMiwwLS4wNy0uMDEtLjEzLS4wNC0uMi0uMDMtLjA2LS4wNi0uMTItLjExLS4xN1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik03LjI0LDUuMTNoLTIuNDF2LTIuNDFjMC0uMTMtLjA1LS4yNS0uMTQtLjM0LS4wOS0uMDktLjIxLS4xNC0uMzQtLjE0aC0uOTdjLS4xMywwLS4yNS4wNS0uMzQuMTQtLjA5LjA5LS4xNC4yMS0uMTQuMzR2Mi40MUguNDhjLS4xMywwLS4yNS4wNS0uMzQuMTRDLjA1LDUuMzcsMCw1LjQ5LDAsNS42MnYuOTdDMCw2LjcxLjA1LDYuODMuMTQsNi45MmMuMDkuMDkuMjEuMTQuMzQuMTRoMi40MXYyLjQxYzAsLjEzLjA1LjI1LjE0LjM0LjA5LjA5LjIxLjE0LjM0LjE0aC45N2MuMTMsMCwuMjUtLjA1LjM0LS4xNC4wOS0uMDkuMTQtLjIxLjE0LS4zNHYtMi40MWgyLjQxYy4xMywwLC4yNS0uMDUuMzQtLjE0LjA5LS4wOS4xNC0uMjEuMTQtLjM0di0uOTdjMC0uMTMtLjA1LS4yNS0uMTQtLjM0LS4wOS0uMDktLjIxLS4xNC0uMzQtLjE0WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        },
        {
          "id": "delete-anchor-point",
          "name": "Delete Anchor Point",
          "key": "-",
          "use": "Removes an anchor while keeping the path connected.",
          "description": "A pen nib accompanied by a minus sign.",
          "prompt": "Simplify the silhouette of a graphic frame by removing one redundant anchor.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-delete-anchor-point.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xMi40OCw1LjU4bC0zLjk5LDEuODRjLS4yMi4xLS4zOS4yOC0uNDkuNTFsLTMuMTgsNy42OGMtLjA0LjA5LS4wNS4xOS0uMDMuMjguMDIuMDkuMDYuMTguMTMuMjVsLjMyLjMyLDMuODgtMy44OGMtLjA2LS4yMS0uMDUtLjQzLjAzLS42My4wOC0uMi4yMy0uMzcuNDEtLjQ4LjE5LS4xMS40LS4xNS42Mi0uMTMuMjIuMDMuNDIuMTIuNTcuMjguMTUuMTUuMjUuMzUuMjguNTcuMDMuMjEtLjAyLjQzLS4xMi42Mi0uMTEuMTktLjI4LjMzLS40OC40Mi0uMi4wOC0uNDIuMS0uNjMuMDRsLTMuODgsMy44OC4zNS4zNWMuMDcuMDcuMTUuMTEuMjUuMTMuMDkuMDIuMTksMCwuMjgtLjAzbDcuNjgtMy4xOGMuMjItLjA5LjQxLS4yNy41MS0uNDlsMS44NC0zLjk5LTQuMzUtNC4zNFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xOS44NSw2LjU4bC00LjA2LTQuMDZjLS4xLS4xLS4yMy0uMTUtLjM2LS4xNXMtLjI3LjA1LS4zNi4xNWwtMS43OSwxLjc5Yy0uMDguMDgtLjEzLjE5LS4xNC4zcy4wMS4yMy4wNy4zMmw0LjA2LDQuMDZoMHMuMDkuMDguMDkuMDhjLjEuMS4yMy4xNS4zNi4xNXMuMjctLjA1LjM2LS4xNWwxLjc3LTEuNzdzLjA5LS4xLjExLS4xN2MuMDMtLjA2LjA0LS4xMy4wNC0uMiwwLS4wNy0uMDEtLjEzLS4wNC0uMi0uMDMtLjA2LS4wNi0uMTItLjExLS4xN1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik03LjI0LDUuMDFILjQ4Yy0uMjcsMC0uNDguMjItLjQ4LjQ4di45N2MwLC4yNy4yMi40OC40OC40OGg2Ljc2Yy4yNywwLC40OC0uMjIuNDgtLjQ4di0uOTdjMC0uMjctLjIyLS40OC0uNDgtLjQ4WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsiLz48L3N2Zz4="
        },
        {
          "id": "convert-direction-point",
          "name": "Convert Direction Point",
          "key": "Shift+C",
          "use": "Changes a corner point to a smooth point or turns a smooth point into a corner.",
          "description": "Two straight segments join at a sharp corner.",
          "prompt": "Turn the sharp corner of a curved callout into a smooth point by dragging out its direction handles.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-convert-anchor.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xNy4xNiwxNC4zN3MuMDUtLjA2LjA3LS4xYy4wMi0uMDQuMDItLjA4LjAyLS4xMnMwLS4wOC0uMDItLjEyYy0uMDItLjA0LS4wNC0uMDctLjA3LS4xTDMuMjguMDlzLS4wNi0uMDUtLjEtLjA3QzMuMTQsMCwzLjEsMCwzLjA2LDAsMi45OCwwLDIuOS4wMywyLjg0LjA5Yy0uMDYuMDYtLjA5LjE0LS4wOS4yMnYxOS4zN2MwLC4wOC4wMy4xNi4wOS4yMi4wNi4wNi4xNC4wOS4yMi4wOWguNjNjLjA4LDAsLjE2LS4wMy4yMi0uMDkuMDYtLjA2LjA5LS4xNC4wOS0uMjJWMi40N2wxMi4zLDEyLjNjLjA2LjA2LjE0LjA5LjIyLjA5cy4xNi0uMDMuMjItLjA5bC40Mi0uNFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "pencil",
      "slot": 8,
      "children": [
        {
          "id": "pencil",
          "name": "Pencil",
          "key": "N",
          "use": "Draws or reshapes paths freehand.",
          "description": "Diagonal pencil with its sharpened tip at the lower left.",
          "prompt": "Drag freehand to sketch a path on the page.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-pencil.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xMS41NSwzLjcyTDEuOSwxMy4zNmMtLjA3LjA3LS4xMy4xNi0uMTYuMjZMMCwxOS40N2MwLC4yOC4yMi41LjQ5LjUzLjAxLDAsLjAzLDAsLjA0LDAsLjE3LS4wNCw0Ljk0LTEuNDcsNS44NC0xLjc0LjEtLjAzLjE5LS4wOC4yNi0uMTZsOS42NS05LjY1LTQuNzQtNC43M1pNNS44NywxNy4wOWMtMS4zNi40MS0zLjA1LjkyLTQuMjIsMS4yN2wxLjI2LTQuMjIsMi45NiwyLjk1WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PHBhdGggZD0iTTE5Ljc4LDMuODRMMTYuMTYuMjJDMTYuMDEuMDgsMTUuODIsMCwxNS42MSwwaC0uMDJjLS4yMiwwLS40My4xLS41OC4yNWwtMi41NywyLjU3LDQuNzMsNC43MywyLjU3LTIuNTdjLjE1LS4xNS4yNC0uMzUuMjUtLjU1LjAyLS4yMi0uMDYtLjQ0LS4yMi0uNTlaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L3N2Zz4="
        },
        {
          "id": "smooth",
          "name": "Smooth",
          "key": "",
          "use": "Reduces bumps and excess anchor points along a drawn path.",
          "description": "Diagonal pencil with alternating curved stripes.",
          "prompt": "Your pencil-drawn flourish has a bumpy edge. Brush along that part to even it out.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-smooth-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS43OCwzLjg0TDE2LjE2LjIyQzE2LjAxLjA4LDE1LjgyLDAsMTUuNjIsMGgtLjAyYy0uMjIsMC0uNDMuMS0uNTguMjVsLS42My42M2MtLjA0LDEuMzQuMSw1LjEsMi43OSw2LjY4bDIuNTctMi41N2MuMTUtLjE1LjI0LS4zNS4yNS0uNTUuMDItLjIyLS4wNi0uNDQtLjIyLS41OVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik05LjE0LDYuMTJsLTIuMjksMi4yOWMtLjA0LDEuMzQuMSw1LjEsMi43OSw2LjY4bDIuNjctMi42N2MtMi4zNS0xLjU4LTMuMDEtNC4zNi0zLjE2LTYuM1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xMi45MSwyLjM2bC0yLjI5LDIuMjljLS4wNCwxLjM0LjEsNS4xLDIuNzksNi42OGwyLjY3LTIuNjdjLTIuMzUtMS41OC0zLjAxLTQuMzYtMy4xNi02LjNaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48cGF0aCBkPSJNNS4zOCw5Ljg5bC0zLjQ3LDMuNDdjLS4wNy4wNy0uMTMuMTYtLjE2LjI2TDAsMTkuNDdjMCwuMjguMjIuNS40OS41My4wMSwwLC4wMywwLC4wNCwwLC4xNy0uMDQsNC45NC0xLjQ3LDUuODQtMS43NC4xLS4wMy4xOS0uMDguMjYtLjE2bDEuOS0xLjljLTIuMzUtMS41OC0zLjAxLTQuMzYtMy4xNi02LjNaTTEuNjQsMTguMzZsMS4yNi00LjIyLDIuOTYsMi45NWMtMS4zNi40MS0zLjA1LjkyLTQuMjIsMS4yN1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvc3ZnPg=="
        },
        {
          "id": "erase",
          "name": "Erase",
          "key": "",
          "use": "Removes the section of a selected path that you drag over.",
          "description": "Diagonal pencil with its eraser at the lower left.",
          "prompt": "Rub out a short section of a freehand divider without deleting the entire path.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-erase.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0uMjIsMTYuMTZsMy42MiwzLjYyYy4xNC4xNC4zNC4yMi41NC4yMmguMDJjLjIyLDAsLjQzLS4xLjU4LS4yNWwyLjQ0LTIuNDQtNC43My00LjczTC4yNiwxNS4wMWMtLjE1LjE1LS4yNC4zNS0uMjUuNTUtLjAyLjIyLjA2LjQ0LjIyLjU5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PHBhdGggZD0iTTguNSwxNi4yNGw5LjYtOS42Yy4wNy0uMDcuMTMtLjE2LjE2LS4yNmwxLjc0LTUuODRjMC0uMjgtLjIyLS41LS40OS0uNTMtLjAxLDAtLjAzLDAtLjA0LDAtLjE3LjA0LTQuOTQsMS40Ny01Ljg0LDEuNzQtLjEuMDMtLjE5LjA4LS4yNi4xNkwzLjc2LDExLjVsNC43Myw0LjczWk0xOC4zNiwxLjY0bC0xLjI2LDQuMjItMi45Ni0yLjk1YzEuMzYtLjQxLDMuMDUtLjkyLDQuMjItMS4yN1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "rectangle-frame",
      "slot": 9,
      "children": [
        {
          "id": "rectangle-frame",
          "name": "Rectangle Frame",
          "key": "F",
          "use": "Draws an empty four-sided graphics frame ready to receive an image.",
          "description": "A rectangular frame crossed by diagonals.",
          "prompt": "Reserve a wide rectangular photo opening for the team picture before the photographer sends the file.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-rectangle-frame-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5jbHMtMSB7CiAgICAgICAgZmlsbDogI2VkZWRlZDsKICAgICAgICBmaWxsLXJ1bGU6IGV2ZW5vZGQ7CiAgICAgICAgc3Ryb2tlLXdpZHRoOiAwcHg7CiAgICAgIH0KICAgIDwvc3R5bGU+CiAgPC9kZWZzPgogIDxnIGlkPSJpY29ucyI+CiAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0wLDEuODh2MTYuMjVjMCwuMzUuMjguNjIuNjIuNjJoMTguNzVjLjM1LDAsLjYyLS4yOC42Mi0uNjJWMS44OGMwLS4zNS0uMjgtLjYyLS42Mi0uNjJILjYyYy0uMzUsMC0uNjIuMjgtLjYyLjYyWk0xNy42NCwyLjVsLTcuNjQsNi42NkwyLjM2LDIuNWgxNS4yN1pNMS4yNSwzLjI1bDcuNzUsNi43NS03Ljc1LDYuNzVWMy4yNVpNMi4zNiwxNy41bDcuNjMtNi42Niw3LjY0LDYuNjZIMi4zNlpNMTguNzUsMTYuNzdsLTcuNzYtNi43Nyw3Ljc2LTYuNzd2MTMuNTRaIi8+CiAgPC9nPgo8L3N2Zz4="
        },
        {
          "id": "ellipse-frame",
          "name": "Ellipse Frame",
          "key": "",
          "use": "Draws a circular or oval placeholder for a graphic.",
          "description": "An oval frame crossed by diagonals.",
          "prompt": "Reserve a round opening for a student portrait in a yearbook spread.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-ellipse-frame-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5jbHMtMSB7CiAgICAgICAgZmlsbDogI2VkZWRlZDsKICAgICAgICBmaWxsLXJ1bGU6IGV2ZW5vZGQ7CiAgICAgICAgc3Ryb2tlLXdpZHRoOiAwcHg7CiAgICAgIH0KICAgIDwvc3R5bGU+CiAgPC9kZWZzPgogIDxnIGlkPSJpY29ucyI+CiAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xMCwyLjI2QzQuNDgsMi4yNiwwLDUuNzMsMCwxMHM0LjQ4LDcuNzQsMTAsNy43NCwxMC0zLjQ2LDEwLTcuNzRTMTUuNTIsMi4yNiwxMCwyLjI2Wk0xNS40Myw0LjY0bC01LjQ0LDQuNjEtNS40MS00LjYyYzEuNjYtLjkxLDMuNTItMS4zOSw1LjQxLTEuMzcsMS45LS4wMiwzLjc3LjQ2LDUuNDMsMS4zOGgwWk0xLDEwYy4wNy0xLjg5LDEuMDItMy42NCwyLjU4LTQuNzJsNS41Myw0LjcyLTUuNTYsNC42OWMtMS41NC0xLjA4LTIuNDktMi44Mi0yLjU1LTQuNjlaTTQuNTUsMTUuMzVsNS40NC00LjYsNS40NSw0LjZjLTEuNjcuOTMtMy41NCwxLjQtNS40NSwxLjM5LTEuOTEuMDItMy43OC0uNDYtNS40NS0xLjM5aDBaTTE2LjQ0LDE0LjdsLTUuNTYtNC43LDUuNTUtNC43MWMxLjU1LDEuMDgsMi41LDIuODIsMi41Nyw0LjcxLS4wNywxLjg4LTEuMDEsMy42Mi0yLjU2LDQuN2gwWiIvPgogIDwvZz4KPC9zdmc+"
        },
        {
          "id": "polygon-frame",
          "name": "Polygon Frame",
          "key": "",
          "use": "Draws a many-sided placeholder that can hold a placed graphic.",
          "description": "A six-sided frame crossed by diagonals.",
          "prompt": "Create an empty six-sided window that will crop a photo for the science spread.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-polygon-frame-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiBkYXRhLW5hbWU9IkxheWVyIDEiIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5jbHMtMSB7CiAgICAgICAgZmlsbDogI2VkZWRlZDsKICAgICAgICBmaWxsLXJ1bGU6IGV2ZW5vZGQ7CiAgICAgICAgc3Ryb2tlLXdpZHRoOiAwcHg7CiAgICAgIH0KICAgIDwvc3R5bGU+CiAgPC9kZWZzPgogIDxnIGlkPSJpY29ucyI+CiAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xOS45Miw5LjcyTDE1LjM0LDEuOTdjLS4xMS0uMjEtLjMzLS4zNC0uNTctLjM0SDUuMjVjLS4yNCwwLS40NS4xMy0uNTYuMzRMLjA4LDkuNjhjLS4xLjE5LS4xLjQyLDAsLjYybDQuNjEsNy43M2MuMTEuMjEuMzMuMzQuNTcuMzRoOS41M2MuMjQsMCwuNDUtLjEzLjU3LS4zNGw0LjU4LTcuN2MuMS0uMTkuMS0uNDIsMC0uNjFaTTE0LjQ1LDIuODNsLjI5LjUyLTQuNzQsNS43N0w1LjI4LDMuMzdsLjMtLjUzaDguODdaTTQuNjUsNC40OWw0LjU4LDUuNTgtNC41Myw1LjUyLTMuNDItNS42LDMuMzgtNS41Wk01LjU4LDE3LjE3bC0uMjYtLjQ2LDQuNjgtNS43LDQuNjksNS43Mi0uMjUuNDRINS41OFpNMTUuMzIsMTUuNmwtNC41NS01LjU0LDQuNTgtNS41OCwzLjM3LDUuNTQtMy40MSw1LjU4WiIvPgogIDwvZz4KPC9zdmc+"
        }
      ]
    },
    {
      "parent": "rectangle",
      "slot": 10,
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "M",
          "use": "Draws a four-sided shape with a fill and stroke.",
          "description": "A rectangular shape with a light interior tint.",
          "prompt": "Draw a solid rectangular color bar behind the folio at the bottom of the page.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-rectangle-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0wLDEuODh2MTYuMjVjMCwuMzUuMjguNjIuNjIuNjJoMTguNzVjLjM1LDAsLjYyLS4yOC42Mi0uNjJWMS44OGMwLS4zNS0uMjgtLjYyLS42Mi0uNjJILjYyYy0uMzUsMC0uNjIuMjgtLjYyLjYyWk0xOC43NSwxNy41SDEuMjVWMi41aDE3LjV2MTVaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48cGF0aCBkPSJNMTguNzUsMTcuNUgxLjI1VjIuNWgxNy41djE1WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgb3BhY2l0eTouMTU7Ii8+PC9zdmc+"
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "L",
          "use": "Draws a circle or oval as a shape.",
          "description": "An oval shape with a light interior tint.",
          "prompt": "Draw the solid circular dot that marks a stop on a printed campus map.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-ellipse-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xMCwzLjI2YzQuOTYsMCw5LDMuMDIsOSw2Ljc0cy00LjA0LDYuNzQtOSw2Ljc0UzEsMTMuNzIsMSwxMCw1LjA0LDMuMjYsMTAsMy4yNlpNMTAsMi4yNkM0LjQ4LDIuMjYsMCw1LjczLDAsMTBzNC40OCw3Ljc0LDEwLDcuNzQsMTAtMy40NiwxMC03Ljc0UzE1LjUyLDIuMjYsMTAsMi4yNloiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xMCwzLjI2YzQuOTYsMCw5LDMuMDIsOSw2Ljc0cy00LjA0LDYuNzQtOSw2Ljc0UzEsMTMuNzIsMSwxMCw1LjA0LDMuMjYsMTAsMy4yNloiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IG9wYWNpdHk6LjE1OyIvPjwvc3ZnPg=="
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "",
          "use": "Draws a shape with a chosen number of sides and optional star inset.",
          "description": "A six-sided shape with a light interior tint.",
          "prompt": "Make a five-point star from a shape by setting its number of sides and star inset.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-polygon-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS45Miw5LjcyTDE1LjM0LDEuOTdjLS4xMS0uMjEtLjMzLS4zNC0uNTctLjM0SDUuMjVjLS4yNCwwLS40NS4xMy0uNTYuMzRMLjA4LDkuNjhjLS4xLjE5LS4xLjQyLDAsLjYybDQuNiw3LjczYy4xMS4yMS4zMy4zNC41Ny4zNGg5LjUzYy4yNCwwLC40NS0uMTMuNTctLjM0bDQuNTgtNy43Yy4xLS4xOS4xLS40MiwwLS42MVpNMTQuNDUsMTcuMTdINS41OEwxLjI3LDkuOTksNS41NywyLjgzaDguODdsNC4yOCw3LjE5LTQuMjgsNy4xNFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xNC40NSwxNy4xN0g1LjU4TDEuMjcsOS45OSw1LjU3LDIuODNoOC44N2w0LjI4LDcuMTktNC4yOCw3LjE0WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgb3BhY2l0eTouMTU7Ii8+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "scissors",
      "slot": 11,
      "children": [
        {
          "id": "scissors",
          "name": "Scissors",
          "key": "C",
          "use": "Splits an existing path at the point you click.",
          "description": "Open scissors, with the finger holes on the right.",
          "prompt": "Click a point on a path to split it.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-segment-cut.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xNi41NywxMi4zNnMuMDEtLjAxLjAxLS4wMmMtLjgyLDAtMS42Mi0uMjItMi4zMy0uNjItLjcxLS40LTEuMzEtLjk3LTEuNzQtMS42NywwLS4wMi0uMDMtLjAzLS4wNC0uMDQuMDEtLjAyLjAzLS4wMy4wNC0uMDQuNDMtLjY5LDEuMDMtMS4yNywxLjc0LTEuNjcuNzEtLjQsMS41MS0uNjEsMi4zMy0uNjIsMCwwLDAtLjAxLS4wMS0uMDIuNzkuMDEsMS41NS0uMjUsMi4xNy0uNzQuNjEtLjQ5LDEuMDQtMS4xOCwxLjE5LTEuOTYuMTYtLjc3LjA0LTEuNTctLjMzLTIuMjdzLS45OC0xLjIzLTEuNzEtMS41M2MtLjczLS4yOS0xLjU0LS4zMy0yLjI5LS4wOC0uNzUuMjQtMS4zOS43My0xLjgxLDEuNC0uNDIuNjYtLjYsMS40Ni0uNSwyLjI0LjEuNzguNDcsMS41LDEuMDUsMi4wNGwtMy42OCwxLjk2LTcuMTgtMy44MmMtLjMzLS4xOC0uNzEtLjI3LTEuMDgtLjI3LS4zOCwwLS43NS4xLTEuMDguMjhMMCw1LjY0bDguMjIsNC4zOEwwLDE0LjM5bDEuMzEuNzFjLjMzLjE4LjcuMjgsMS4wOC4yOC4zOCwwLC43NS0uMDksMS4wOC0uMjdsNy4xOC0zLjgyLDMuNjgsMS45NmMtLjU3LjU0LS45NCwxLjI1LTEuMDQsMi4wM3MuMDgsMS41Ni41LDIuMjJjLjQyLjY2LDEuMDYsMS4xNSwxLjgxLDEuMzkuNzUuMjQsMS41NS4yMSwyLjI4LS4wOS43My0uMjksMS4zMy0uODMsMS43LTEuNTIuMzctLjY5LjQ5LTEuNDkuMzMtMi4yNi0uMTYtLjc3LS41OC0xLjQ2LTEuMTktMS45NS0uNjEtLjQ5LTEuMzctLjc1LTIuMTYtLjc0Wk0xNi43OCwyLjA5Yy40NC4wMy44Ni4xOSwxLjIxLjQ3LjM1LjI3LjYxLjY0Ljc1LDEuMDYuMTQuNDIuMTUuODcuMDMsMS4zLS4xMi40My0uMzYuODEtLjY5LDEuMXMtLjc1LjQ3LTEuMTkuNTNjLS40NC4wNi0uODktLjAyLTEuMjgtLjIyLS40LS4yLS43Mi0uNTEtLjk0LS44OS0uMjItLjM5LS4zMi0uODMtLjI5LTEuMjcuMDItLjI5LjEtLjU4LjIzLS44NC4xMy0uMjYuMzEtLjUuNTQtLjY5cy40OC0uMzQuNzYtLjQzLjU3LS4xMy44Ny0uMTFaTTE2Ljc4LDE3Ljk0Yy0uNDQuMDMtLjg4LS4wNy0xLjI3LS4yOS0uMzktLjIyLS43LS41NS0uODktLjk0LS4yLS40LS4yNy0uODQtLjIyLTEuMjguMDYtLjQ0LjI0LS44NS41My0xLjE5LjI5LS4zMy42Ny0uNTgsMS4xLS42OXMuODgtLjExLDEuMy4wMy43OS40LDEuMDYuNzVjLjI3LjM1LjQzLjc3LjQ3LDEuMjEuMDQuNTktLjE1LDEuMTgtLjU0LDEuNjMtLjM5LjQ1LS45NC43My0xLjUzLjc3aDBaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L3N2Zz4="
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "free-transform",
      "slot": 12,
      "children": [
        {
          "id": "free-transform",
          "name": "Free Transform",
          "key": "E",
          "use": "Combines resizing, rotation and skewing in one tool.",
          "description": "A pointer next to a bounding box with square handles.",
          "prompt": "Resize a sticker and then turn it slightly with the same tool still selected.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-free-transform-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGlkPSJwb2ludGVyX2NvcHlfMiIgZD0iTTAsMi4wM3YxMy45NWMwLC4xNS4xMi4yNi4yNi4yNi4wNywwLC4xNC0uMDMuMTktLjA4bDQuMjktNC4yNiw1LjE1LjAyYy4xNSwwLC4yNi0uMTIuMjYtLjI2LDAtLjA3LS4wMy0uMTQtLjA4LS4xOUwuNDUsMS44NGMtLjEtLjEtLjI3LS4xLS4zNywwLS4wNS4wNS0uMDguMTItLjA4LjE5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PHBhdGggZD0iTTIwLDUuNnYtMS41OGMwLS4yOS0uMjQtLjUzLS41My0uNTNoLTEuNTh2MS4wNWgtNC4yMXYtMS4wNWgtMi4xMXYxLjA1aC00LjIxdi0xLjA1aC0xLjU4Yy0uMjksMC0uNTMuMjQtLjUzLjUzdjEuNThoMS4wNXYuNDNsMS4wNSwxLjA1di0xLjQ4aDEwLjUzdjEwLjUzSDcuMzd2LTMuMTZoLTEuMDV2My4xNmgtMS4wNXYxLjU4YzAsLjI5LjI0LjUzLjUzLjUzaDEuNTh2LTEuMDVoNC4yMXYxLjA1aDIuMTF2LTEuMDVoNC4yMXYxLjA1aDEuNThjLjI5LDAsLjUzLS4yNC41My0uNTN2LTEuNThoLTEuMDV2LTQuMjFoMS4wNXYtMi4xMWgtMS4wNXYtNC4yMWgxLjA1WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        },
        {
          "id": "rotate",
          "name": "Rotate",
          "key": "R",
          "use": "Turns a selection around a reference point.",
          "description": "A curved arrow continuing into a dotted arc.",
          "prompt": "Pick the dedicated tool for turning a page decoration around a chosen pivot.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-rotate-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xNS4zLDE4LjI3Yy4zOCwwLC42OS0uMzEuNjktLjY5cy0uMzEtLjY5LS42OS0uNjktLjY5LjMxLS42OS42OS4zMS42OS42OS42OVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7Ii8+PHBhdGggZD0iTTE3LjU0LDE1Ljg2Yy4zOCwwLC42OS0uMzEuNjktLjY5cy0uMzEtLjY5LS42OS0uNjktLjY5LjMxLS42OS42OS4zMS42OS42OS42OVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7Ii8+PHBhdGggZD0iTTEyLjMzLDE5LjdjLjM4LDAsLjY5LS4zMS42OS0uNjlzLS4zMS0uNjktLjY5LS42OS0uNjkuMzEtLjY5LjY5LjMxLjY5LjY5LjY5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsiLz48cGF0aCBkPSJNOS4wOSwyMGMuMzgsMCwuNjktLjMxLjY5LS42OXMtLjMxLS42OS0uNjktLjY5LS42OS4zMS0uNjkuNjkuMzEuNjkuNjkuNjlaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyIvPjxwYXRoIGQ9Ik01LjkyLDE5LjE3Yy4zOCwwLC42OS0uMzEuNjktLjY5cy0uMzEtLjY5LS42OS0uNjktLjY5LjMxLS42OS42OS4zMS42OS42OS42OVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7Ii8+PHBhdGggZD0iTTMuMjEsMTcuMjhjLjM4LDAsLjY5LS4zMS42OS0uNjlzLS4zMS0uNjktLjY5LS42OS0uNjkuMzEtLjY5LjY5LjMxLjY5LjY5LjY5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsiLz48cGF0aCBkPSJNMS4zOSwxNC42NmMuMzgsMCwuNjktLjMxLjY5LS42OXMtLjMxLS42OS0uNjktLjY5LS42OS4zMS0uNjkuNjkuMzEuNjkuNjkuNjlaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyIvPjxwYXRoIGQ9Ik05Ljg0LDBjLTIuNjQsMC01LjE3LDEuMDQtNy4wMywyLjkxTC42NywxLjQzcy0uMTEtLjA1LS4xNy0uMDVjLS4wNiwwLS4xMi4wMS0uMTcuMDQtLjA1LjAzLS4wOS4wNy0uMTIuMTMtLjAzLjA1LS4wNC4xMS0uMDMuMTdsLjY2LDYuMzgsNi4xOC0xLjY3Yy4wNi0uMDIuMTEtLjA1LjE1LS4wOS4wNC0uMDQuMDctLjEuMDgtLjE2LjAxLS4wNiwwLS4xMi0uMDItLjE3LS4wMi0uMDUtLjA2LS4xLS4xMS0uMTRsLTIuMDktMS40NGMxLjUzLTEuMjYsMy40NS0xLjk1LDUuNDMtMS45NCw0LjQ4LDAsOC4xMiwzLjQsOC4xMiw3LjU0di4wMmMwLC42My0uMDgsMS4yNi0uMjIsMS44OC0uMDIuMDgtLjAzLjE3LS4wMi4yNi4wMS4wOS4wNC4xNy4wOC4yNC4wNC4wNy4xLjE0LjE4LjE5LjA3LjA1LjE1LjA4LjI0LjEuMDkuMDIuMTcuMDIuMjYsMCwuMDgtLjAyLjE3LS4wNS4yNC0uMTEuMDctLjA1LjEzLS4xMi4xNy0uMTkuMDQtLjA3LjA3LS4xNi4wOC0uMjQuMzMtMS40Ni4zMy0yLjk4LS4wMS00LjQ0LS4zNC0xLjQ2LTEtMi44Mi0xLjkzLTMuOTktLjk0LTEuMTctMi4xMi0yLjExLTMuNDctMi43NkMxMi44Mi4zNCwxMS4zNCwwLDkuODQsMFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvc3ZnPg=="
        },
        {
          "id": "scale",
          "name": "Scale",
          "key": "S",
          "use": "Resizes a selection relative to a reference point.",
          "description": "Two overlapping squares and a diagonal arrow.",
          "prompt": "Use the dedicated sizing tool to enlarge an illustration to 150 percent around its lower-left corner.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-scale-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS40NCwxLjExSDVjLS4zMSwwLS41Ni4yNS0uNTYuNTZ2Ny4yMkguNTZjLS4zMSwwLS41Ni4yNS0uNTYuNTZ2OC44OWMwLC4zMS4yNS41Ni41Ni41NmgxMGMuMzEsMCwuNTYtLjI1LjU2LS41NnYtMy44OWg4LjMzYy4zMSwwLC41Ni0uMjUuNTYtLjU2VjEuNjdjMC0uMzEtLjI1LS41Ni0uNTYtLjU2Wk0xMCwxNy43OEgxLjExdi03Ljc4aDMuMzN2My44OWMwLC4zMS4yNS41Ni41Ni41Nmg1djMuMzNaTTEwLDEzLjMzaC00LjQ0di0zLjMzaDQuNDR2My4zM1pNMTguODksMTMuMzNoLTcuNzh2LTMuODljMC0uMzEtLjI1LS41Ni0uNTYtLjU2aC01VjIuMjJoMTMuMzN2MTEuMTFaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48cGF0aCBpZD0iYXJyb3dfZmlsbCIgZD0iTTEyLjQ5LDcuODNsMi44NS0yLjg1LTEuMS0xLjFjLS4xMS0uMTEtLjExLS4yOCwwLS4zOS4wNS0uMDUuMTItLjA4LjItLjA4aDMuMjZ2My4yNmMwLC4xNS0uMTIuMjgtLjI4LjI4LS4wNywwLS4xNC0uMDMtLjItLjA4bC0xLjEtMS4xLTIuODUsMi44NWMtLjExLjExLS4yOC4xMS0uMzksMGwtLjM5LS4zOWMtLjExLS4xMS0uMTEtLjI4LDAtLjM5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        },
        {
          "id": "shear",
          "name": "Shear",
          "key": "O",
          "use": "Slants a selection along an axis.",
          "description": "An upright rectangle beside a leaning shape and an arrow.",
          "prompt": "Choose the dedicated skewing tool to lean a rectangular label sideways into a parallelogram.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-shear-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGlkPSJhcnJvd19maWxsIiBkPSJNMy44MiwyLjE0aDYuNzZWLjVjMC0uMTYuMTMtLjI5LjI5LS4yOS4wOCwwLC4xNS4wMy4yMS4wOWwyLjQ0LDIuNDQtMi40NCwyLjQ0Yy0uMTEuMTItLjMuMTItLjQyLDAtLjA2LS4wNi0uMDktLjEzLS4wOS0uMjF2LTEuNjRIMy44MmMtLjE2LDAtLjI5LS4xMy0uMjktLjI5di0uNTljMC0uMTYuMTMtLjI5LjI5LS4yOVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xOS40MSw2Ljg1aC04LjA0Yy0uMjEsMC0uNDEuMTEtLjUxLjNsLTIuNjMsNC40MXYtNC4xMmMwLS4zMi0uMjYtLjU5LS41OS0uNTlILjU5Yy0uMzIsMC0uNTkuMjYtLjU5LjU5djExLjc2YzAsLjMyLjI2LjU5LjU5LjU5aDExLjhjLjIxLDAsLjQtLjExLjUxLS4yOWw3LjAzLTExLjc2Yy4xNy0uMjguMDgtLjY0LS4yLS44MS0uMDktLjA1LS4yLS4wOC0uMy0uMDhaTTEuMTgsOC4wM2g1Ljg4djUuNDhsLTMuMDMsNS4xMUgxLjE4di0xMC41OVoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "gradient-swatch",
      "slot": 13,
      "children": [
        {
          "id": "gradient-swatch",
          "name": "Gradient Swatch",
          "key": "G",
          "use": "Changes a gradient’s direction and extent across a selected object.",
          "description": "A square swatch shaded from dark to light.",
          "prompt": "Drag across a frame to set a gradient’s direction.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-gradient-swatch-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBpZD0iTGF5ZXJfMSIgdmlld0JveD0iMCAwIDIwIDIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImxpbmVhci1ncmFkaWVudCIgeDE9Ii0yMDIuNTciIHkxPSItNjA5MC4yOCIgeDI9Ii0xODUuNDMiIHkyPSItNjA5MC4yOCIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgyMDQgLTYwODAuMjgpIHNjYWxlKDEgLTEpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMjkyOTI5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmFmYWZhIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTE5LjI5LDBILjcxYy0uMzksMC0uNzEuMzItLjcxLjcxdjE4LjU3YzAsLjM5LjMyLjcxLjcxLjcxaDE4LjU3Yy4zOSwwLC43MS0uMzIuNzEtLjcxVi43MWMwLS4zOS0uMzItLjcxLS43MS0uNzFaTTE4LjU3LDE4LjU3SDEuNDNWMS40M2gxNy4xNHYxNy4xNFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxwYXRoIGQ9Ik0xOC41NywxLjQzSDEuNDN2MTcuMTRoMTcuMTRWMS40M1oiIHN0eWxlPSJmaWxsOnVybCgjbGluZWFyLWdyYWRpZW50KTsiLz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "gradient-feather",
      "slot": 14,
      "children": [
        {
          "id": "gradient-feather",
          "name": "Gradient Feather",
          "key": "Shift+G",
          "use": "Applies a directional transition from opaque to transparent.",
          "description": "A square fading into a checkerboard.",
          "prompt": "Fade a photo to transparent along the direction you drag.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-gradient-feather.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOC43NSwyLjVIMS4yNXYxNWgxNy41VjIuNVoiIHN0eWxlPSJmaWxsOiNmZmY7IGlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi41OyIvPjxwYXRoIGQ9Ik01LDIuNUgxLjI1djMuNzVoMy43NXYtMy43NVoiIHN0eWxlPSJmaWxsOiMyMjI7IGlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi4xODsiLz48cGF0aCBkPSJNOC43NSw2LjI1aC0zLjc1djMuNzVoMy43NXYtMy43NVoiIHN0eWxlPSJmaWxsOiMyMjI7IGlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi4xODsiLz48cGF0aCBkPSJNMTYuMjUsNi4yNWgtMy43NXYzLjc1aDMuNzV2LTMuNzVaIiBzdHlsZT0iZmlsbDojMjIyOyBpc29sYXRpb246aXNvbGF0ZTsgb3BhY2l0eTouMTg7Ii8+PHBhdGggZD0iTTEyLjUsMTBoLTMuNzV2My43NWgzLjc1di0zLjc1WiIgc3R5bGU9ImZpbGw6IzIyMjsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE4OyIvPjxwYXRoIGQ9Ik01LDEwSDEuMjV2My43NWgzLjc1di0zLjc1WiIgc3R5bGU9ImZpbGw6IzIyMjsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE4OyIvPjxwYXRoIGQ9Ik04Ljc1LDEzLjc1aC0zLjc1djMuNzVoMy43NXYtMy43NVoiIHN0eWxlPSJmaWxsOiMyMjI7IGlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi4xODsiLz48cGF0aCBkPSJNMTYuMjUsMTMuNzVoLTMuNzV2My43NWgzLjc1di0zLjc1WiIgc3R5bGU9ImZpbGw6IzIyMjsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE4OyIvPjxwYXRoIGQ9Ik0xMi41LDIuNWgtMy43NXYzLjc1aDMuNzV2LTMuNzVaIiBzdHlsZT0iZmlsbDojMjIyOyBpc29sYXRpb246aXNvbGF0ZTsgb3BhY2l0eTouMTg7Ii8+PHBhdGggZD0iTTE4Ljc1LDIuNWgtMi41djMuNzVoMi41di0zLjc1WiIgc3R5bGU9ImZpbGw6IzIyMjsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE4OyIvPjxwYXRoIGQ9Ik0xOC43NSwxMGgtMi41djMuNzVoMi41di0zLjc1WiIgc3R5bGU9ImZpbGw6IzIyMjsgaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE4OyIvPjxwYXRoIGQ9Ik0wLDEuODh2MTYuMjVjMCwuMTcuMDcuMzIuMTguNDQuMTIuMTIuMjguMTguNDQuMThoMTguNzVjLjE3LDAsLjMyLS4wNy40NC0uMTguMTItLjEyLjE4LS4yOC4xOC0uNDRWMS44OGMwLS4xNy0uMDctLjMyLS4xOC0uNDQtLjEyLS4xMi0uMjgtLjE4LS40NC0uMThILjYyYy0uMTcsMC0uMzIuMDctLjQ0LjE4LS4xMi4xMi0uMTguMjgtLjE4LjQ0Wk0xOC43NSwxNy41SDEuMjVWMi41aDE3LjV2MTVaIiBzdHlsZT0iZmlsbDojMjIyOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48cGF0aCBkPSJNMTguNzUsMTYuMjVIMS4yNXYxLjI1aDE3LjV2LTEuMjVaIiBzdHlsZT0iaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjY7Ii8+PHBhdGggZD0iTTE4Ljc1LDE1SDEuMjV2MS4yNWgxNy41di0xLjI1WiIgc3R5bGU9Imlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi41MzsiLz48cGF0aCBkPSJNMTguNzUsMTMuNzVIMS4yNXYxLjI1aDE3LjV2LTEuMjVaIiBzdHlsZT0iaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjQ3OyIvPjxwYXRoIGQ9Ik0xOC43NSwxMi41SDEuMjV2MS4yNWgxNy41di0xLjI1WiIgc3R5bGU9Imlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi40MTsiLz48cGF0aCBkPSJNMTguNzUsMTEuMjVIMS4yNXYxLjI1aDE3LjV2LTEuMjVaIiBzdHlsZT0iaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjM1OyIvPjxwYXRoIGQ9Ik0xOC43NSwxMEgxLjI1djEuMjVoMTcuNXYtMS4yNVoiIHN0eWxlPSJpc29sYXRpb246aXNvbGF0ZTsgb3BhY2l0eTouMjk7Ii8+PHBhdGggZD0iTTE4Ljc1LDYuMjVIMS4yNXYxLjI1aDE3LjV2LTEuMjVaIiBzdHlsZT0iaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjA5OyIvPjxwYXRoIGQ9Ik0xOC43NSw3LjVIMS4yNXYxLjI1aDE3LjV2LTEuMjVaIiBzdHlsZT0iaXNvbGF0aW9uOmlzb2xhdGU7IG9wYWNpdHk6LjE2OyIvPjxwYXRoIGQ9Ik0xOC43NSw4Ljc1SDEuMjV2MS4yNWgxNy41di0xLjI1WiIgc3R5bGU9Imlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi4yMzsiLz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "note",
      "slot": 15,
      "children": [
        {
          "id": "note",
          "name": "Note",
          "key": "",
          "use": "Inserts an editorial note at a text location.",
          "description": "A lined note with a folded lower-right corner.",
          "prompt": "Attach an editorial note at a point in the story.",
          "artSource": "https://api.pageplace.de/preview/DT0400.9780138264017_A49452116/preview-9780138264017_A49452116.pdf#page=24",
          "artQuality": "Adobe toolbar screenshot, isolated from its surrounding panel",
          "art": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAYAAAAfSC3RAAABUUlEQVR42k3SvWpUURQF4C/XG/ODk0nCFBEhjY1CAiEWIgGfIiCYzgcw4APY+QJCipSCjZWFpJVAIBDEwgcYsEihkQGHaMxkcoc06+C9cNjnnHv2WmuvvacGg8EqHmCIu7hAB5cYYzb7EbpYwGGNl1kT/ErSLTSoMI9rXOF2QPbqMDVB7iTKg0lAqrCP0MOdOojT6OMDPuc8xj+cB2wbOyllWPv/LWETa0m8bv0bYyUkM4Wxidx5PE2c5H66JfsiSWOMaixm9fERn5K4EJAf+IkXeBUlTducHh5hI6iXYSxO9vAnBirmlB5tJlaR2ORxNyZNRW63DtocTvE+rn7HE7wO0y6+hWgWByVRULfwODUt4V6Y3mIf6zjBWZ0GjyLvYUtqGbMh7uM5fuMNvlRYTp2dmHEVV0tLuljFVzzDQTHnKBKq1pQUw/7G4T7e4bhMxA3oul6/ltWH4AAAAABJRU5ErkJggg=="
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "color-theme",
      "slot": 16,
      "children": [
        {
          "id": "color-theme",
          "name": "Color Theme",
          "key": "Shift+I",
          "use": "Samples colors from artwork to generate a five-color theme.",
          "description": "An eyedropper accompanied by a strip of color samples.",
          "prompt": "Build a coordinated five-color swatch theme by sampling the cover photograph.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-color-theme.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxnIGlkPSJpY29ucyI+PHBhdGggZD0iTTE1LjcyLDcuOWwtLjc3LS43NywyLjQ3LTIuNDdjLjc3LS43Ny43Ny0yLjAxLDAtMi43N2wtLjMxLS4zMWMtLjc3LS43Ny0yLjAxLS43Ny0yLjc3LDBsLTIuNDcsMi40Ny0uNzctLjc3Yy0uMjEtLjIxLS41Ni0uMjEtLjc3LDBsLTEuODMsMS44M2MtLjIxLjIxLS4yMS41NiwwLC43N2wuMzkuMzktNS41Myw1LjUzYy0uNDMuNDMtLjc0Ljk4LS44NywxLjU4di4wNmMtLjEyLjM1LS4zNi42NS0uNjcuODQtLjM1LjE3LS42Ny4zOC0uOTUuNjRDLjI4LDE1LjQ2LS4wMywxNi4yMywwLDE3LjAzYy4wMy41MS4yNC45OS42LDEuMzYuNC4zOS45NC42MSwxLjUuNi43NSwwLDEuNDctLjMyLDEuOTktLjg1LjI1LS4yOS40Ny0uNjIuNjQtLjk3LjE4LS4zMS40OC0uNTQuODMtLjY0aC4wNmMuNi0uMTUsMS4xNC0uNDUsMS41OC0uODlsNS41My01LjUzLjM5LjM5Yy4yMS4yMS41Ni4yMS43NywwbDEuODMtMS44M2MuMjEtLjIxLjIxLS41NiwwLS43N1pNNi40MywxNC44N2MtLjI5LjI5LS42NS40OS0xLjA1LjU4aC0uMDZjLS42NC4xOC0xLjE5LjU5LTEuNTIsMS4xNi0uMDUuMDgtLjA5LjE2LS4xNC4yNC0uMDkuMTgtLjIuMzYtLjM0LjUxLS4yOC4yOC0uNjQuNDYtMS4wMy41Mi0uMzMuMDYtLjY4LS4wNC0uOTItLjI3LS4yMy0uMjUtLjMzLS41OS0uMjctLjkyLjA2LS4zOS4yNC0uNzUuNTItMS4wMy4yLS4xNy40Mi0uMzEuNjUtLjQybC4wNS0uMDNoMGMuNTktLjM0LDEuMDItLjksMS4yLTEuNTV2LS4wNmMuMTEtLjQuMzEtLjc2LjYtMS4wNWw1LjUzLTUuNTMsMi4zMSwyLjMxLTUuNTMsNS41M1oiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjxyZWN0IHg9IjEzLjQ2IiB5PSIxNS4zNCIgd2lkdGg9IjIuMTgiIGhlaWdodD0iMi4xOCIgc3R5bGU9Imlzb2xhdGlvbjppc29sYXRlOyBvcGFjaXR5Oi4xNTsiLz48cmVjdCB4PSIxNi43MyIgeT0iMTUuMzQiIHdpZHRoPSIyLjE4IiBoZWlnaHQ9IjIuMTgiIHN0eWxlPSJpc29sYXRpb246aXNvbGF0ZTsgb3BhY2l0eTouMzsiLz48cGF0aCBkPSJNOS4xLDE0LjI1djQuMzZoMTAuOXYtNC4zNmgtMTAuOVpNMTIuMzcsMTcuNTJoLTIuMTh2LTIuMThoMi4xOHYyLjE4Wk0xNS42NCwxNy41MmgtMi4xOHYtMi4xOGgyLjE4djIuMThaTTE4LjkxLDE3LjUyaC0yLjE4di0yLjE4aDIuMTh2Mi4xOFoiIHN0eWxlPSJmaWxsOiNlZGVkZWQ7IGZpbGwtcnVsZTpldmVub2RkOyIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "eyedropper",
          "name": "Eyedropper",
          "key": "I",
          "use": "Samples appearance or text formatting and applies it to other objects or text.",
          "description": "A diagonal eyedropper.",
          "prompt": "Sample a heading’s formatting to apply it to another heading.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-eyedropper.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxnIGlkPSJpY29ucyI+PHBhdGggZD0iTTE3LjQ3LDcuNjZsLS44Ni0uODYsMi43NC0yLjc0Yy44NS0uODUuODUtMi4yMywwLTMuMDhsLS4zNC0uMzRjLS44NS0uODUtMi4yMy0uODUtMy4wOCwwbC0yLjc0LDIuNzQtLjg2LS44NmMtLjI0LS4yNC0uNjItLjI0LS44NiwwbC0yLjA0LDIuMDRjLS4yNC4yNC0uMjQuNjIsMCwuODZsLjQzLjQzLTYuMTUsNi4xNWMtLjQ4LjQ4LS44MiwxLjA5LS45NywxLjc1di4wNmMtLjE0LjM5LS40LjcyLS43NC45My0uMzguMTgtLjc0LjQyLTEuMDYuNzEtLjY0LjYyLS45OCwxLjQ4LS45NCwyLjM3LjAzLjU3LjI3LDEuMS42NywxLjUxLjQ0LjQ0LDEuMDQuNjgsMS42Ny42Ny44MywwLDEuNjMtLjM1LDIuMjEtLjk1LjI4LS4zMy41Mi0uNjkuNzEtMS4wOC4yLS4zNS41My0uNi45Mi0uNzFoLjA2Yy42Ni0uMTcsMS4yNy0uNSwxLjc1LS45OWw2LjE1LTYuMTUuNDMuNDNjLjI0LjI0LjYyLjI0Ljg2LDBsMi4wNC0yLjA0Yy4yNC0uMjQuMjQtLjYyLDAtLjg2Wk03LjE1LDE1LjQyYy0uMzIuMzItLjczLjU1LTEuMTcuNjVoLS4wNmMtLjcxLjItMS4zMi42Ni0xLjY5LDEuMjktLjA1LjA5LS4xLjE4LS4xNS4yNy0uMS4yMS0uMjMuNC0uMzguNTctLjMxLjMxLS43MS41Mi0xLjE0LjU4LS4zNy4wNi0uNzUtLjA1LTEuMDMtLjMtLjI2LS4yOC0uMzctLjY2LS4zLTEuMDMuMDYtLjQzLjI3LS44My41OC0xLjE0LjIyLS4xOC40Ni0uMzQuNzItLjQ3bC4wNS0uMDNoMGMuNjUtLjM4LDEuMTMtMSwxLjMzLTEuNzNsLjAyLS4wN2MuMS0uNDQuMzMtLjg1LjY1LTEuMTdsNi4xNS02LjE1LDIuNTcsMi41Ny02LjE1LDYuMTVaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L2c+PC9zdmc+"
        },
        {
          "id": "measure",
          "name": "Measure",
          "key": "K",
          "use": "Reports the distance and angle between two points in the Info panel.",
          "description": "An angled ruler with tick marks.",
          "prompt": "Measure the diagonal distance between the corners of two placed photographs.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-measure-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xNC40OS4xOEwuMTgsMTQuNDljLS4yNC4yNS0uMjQuNjQsMCwuODlsNC40NCw0LjQ0Yy4yNS4yNC42NC4yNC44OSwwbDIuMzMtMi4zMy0zLjMzLTMuMzNjLS4xMi0uMTItLjEyLS4zMiwwLS40NGwuNS0uNWMuMTItLjEyLjMyLS4xMi40NCwwbDMuMzMsMy4zMywzLjQ5LTMuNDktMS45NC0xLjk0Yy0uMTItLjEyLS4xMi0uMzIsMC0uNDRsLjQ0LS40NGMuMTItLjEyLjMyLS4xMi40NCwwbDEuOTQsMS45NCwzLjQtMy40LTMuMzMtMy4zM2MtLjEyLS4xMi0uMTItLjMyLDAtLjQ0bC41OS0uNTljLjEyLS4xMi4zMi0uMTIuNDQsMGwzLjMzLDMuMzMsMi4yMi0yLjIyYy4yNC0uMjUuMjQtLjY0LDAtLjg5TDE1LjM4LjE4Yy0uMjUtLjI0LS42NC0uMjQtLjg5LDBaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "hand",
      "slot": 17,
      "children": [
        {
          "id": "hand",
          "name": "Hand",
          "key": "H",
          "use": "Pans the document within the window.",
          "description": "Open palm with five fingers.",
          "prompt": "Pan the spread to see content outside the current view.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-pan.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOC44OCw1LjA2Yy0uNTktLjIxLTEuMjMuMzEtMS41Ljk1bC0xLjY5LDMuMDNjLS4wNC4xNC0uMTMuMjYtLjI1LjM1LS4xMi4wOC0uMjcuMTItLjQxLjEtLjIyLS4xMS0uMjktLjQyLS4xNy0uOTFsLjgxLTUuNTNjLjA2LS4xOS4wNy0uMzkuMDUtLjU4LS4wMi0uMTktLjA5LS4zOC0uMTktLjU1LS4xLS4xNy0uMjMtLjMxLS4zOS0uNDMtLjE2LS4xMS0uMzQtLjE5LS41My0uMjMtLjMyLDAtLjYzLjExLS44Ny4zMXMtLjQuNS0uNDUuODFsLS43Nyw1LjE2cy0uMDYuNjctLjUyLjY1LS40MS0uNzEtLjQxLS43MVYxLjQzYy4wMi0uMzUtLjA5LS43LS4zMi0uOTctLjIzLS4yNy0uNTYtLjQzLS45MS0uNDYtLjM1LjAzLS42OC4xOS0uOTEuNDYtLjIzLjI3LS4zNS42Mi0uMzIuOTd2Ni4wMWMwLC4wNy0uMDMuMTQtLjA4LjE5LS4wNS4wNS0uMTIuMDktLjE5LjA5LS4wNywwLS4xNC0uMDEtLjItLjA1LS4wNi0uMDQtLjEtLjEtLjEyLS4xOC0uNDItMS40My0xLjM1LTQuNjgtMS4zNS00LjY4LS4wNi0uMzEtLjI0LS41OS0uNDktLjc3LS4yNS0uMTktLjU3LS4yOC0uODktLjI0LS4xOS4wNS0uMzcuMTUtLjUyLjI3LS4xNS4xMy0uMjguMjgtLjM3LjQ1LS4wOS4xOC0uMTQuMzctLjE2LjU2LS4wMS4yLjAxLjM5LjA4LjU4bDEuNjgsNS42NmMuMDcuMjUuMTIuNTEuMTUuNzcuMDYuMjQuMDQuNDktLjA0LjcyLS4wOC4yMy0uMjMuNDQtLjQyLjU5LS4yNC4xNi0zLjMyLTEuOC0zLjMyLTEuOC0xLjIzLS45Ny0xLjk5LS42NC0yLjMxLS4yLS4zNC40Ny0uMSwxLjIzLjM5LDEuODJsNC4zNSw0LjM3Yy4xLjE0LjE5LjI4LjI3LjQ0LjM3LjguOCwxLjU2LDEuMjgsMi4yOS44NiwxLjA5LDIuMDgsMS42NywzLjksMS42NywyLjI5LDAsMy45OS0xLjAyLDQuNTktMi42Ny40MS0xLjM4LjgtMy4yNC45OC0zLjg5LjEyLS40MiwzLjEtNi40OSwzLjEtNi40OS4zMy0uNzguMi0xLjYyLS41NS0xLjg5WiIgc3R5bGU9ImZpbGw6I2VkZWRlZDsgZmlsbC1ydWxlOmV2ZW5vZGQ7Ii8+PC9zdmc+"
        }
      ],
      "sectionStart": true
    },
    {
      "parent": "zoom",
      "slot": 18,
      "children": [
        {
          "id": "zoom",
          "name": "Zoom",
          "key": "Z",
          "use": "Changes the magnification of the document view.",
          "description": "A magnifying glass.",
          "prompt": "Drag over a detail to magnify it on screen.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-id-ai-zoom-tool.svg",
          "artQuality": "Adobe tool glyph with dark-panel colors",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGlkPSJMYXllcl8xIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxwYXRoIGQ9Ik0xOS42NywxNy43OGwtNi4wNC02LjA0YzIuMzUtMy40LDEuNS04LjA1LTEuODktMTAuNEM4LjM0LTEuMDIsMy42OC0uMTcsMS4zMywzLjIyLTEuMDIsNi42Mi0uMTcsMTEuMjgsMy4yMiwxMy42M2MyLjU2LDEuNzcsNS45NSwxLjc3LDguNTEsMGw2LjA0LDYuMDRjLjU2LjQ5LDEuNDEuNDMsMS44OS0uMTMuNDQtLjUuNDQtMS4yNSwwLTEuNzZaTTEuMjYsNy40OUMxLjI2LDQuMDUsNC4wNSwxLjI2LDcuNDksMS4yNnM2LjIyLDIuNzksNi4yMiw2LjIyLTIuNzksNi4yMi02LjIyLDYuMjJTMS4yNiwxMC45MiwxLjI2LDcuNDlaIiBzdHlsZT0iZmlsbDojZWRlZGVkOyBmaWxsLXJ1bGU6ZXZlbm9kZDsiLz48L3N2Zz4="
        }
      ]
    }
  ]
});
