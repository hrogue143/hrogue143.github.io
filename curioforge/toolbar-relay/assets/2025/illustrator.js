'use strict';
registerToolbar("illustrator", {
  "name": "Illustrator",
  "badge": "Ai",
  "cols": 2,
  "version": "Illustrator 2025 (29.x)",
  "preset": "Advanced toolbar",
  "note": "Illustrator 2025 (29.x) • English desktop • Advanced, two columns. The 30 positions contain all 89 tools, including the members behind each flyout. Adobe also organizes these tools by task in the All Tools drawer. A slot can display the last member used. This layout starts the shape group with Rectangle.",
  "sources": [
    {
      "title": "Adobe Illustrator tools and icon artwork, March 2025",
      "url": "https://helpx.adobe.com/ph_fil/illustrator/using/tools-in-illustrator.html"
    },
    {
      "title": "Adobe Illustrator toolbar types and Advanced layout, March 2025",
      "url": "https://helpx.adobe.com/ph_fil/illustrator/using/tools.html"
    },
    {
      "title": "Adobe Illustrator graph tool flyout",
      "url": "https://helpx.adobe.com/ph_fil/illustrator/using/graphs.html"
    },
    {
      "title": "Adobe Illustrator drawing tools for rectangular and polar grids",
      "url": "https://helpx.adobe.com/ph_fil/illustrator/using/draw-rectangular-and-polar-grids.html"
    },
    {
      "title": "Adobe Illustrator Advanced toolbar and Puppet Warp",
      "url": "https://www.adobe.com/learn/illustrator/web/alter-artwork-free-transform-puppet-warp"
    },
    {
      "title": "Adobe Illustrator desktop keyboard shortcuts",
      "url": "https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html"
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
          "use": "Selects and transforms entire objects or groups.",
          "description": "Dark selection arrow with a light rim.",
          "prompt": "Move the complete badge, including every shape grouped inside it.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-select-selection.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwb2x5Z29uIHBvaW50cz0iMy40OCAxOSA4LjcgMTMuNzYgOC44NyAxMy41OSA5LjEyIDEzLjU5IDE2LjExIDEzLjU5IDMuNDggMSAzLjQ4IDE5IiBmaWxsPSIjMWYxZjFmIi8+PHBhdGggZD0iTTQuMDYsMi40MlYxNy41N2w0LjIzLTQuMjJMOC42MywxM2g2TDQuMDYsMi40Mk0zLjE5LDBhLjI3LjI3LDAsMCwxLC4yLjA5TDE3LDEzLjY3YS4yOC4yOCwwLDAsMSwuMDcuMzIuMy4zLDAsMCwxLS4yNy4xOUg5LjEyTDMuMzksMTkuOTFhLjI3LjI3LDAsMCwxLS4yMS4wOS4yOS4yOSwwLDAsMS0uMjktLjNWLjNBLjI5LjI5LDAsMCwxLDMuMTgsMFoiIGZpbGw9IiNiNWI1YjUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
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
          "use": "Selects individual anchors or path segments for editing.",
          "description": "Solid light selection arrow.",
          "prompt": "Move only the highlighted corner of this logo. The rest of its path should stay in place.",
          "scene": "logo-corner",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-select-direct-selection.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0zLjE4LDBDMy4wMiwwLDIuODksLjEzLDIuODksLjNWMTkuN2MwLC4xNiwuMTMsLjMsLjMsLjMsLjA4LDAsLjE1LS4wMywuMjEtLjA5bDUuNzMtNS43NGg3LjdjLjE2LDAsLjMtLjEzLC4zLS4zLDAtLjA4LS4wMy0uMTUtLjA5LS4yMUwzLjM5LC4wOUMzLjM0LC4wMywzLjI2LDAsMy4xOCwwWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "group-selection",
          "name": "Group Selection",
          "key": "",
          "use": "Selects an object in a group, then expands the selection to enclosing groups on successive clicks.",
          "description": "Light selection arrow with a plus.",
          "prompt": "Pick one petal inside a grouped flower, then click again to select the flower.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai-group-selection-dark.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLjQzLjAzYy0uMTYsMC0uMy4xMy0uMy4zdjE5LjM4YzAsLjE2LjEzLjMuMy4zLjA4LDAsLjE1LS4wMy4yMS0uMDlsNS43Mi01LjczaDcuNjhjLjE2LDAsLjMtLjEzLjMtLjMsMC0uMDgtLjAzLS4xNS0uMDktLjIxTDEuNjQuMTJjLS4wNi0uMDYtLjEzLS4wOS0uMjEtLjA5WiIgZmlsbD0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjBweCIvPjxwYXRoIGQ9Ik0xOC4yOCwzLjU1aC0yLjk2Vi41OUMxNS4zMi4yNiwxNS4wNiwwLDE0LjczLDBoLTEuMThDMTMuMjIsMCwxMi45Ni4yNiwxMi45Ni41OXYyLjk2aC0yLjk2Yy0uMzMsMC0uNTkuMjYtLjU5LjU5djEuMThjMCwuMzMuMjYuNTkuNTkuNTloMi45NnYyLjk2YzAsLjMzLjI2LjU5LjU5LjU5aDEuMThjLjMzLDAsLjU5LS4yNi41OS0uNTl2LTIuOTZoMi45NmMuMzMsMCwuNTktLjI2LjU5LS41OXYtMS4xOGMwLS4zMy0uMjYtLjU5LS41OS0uNTlaIiBmaWxsPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMHB4Ii8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "magic-wand",
      "slot": 2,
      "children": [
        {
          "id": "magic-wand",
          "name": "Magic Wand",
          "key": "Y",
          "use": "Selects objects with matching appearance attributes within a tolerance.",
          "description": "Diagonal wand with sparkles.",
          "prompt": "Select every shape with the same orange fill across a busy poster.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-select-magic-wand-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTI4KSI+PHBhdGggZD0iTTE3LjgtMTIwLjFsMCwxLjJjMCwwLjMsMC4yLDAuNywwLjUsMC44bDEsMC42bC0xLjIsMGMtMC4zLDAtMC42LDAuMi0wLjgsMC41bC0wLjYsMWwwLTEuMiBjMC0wLjMtMC4yLTAuNy0wLjUtMC44bC0xLjEtMC42bDEuMiwwYzAuMywwLDAuNi0wLjIsMC44LTAuNUMxNy4yLTExOS4xLDE3LjgtMTIwLjEsMTcuOC0xMjAuMXoiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0xNi44LTEyOGwwLjEsMS43YzAsMC41LDAuMywwLjksMC43LDEuMWwxLjUsMC44bC0xLjcsMC4xYy0wLjUsMC0wLjksMC4zLTEuMSwwLjdsLTAuOCwxLjUgbC0wLjEtMS43YzAtMC41LTAuMy0wLjktMC43LTEuMWwtMS40LTAuOGwxLjctMC4xYzAuNSwwLDAuOS0wLjMsMS4xLTAuN0wxNi44LTEyOHoiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik03LjMtMTI2LjdsMC4xLDIuMWMwLDAuNiwwLjQsMS4yLDAuOSwxLjVsMS45LDFMOC0xMjJjLTAuNiwwLTEuMiwwLjQtMS41LDAuOWwtMS4xLDEuOSBsLTAuMS0yLjFjMC0wLjYtMC40LTEuMi0wLjktMS41bC0xLjktMS4xbDIuMS0wLjFjMC42LDAsMS4yLTAuNCwxLjUtMC45QzYuMy0xMjQuOSw3LjMtMTI2LjcsNy4zLTEyNi43eiIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTAuOC0xMDkuOWwxMS45LTExLjljMC4yLTAuMiwwLjYtMC4yLDAuOCwwbDAuOCwwLjhjMC4yLDAuMiwwLjIsMC42LDAsMC44TDIuNS0xMDguMiBjLTAuMiwwLjItMC42LDAuMi0wLjgsMEwwLjgtMTA5QzAuNi0xMDkuMywwLjYtMTA5LjYsMC44LTEwOS45eiIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "lasso",
      "slot": 3,
      "children": [
        {
          "id": "lasso",
          "name": "Lasso",
          "key": "Q",
          "use": "Draws a freehand selection around objects or individual anchor points.",
          "description": "Looping cord around an arrow.",
          "prompt": "Loop around several anchors in an irregular cluster without catching their neighbors.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-select-lasso.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik03LjgsMTMuMzVoLjA4di0xLjFINy44Yy0uMiwwLS4zOSwwLS41OSwwbC4zNC0uNDhhMi4xOSwyLjE5LDAsMCwwLC4xNi0uOGMwLTEuNTEtMS41LTIuNzMtMy4zNS0yLjczYTMuNjQsMy42NCwwLDAsMC0yLjY4LDEuMWwtLjE0LjIyYTMuMSwzLjEsMCwwLDEtLjQtMS4wNkMuNzIsNS44MywzLjkzLDMsOC4xNywyLjM2YTExLjE0LDExLjE0LDAsMCwxLDEuOTItLjE2QzEzLjYsMi4yLDE2LjQsMy43OSwxNi43NSw2QTMuNjgsMy42OCwwLDAsMSwxNiw4LjY2bC43OS43OWE0Ljc2LDQuNzYsMCwwLDAsMS4wNS0zLjY0QzE3LjM5LDMsMTQuMSwxLjEsMTAuMDksMS4xQTEzLjUyLDEzLjUyLDAsMCwwLDgsMS4yN0MzLjA4LDIuMDUtLjQ3LDUuMzUuMDUsOC42NWE0LjMsNC4zLDAsMCwwLDEsMi4wNiwyLDIsMCwwLDAsMCwuMjNjMCwxLjUxLDEuNSwyLjczLDMuMzYsMi43M2wuNSwwYTMuNzYsMy43NiwwLDAsMSwuNzEsMSwxLjM0LDEuMzQsMCwwLDEtLjEzLDEuMTcsMy4xNywzLjE3LDAsMCwxLTIsMWwuMTEsMS4xYTQuMjgsNC4yOCwwLDAsMCwyLjgyLTEuNDIsMi40LDIuNCwwLDAsMCwuMjktMi4wOEEzLjEyLDMuMTIsMCwwLDAsNiwxMy4zbC4xLS4wN2gwQTExLjg3LDExLjg3LDAsMCwwLDcuOCwxMy4zNVpNMi4xLDEwLjk0QTEuNjQsMS42NCwwLDAsMSwzLjE5LDkuNTZhMy41OCwzLjU4LDAsMCwwLS4wOCwxLjY5LDMuNTMsMy41MywwLDAsMCwuNzksMS4yOEMyLjg5LDEyLjM3LDIuMSwxMS43MSwyLjEsMTAuOTRabTMuMTcsMS40OGgwQTUuODQsNS44NCwwLDAsMSw0LjE4LDExYTMuMTQsMy4xNCwwLDAsMSwuMjQtMS42NmMxLjIsMCwyLjE5Ljc1LDIuMTksMS42MmExLjcyLDEuNzIsMCwwLDEtMS4zNSwxLjQ4WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cG9seWdvbiBwb2ludHM9IjEwLjA4IDUuNzggMTcuNzkgMTMuNDkgMTMuMzggMTMuNDkgMTAuMDggMTYuNzkgMTAuMDggNS43OCIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOS4yNiwzLjYxQS4yOC4yOCwwLDAsMCw5LDMuODlWMTguNjJhLjI4LjI4LDAsMCwwLC40Ny4ybDQuMjItNC4yM2g2YS4yOC4yOCwwLDAsMCwuMi0uNDdMOS40NSwzLjY5QS4yNy4yNywwLDAsMCw5LjI2LDMuNjFaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "pen",
      "slot": 4,
      "children": [
        {
          "id": "pen",
          "name": "Pen",
          "key": "P",
          "use": "Builds connected path segments from the anchors and handles you place.",
          "description": "Diagonal fountain pen nib.",
          "prompt": "Draw a closed logo outline by placing each corner and dragging out handles for curves.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-pen-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS43Nyw1LjUyTDE0LjQ1LC4yYy0uMjYtLjI2LS42OS0uMjYtLjk1LDBsLTIuMzUsMi4zNWMtLjIxLC4yMi0uMjUsLjU1LS4wOSwuODFsNS4zMiw1LjMyaDBsLjEyLC4xMWMuMjYsLjI2LC42OSwuMjYsLjk1LDBsMi4zMi0yLjMyYy4yNi0uMjYsLjI2LS42OSwwLS45NWgwWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOS44Nyw0LjMzbC00Ljk4LDIuMjljLS4yOSwuMTMtLjUyLC4zNy0uNjQsLjY2TC4wOCwxNy4zNWMtLjEsLjI0LS4wNCwuNTEsLjE0LC42OWwuMzMsLjMzLDUuMTYtNS4xNmMtLjAxLS4wNS0uMDItLjExLS4wMi0uMTYsMC0uNywuNTctMS4yNiwxLjI2LTEuMjZzMS4yNiwuNTcsMS4yNiwxLjI2LS41NywxLjI2LTEuMjYsMS4yNmgwYy0uMDYsMC0uMTItLjAxLS4xNy0uMDNMMS42MiwxOS40NGwuMzcsLjM3Yy4xOCwuMTgsLjQ1LC4yNCwuNjksLjE0bDEwLjA2LTQuMTdjLjI5LS4xMiwuNTMtLjM1LC42Ni0uNjRsMi4yOS00Ljk4LTUuODMtNS44M1oiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "add-anchor-point",
          "name": "Add Anchor Point",
          "key": "+",
          "use": "Inserts an anchor on an existing path while retaining its shape.",
          "description": "Pen nib with a plus.",
          "prompt": "Give an existing curve one extra editable point along its edge.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-add-anchor-point-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMi40OCw1LjcxbC0zLjk5LDEuODRjLS4yMiwuMS0uMzksLjI4LS40OSwuNTFsLTMuMTgsNy42OGMtLjA3LC4xOC0uMDMsLjM5LC4xLC41M2wuMzIsLjMyLDMuODgtMy44OGMtLjE1LS41MiwuMTYtMS4wNiwuNjgtMS4yMSwuNTItLjE1LDEuMDYsLjE2LDEuMjEsLjY4cy0uMTYsMS4wNi0uNjgsMS4yMWMtLjE3LC4wNS0uMzUsLjA1LS41MywwbC0zLjg4LDMuODgsLjM1LC4zNWMuMTQsLjE0LC4zNSwuMTgsLjUzLC4xbDcuNjgtMy4xOGMuMjItLjA5LC40MS0uMjcsLjUxLS40OWwxLjg0LTQtNC4zNS00LjM0WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTkuODUsNi43MUwxNS43OSwyLjY1Yy0uMi0uMi0uNTMtLjItLjczLDBsLTEuNzksMS43OWMtLjE2LC4xNy0uMTksLjQyLS4wNywuNjJsNC4wNiw0LjA2aDBsLjA5LC4wOGMuMiwuMiwuNTMsLjIsLjczLDBsMS43Ny0xLjc3Yy4yLS4yLC4yLS41MywwLS43M2gwWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNNy4yNCw1LjEzaC0yLjQxVjIuNzJjMC0uMjctLjIyLS40OC0uNDgtLjQ4aC0uOTdjLS4yNywwLS40OCwuMjItLjQ4LC40OHYyLjQxSC40OGMtLjI3LDAtLjQ4LC4yMi0uNDgsLjQ4di45N2MwLC4yNywuMjIsLjQ4LC40OCwuNDhIMi45djIuNDFjMCwuMjcsLjIyLC40OCwuNDgsLjQ4aC45N2MuMjcsMCwuNDgtLjIyLC40OC0uNDh2LTIuNDFoMi40MWMuMjcsMCwuNDgtLjIyLC40OC0uNDh2LS45N2MwLS4yNy0uMjItLjQ4LS40OC0uNDhaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "delete-anchor-point",
          "name": "Delete Anchor Point",
          "key": "-",
          "use": "Removes an anchor and reconnects the neighboring path segments.",
          "description": "Pen nib with a minus.",
          "prompt": "Remove a redundant anchor from the middle of a letter outline while keeping the path connected.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-delete-anchor-point-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0KSI+PHBhdGggZD0iTS00MS41LDUuNmwtNCwxLjhjLTAuMiwwLjEtMC40LDAuMy0wLjUsMC41bC0zLjIsNy43Yy0wLjEsMC4yLDAsMC40LDAuMSwwLjVsMC4zLDAuM2wzLjktMy45IGMtMC4xLTAuNSwwLjItMS4xLDAuNy0xLjJzMS4xLDAuMiwxLjIsMC43YzAuMiwwLjUtMC4yLDEuMS0wLjcsMS4yYy0wLjIsMC4xLTAuMywwLjEtMC41LDBsLTMuOSwzLjlsMC40LDAuNCBjMC4xLDAuMSwwLjMsMC4yLDAuNSwwLjFsNy43LTMuMmMwLjItMC4xLDAuNC0wLjMsMC41LTAuNWwxLjgtNEMtMzcuMiw5LjktNDEuNSw1LjYtNDEuNSw1LjZ6IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTM0LjIsNi42bC00LjEtNC4xYy0wLjItMC4yLTAuNS0wLjItMC43LDBsLTEuOCwxLjhjLTAuMiwwLjItMC4yLDAuNC0wLjEsMC42bDQuMSw0LjFsMCwwIGwwLjEsMC4xYzAuMiwwLjIsMC41LDAuMiwwLjcsMGwxLjgtMS44Qy0zNCw3LjEtMzQsNi44LTM0LjIsNi42TC0zNC4yLDYuNkwtMzQuMiw2LjZ6IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTUzLjUsNWg2LjhjMC4zLDAsMC41LDAuMiwwLjUsMC41djFjMCwwLjMtMC4yLDAuNS0wLjUsMC41aC02LjhjLTAuMywwLTAuNS0wLjItMC41LTAuNSB2LTFDLTU0LDUuMi01My44LDUtNTMuNSw1eiIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvZz48L3N2Zz4="
        },
        {
          "id": "anchor-point",
          "name": "Anchor Point",
          "key": "Shift+C",
          "use": "Converts corner and smooth anchors and reshapes path segments by dragging.",
          "description": "Two straight strokes meeting at an acute angle.",
          "prompt": "Pull the middle of a straight segment into a curve while keeping its two endpoints.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-anchor-point-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNy4xNiwxNC4zN2MuMTItLjEyLC4xMi0uMzIsMC0uNDRoMEwzLjI4LC4wOUMzLjIyLC4wMywzLjE0LDAsMy4wNiwwLDIuODksMCwyLjc1LC4xNCwyLjc1LC4zMVYxOS42OWMwLC4xNywuMTQsLjMxLC4zMSwuMzFoLjYzYy4xNywwLC4zMS0uMTQsLjMxLS4zMVYyLjQ3bDEyLjMsMTIuM2MuMTIsLjEyLC4zMiwuMTIsLjQ0LDBsLjQyLS40MVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "curvature",
      "slot": 5,
      "children": [
        {
          "id": "curvature",
          "name": "Curvature",
          "key": "Shift+`",
          "use": "Draws and edits curves through points without dragging separate direction handles.",
          "description": "Pen nib beside a curved stroke.",
          "prompt": "Build a flowing ribbon by clicking through points that the curve should pass through.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-curvature-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS44NCw2LjM4TDE1LjU0LDIuMDhjLS4yMS0uMjEtLjU2LS4yMS0uNzcsMGwtMS45LDEuOWMtLjE3LC4xOC0uMiwuNDUtLjA4LC42Nmw0LjMsNC4zaDBsLjEsLjA5Yy4yMSwuMjEsLjU2LC4yMSwuNzcsMGwxLjg3LTEuODdjLjIxLS4yMSwuMjEtLjU2LDAtLjc3aDBaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMS44Myw1LjQybC00LjAyLDEuODVjLS4yMywuMTEtLjQyLC4zLS41MiwuNTRMMy45MiwxNS45NGMtLjA4LC4xOS0uMDQsLjQxLC4xMSwuNTZsLjI3LC4yNyw0LjE3LTQuMTdzLS4wMi0uMDktLjAyLS4xM2MwLS41NiwuNDYtMS4wMiwxLjAyLTEuMDJzMS4wMiwuNDYsMS4wMiwxLjAyLS40NiwxLjAyLTEuMDIsMS4wMmMtLjA1LDAtLjA5LDAtLjE0LS4wMmwtNC4xNiw0LjE2LC4zLC4zYy4xNSwuMTUsLjM3LC4xOSwuNTYsLjExbDguMTMtMy4zN2MuMjQtLjEsLjQzLS4yOCwuNTQtLjUybDEuODUtNC4wMi00LjcxLTQuNzFaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0zLjkzLDE3LjczYzAsLjE0LS4xMSwuMjYtLjI1LC4yNiwwLDAtLjAxLDAtLjAyLDAtLjY3LS4wNi0yLjM5LS4zNC0zLjIyLTEuNzdTLS4wNSwxMi43MywxLjQ1LDEwLjA4YzEuMTgtMi4wOSwxLjUzLTMuODIsMS4wMi00Ljk4LS4zLS42My0uODMtMS4xMi0xLjQ5LTEuMzUtLjEyLS4wNC0uMTktLjE3LS4xNi0uMjlsLjExLS41Yy4wMy0uMTQsLjE3LS4yMiwuMy0uMTloLjAzYy45NCwuMzMsMS43MiwxLjAyLDIuMTQsMS45MywuNjYsMS40OSwuMzEsMy40Ny0xLjA2LDUuOS0xLjI4LDIuMjctMS42Myw0LjA0LTEuMDEsNS4xMSwuNTgsLjk5LDEuODUsMS4yMSwyLjM4LDEuMjYsLjEzLC4wMSwuMjMsLjEyLC4yMywuMjZ2LjUxWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "type",
      "slot": 6,
      "children": [
        {
          "id": "type",
          "name": "Type",
          "key": "T",
          "use": "Adds point text or creates a text area by dragging.",
          "description": "Capital T.",
          "prompt": "Click an empty part of an artboard and type a one-line headline.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/icons/icon-ai-tool-type.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSBzY2FsZSgwLjU1NTU1NikiIHN0cm9rZT0ibm9uZSIgZmlsbD0iY3VycmVudENvbG9yIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNCkiPjxwYXRoIGQ9Ik05LDRBMSwxLDAsMCwwLDgsNXY2YTEsMSwwLDAsMCwxLDFoMmExLDEsMCwwLDAsMS0xVjhoOFYyOEgxN2ExLDEsMCwwLDAtMSwxdjJhMSwxLDAsMCwwLDEsMUgyN2ExLDEsMCwwLDAsMS0xVjI5YTEsMSwwLDAsMC0xLTFIMjRWOGg4djNhMSwxLDAsMCwwLDEsMWgyYTEsMSwwLDAsMCwxLTFWNWExLDEsMCwwLDAtMS0xWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "area-type",
          "name": "Area Type",
          "key": "",
          "use": "Turns an existing closed path into a container for flowing text.",
          "description": "Capital T inside a tapered frame.",
          "prompt": "Make a paragraph wrap inside a leaf outline that is already drawn.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-area-type-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik00LDMuNDVjLS4zLDAtLjU1LC4yNC0uNTUsLjU1djMuMjdjMCwuMywuMjQsLjU1LC41NSwuNTVoMS4wOWMuMywwLC41NS0uMjQsLjU1LS41NXYtMS42NGgzLjI3VjE0LjM3aC0xLjY0Yy0uMywwLS41NSwuMjQtLjU1LC41NXYxLjA5YzAsLjMsLjI0LC41NSwuNTUsLjU1aDUuNDZjLjMsMCwuNTUtLjI0LC41NS0uNTV2LTEuMDljMC0uMy0uMjQtLjU1LS41NS0uNTVoLTEuNjRWNS42M2gzLjI3djEuNjRjMCwuMywuMjQsLjU1LC41NSwuNTVoMS4wOWMuMywwLC41NS0uMjQsLjU1LS41NVY0YzAtLjMtLjI0LS41NS0uNTUtLjU1SDRaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNMTYuNzIsMi4zNkgzLjI3Yy0xLjIxLDAtMi4xOCwuOTgtMi4xOCwyLjE4LDAsLjI1LC4wNCwuNSwuMTMsLjczbDQuMTYsMTEuNjRjLjE2LC40MywuNTcsLjcyLDEuMDMsLjcyaDcuMTljLjQ2LDAsLjg3LS4yOSwxLjAzLS43Mmw0LjE2LTExLjY0Yy40MS0xLjE0LS4xOS0yLjM4LTEuMzItMi43OS0uMjQtLjA4LS40OC0uMTMtLjczLS4xM1ptLS4xOCw0LjkxYzAsLjMtLjI0LC41NS0uNTUsLjU1aC0xLjA5Yy0uMywwLS41NS0uMjQtLjU1LS41NXYtMS42NGgtMy4yN1YxNC4zN2gxLjY0Yy4zLDAsLjU1LC4yNCwuNTUsLjU1djEuMDljMCwuMy0uMjQsLjU1LS41NSwuNTVINy4yN2MtLjMsMC0uNTUtLjI0LS41NS0uNTV2LTEuMDljMC0uMywuMjQtLjU1LC41NS0uNTVoMS42NFY1LjYzaC0zLjI3djEuNjRjMCwuMy0uMjQsLjU1LS41NSwuNTVoLTEuMDljLS4zLDAtLjU1LS4yNC0uNTUtLjU1VjRjMC0uMywuMjQtLjU1LC41NS0uNTVoMTIuMDFjLjMsMCwuNTUsLjI0LC41NSwuNTV2My4yN1oiIG9wYWNpdHk9Ii4zIi8+PHBhdGggZD0iTTE2LjcyLDIuMzZjMS4yMSwwLDIuMTgsLjk4LDIuMTgsMi4xOCwwLC4yNS0uMDQsLjUtLjEzLC43M2wtNC4xNiwxMS42NGMtLjE2LC40My0uNTcsLjcyLTEuMDMsLjcySDYuNGMtLjQ2LDAtLjg3LS4yOS0xLjAzLS43MkwxLjIyLDUuMjhjLS40MS0xLjE0LC4xOS0yLjM4LDEuMzItMi43OSwuMjQtLjA4LC40OC0uMTMsLjczLS4xM2gxMy40NVptMC0xLjA5SDMuMjdDMS40NywxLjI3LDAsMi43MywwLDQuNTRjMCwuMzgsLjA2LC43NSwuMTksMS4xbDQuMTYsMTEuNjRjLjMxLC44NywxLjEzLDEuNDUsMi4wNiwxLjQ1aDcuMTljLjkyLDAsMS43NC0uNTgsMi4wNi0xLjQ1bDQuMTYtMTEuNjRjLjYxLTEuNy0uMjgtMy41OC0xLjk4LTQuMTgtLjM1LS4xMy0uNzMtLjE5LTEuMS0uMTlaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9zdmc+"
        },
        {
          "id": "type-on-a-path",
          "name": "Type on a Path",
          "key": "",
          "use": "Places a horizontal text run along a path.",
          "description": "Tilted T above a curved line.",
          "prompt": "Set the event name around the top half of a circular badge.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-type-type-on-path.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS45Miw2LjkzYy4xMSwuMTEsLjExLC4yOCwwLC4zOWwtMS41MywxLjUzYy0uMTEsLjExLS4yOCwuMTEtLjM5LDBsLS4zOS0uMzljLS4xMS0uMTEtLjExLS4yOCwwLS4zOWwuOTQtLjk0LTEuNTctMS41Ny01LjUxLDUuNTEsLjU5LC41OWMuMTEsLjExLC4xMSwuMjgsMCwuMzlsLS4zOSwuMzljLS4xMSwuMTEtLjI4LC4xMS0uMzksMGwtMi43Ni0yLjc2Yy0uMTEtLjExLS4xMS0uMjgsMC0uMzlsLjM5LS4zOWMuMTEtLjExLC4yOC0uMTEsLjM5LDBsLjU5LC41OUwxNS4zOSwzLjk4bC0xLjU3LTEuNTctLjkyLC45M2MtLjExLC4xMS0uMjgsLjExLS4zOSwwbC0uMzktLjM5Yy0uMTEtLjExLS4xMS0uMjgsMC0uMzlsMS41Mi0xLjUyYy4xMS0uMTEsLjI4LS4xMSwuMzksMGw1LjksNS45WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTcuMywxNS43MmgtMS4xNmMuMzEsLjg2LS4xNCwxLjgyLTEsMi4xMy0uNjEsLjIyLTEuMjksLjA2LTEuNzQtLjQtLjU4LS41OC04LjU2LTguODItOC42NC04LjkxLTEuMDktMS4wOS0yLjg1LTEuMDktMy45NCwwLS42NiwuNjYtLjk1LDEuNi0uNzYsMi41MkgxLjIyYy0uMTMtLjM4LS4xMy0uNzksMC0xLjE2LC4wOC0uMjIsLjIxLS40MSwuMzgtLjU4LC42NS0uNjUsMS43MS0uNjUsMi4zNiwwaDBjLjU4LC41OCw4LjU2LDguODIsOC42NCw4LjkxLDEuMDksMS4wOSwyLjg1LDEuMDksMy45NCwwLC42Ni0uNjYsLjk0LTEuNiwuNzYtMi41MVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "vertical-type",
          "name": "Vertical Type",
          "key": "",
          "use": "Creates a vertical run of editable text.",
          "description": "Capital T with a downward arrow.",
          "prompt": "Start a new vertical column of characters by clicking an empty artboard.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_type-vertical.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yLjE1LDIuNDdWMTQuNDZILjI4Qy4xMywxNC40NiwwLDE0LjU5LDAsMTQuNzRjMCwuMDcsLjAzLC4xNCwuMDcsLjE5bDIuNjQsMi44OCwyLjY0LTIuODhjLjEtLjExLC4xLS4yOS0uMDItLjM5LS4wNS0uMDUtLjEyLS4wNy0uMTktLjA3aC0xLjg4VjIuNDdjMC0uMTUtLjEyLS4yOC0uMjgtLjI4aC0uNTZjLS4xNSwwLS4yOCwuMTItLjI4LC4yOFptNS4wMi0uMjhjLS4zMSwwLS41NiwuMjUtLjU2LC41NnYzLjM1YzAsLjMxLC4yNSwuNTYsLjU2LC41NmgxLjEyYy4zMSwwLC41Ni0uMjUsLjU2LS41NnYtMS42N2gzLjM1VjE1LjU4aC0xLjY3Yy0uMzEsMC0uNTYsLjI1LS41NiwuNTZ2MS4xMmMwLC4zMSwuMjUsLjU2LC41NiwuNTZoNS41OGMuMzEsMCwuNTYtLjI1LC41Ni0uNTZ2LTEuMTJjMC0uMzEtLjI1LS41Ni0uNTYtLjU2aC0xLjY3VjQuNDJoMy4zNXYxLjY3YzAsLjMxLC4yNSwuNTYsLjU2LC41NmgxLjEyYy4zMSwwLC41Ni0uMjUsLjU2LS41NlYyLjc1YzAtLjMxLS4yNS0uNTYtLjU2LS41Nkg3LjE3WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "vertical-area-type",
          "name": "Vertical Area Type",
          "key": "",
          "use": "Fills an existing shape with vertical text.",
          "description": "Framed T with a downward arrow.",
          "prompt": "Use an existing frame to hold columns of vertically set characters.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-type-vertical-area-type.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLjk5LDMuMTNWMTQuMThILjNDLjIsMTQuMTgsMCwxNC4yOCwwLDE0LjQ4UTAsMTQuNTgsLjEsMTQuNjhsMi4zOSwyLjY5LDIuMzktMi42OWMuMS0uMSwuMS0uMywwLS40LS4xLDAtLjEtLjEtLjItLjFoLTEuNjlWMy4xM2MwLS4xLS4xLS4zLS4zLS4zaC0uNWMtLjEsMC0uMiwuMS0uMiwuM2gwWiIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTcuNTcsMy44M2MtLjMsMC0uNSwuMi0uNSwuNXYzLjA5YzAsLjMsLjIsLjUsLjUsLjVoMWMuMywwLC41LS4yLC41LS41di0xLjQ5aDIuMDlWMTQuMDhoLTEuNDljLS4zLDAtLjUsLjItLjUsLjV2MWMwLC4zLC4yLC41LC41LC41aDUuMDhjLjMsMCwuNS0uMiwuNS0uNXYtMWMwLS4zLS4yLS41LS41LS41aC0xLjQ5VjUuOTJoMi4wOXYxLjQ5YzAsLjMsLjIsLjUsLjUsLjVoMWMuMywwLC41LS4yLC41LS41di0zLjA5YzAtLjMtLjItLjUtLjUtLjVINy41N1oiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0xNi44MywyLjgzYzEuMSwwLDIuMDksLjksMi4wOSwyLjA5LDAsLjEsMCwuMy0uMSwuNGwtMi4zOSwxMS4wNWMtLjEsLjUtLjUsLjgtMSwuOGgtNi41N2MtLjUsMC0uOS0uMy0xLS44TDUuNDgsNS4zMmMtLjItMS4xLC41LTIuMTksMS41OS0yLjM5LC4xLDAsLjMtLjEsLjQtLjFoOS4zNloiIGZpbGw9ImN1cnJlbnRDb2xvciIgb3BhY2l0eT0iLjMiLz48cGF0aCBkPSJNMTcuNTMsMS44M0g3LjU3Yy0xLjY5LDAtMy4wOSwxLjM5LTMuMDksMy4wOSwwLC4yLDAsLjQsLjEsLjZsMi4zOSwxMS4wNWMuMiwuOSwxLDEuNTksMS45OSwxLjU5aDYuNTdjMSwwLDEuNzktLjcsMS45OS0xLjU5bDIuMzktMTEuMDVjLjQtMS42OS0uNy0zLjI5LTIuMzktMy42OFptMS4yOSwzLjQ5bC0yLjM5LDExLjA1Yy0uMSwuNS0uNSwuOC0xLC44aC02LjU3Yy0uNSwwLS45LS4zLTEtLjhMNS40OCw1LjMyYy0uMi0xLjEsLjUtMi4xOSwxLjU5LTIuMzksLjEsMCwuMy0uMSwuNC0uMWg5LjM2YzEuMSwwLDIuMDksLjksMi4wOSwyLjA5LDAsLjEsMCwuMy0uMSwuNFoiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "vertical-type-on-a-path",
          "name": "Vertical Type on a Path",
          "key": "",
          "use": "Places vertically oriented characters along an existing path.",
          "description": "Tilted T beside a curved line.",
          "prompt": "Set vertically oriented characters along the curve of an existing emblem.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-type-vertical-type-on-path.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik03LjEyLDYuNjFjLS4xMiwuMTItLjEyLC4zMSwwLC40M2wxLjY5LDEuNjljLjEyLC4xMiwuMzEsLjEyLC40MywwbC40My0uNDNjLjEyLS4xMiwuMTItLjMxLDAtLjQzbC0xLjAzLTEuMDMsMS43NC0xLjc0LDYuMDksNi4wOS0uNjUsLjY1Yy0uMTIsLjEyLS4xMiwuMzEsMCwuNDNsLjQzLC40M2MuMTIsLjEyLC4zMSwuMTIsLjQzLDBsMy4wNC0zLjA0Yy4xMi0uMTIsLjEyLS4zMSwwLS40M2wtLjQzLS40M2MtLjEyLS4xMi0uMzEtLjEyLS40MywwbC0uNjUsLjY1TDEyLjEyLDMuMzVsMS43NC0xLjc0LDEuMDIsMS4wMmMuMTIsLjEyLC4zMSwuMTIsLjQzLDBsLjQzLS40M2MuMTItLjEyLC4xMi0uMzEsMC0uNDNMMTQuMDgsLjA5Yy0uMTItLjEyLS4zMS0uMTItLjQzLDBMNy4xMiw2LjYxWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTkuMywxNi4zMmgtMS4yOWMuMzQsLjk1LS4xNSwyLjAxLTEuMTEsMi4zNS0uNjcsLjI0LTEuNDIsLjA3LTEuOTMtLjQ0LS42NC0uNjQtOS40Ni05Ljc1LTkuNTUtOS44NC0xLjItMS4yLTMuMTUtMS4yLTQuMzUsMC0uNzMsLjczLTEuMDQsMS43Ny0uODQsMi43OEgxLjUzYy0uMTUtLjQxLS4xNC0uODcsMC0xLjI4LC4wOS0uMjQsLjIzLS40NiwuNDEtLjY0LC43Mi0uNzIsMS44OS0uNzIsMi42MSwwaDBjLjY0LC42NCw5LjQ2LDkuNzUsOS41NSw5Ljg0LDEuMiwxLjIsMy4xNSwxLjIsNC4zNSwwLC43My0uNzMsMS4wNC0xLjc3LC44NC0yLjc4WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "touch-type",
          "name": "Touch Type",
          "key": "Shift+T",
          "use": "Transforms individual characters while keeping the word editable.",
          "description": "T inside a box with four circular handles.",
          "prompt": "Raise and rotate only one letter of a live headline without converting the type to outlines.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-touch-type-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNC42OSw1Yy4xNywwLC4zMSwuMTQsLjMxLC4zMXYxLjg4YzAsLjE3LS4xNCwuMzEtLjMxLC4zMWgtLjYyYy0uMTcsMC0uMzEtLjE0LS4zMS0uMzF2LS45NGgtMi41djcuNWguOTRjLjE3LDAsLjMxLC4xNCwuMzEsLjMxdi42MmMwLC4xNy0uMTQsLjMxLS4zMSwuMzFINy44MWMtLjE3LDAtLjMxLS4xNC0uMzEtLjMxdi0uNjJjMC0uMTcsLjE0LS4zMSwuMzEtLjMxaC45NFY2LjI1aC0yLjV2LjkyYzAsLjE3LS4xNCwuMzEtLjMxLC4zMWgtLjYyYy0uMTcsMC0uMzEtLjE0LS4zMS0uMzF2LTEuODZjMC0uMTcsLjE0LS4zMSwuMzEtLjMxSDE0LjY5WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTcuNSwxNVY1YzEuMzgsMCwyLjUtMS4xMiwyLjUtMi41cy0xLjEyLTIuNS0yLjUtMi41LTIuNSwxLjEyLTIuNSwyLjVINUM1LDEuMTIsMy44OCwwLDIuNSwwUzAsMS4xMiwwLDIuNXMxLjEyLDIuNSwyLjUsMi41VjE1Yy0xLjM4LDAtMi41LDEuMTItMi41LDIuNXMxLjEyLDIuNSwyLjUsMi41LDIuNS0xLjEyLDIuNS0yLjVIMTVjMCwxLjM4LDEuMTIsMi41LDIuNSwyLjVzMi41LTEuMTIsMi41LTIuNS0xLjEyLTIuNS0yLjUtMi41Wm0tMS4yNSwuMzVjLS4zNywuMjItLjY5LC41My0uOSwuOUg0LjY1Yy0uMjItLjM3LS41My0uNjktLjktLjlWNC42NWMuMzctLjIyLC42OS0uNTMsLjktLjlIMTUuMzVjLjIyLC4zNywuNTMsLjY5LC45LC45VjE1LjM1WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "line-segment",
      "slot": 7,
      "children": [
        {
          "id": "line-segment",
          "name": "Line Segment",
          "key": "\\",
          "use": "Draws an independent straight line between two points.",
          "description": "Single diagonal straight stroke.",
          "prompt": "Drag from one side of a flyer to the other to create a single straight divider.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-draw-line-segment.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxyZWN0IHg9Ii0zLjM3IiB5PSI5LjAzIiB3aWR0aD0iMjYuNzUiIGhlaWdodD0iMS45NCIgcng9Ii4zNCIgcnk9Ii4zNCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQuMTQgMTApIHJvdGF0ZSgtNDUpIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9zdmc+"
        },
        {
          "id": "arc",
          "name": "Arc",
          "key": "",
          "use": "Draws an individual curved segment with an adjustable arc.",
          "description": "Single quarter-circle stroke.",
          "prompt": "Create a single quarter-circle segment for a corner decoration.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-arc-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwOCkiPjxwYXRoIGQ9Ik0tODguNCwxLjRjMC4yLDAsMC4zLTAuMiwwLjQtMC40VjAuNGMwLTAuMi0wLjItMC40LTAuNC0wLjRsMCwwYy0xMC44LDAuMi0xOS40LDguOS0xOS42LDE5LjYgYzAsMC4yLDAuMiwwLjQsMC40LDAuNGgwLjdjMC4yLDAsMC4zLTAuMiwwLjQtMC40Qy0xMDYuNCw5LjctOTguMywxLjYtODguNCwxLjR6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvZz48L3N2Zz4="
        },
        {
          "id": "spiral",
          "name": "Spiral",
          "key": "",
          "use": "Draws a spiral path with progressively changing radius.",
          "description": "Curled line that winds inward.",
          "prompt": "Draw a spiral for a shell illustration using one drag.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-spiral-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgNjQpIj48cGF0aCBkPSJNMTIuNi00NS40Yy0wLjksMC0xLjctMC4yLTIuNi0wLjVjLTMuMS0xLjEtNC42LTQuNi0zLjUtNy42YzAuNS0xLjMsMS41LTIuMywyLjktMi44IGM0LjItMS41LDcsMi4yLDUuNyw1LjNjLTAuMiwwLjUtMC41LDAuOS0wLjksMS4yYy0wLjksMC43LTIuMSwxLTMuMSwwLjZjLTEtMC4zLTEuNy0xLjEtMS45LTIuMWMtMC40LTEuMiwwLjQtMi42LDEuNi0yLjkgYzAuNS0wLjEsMS0wLjEsMS41LDBjMC45LDAuMywxLjQsMS4yLDEuMiwyLjJjMCwwLjItMC4yLDAuMy0wLjQsMC4yYzAsMCwwLDAtMC4xLDBMMTIuNy01MmMtMC4xLDAtMC4yLTAuMi0wLjItMC4zIGMwLjEtMC43LTAuOC0xLjQtMS45LTAuNWMtMC4xLDAuMS0wLjIsMC4yLTAuMywwLjRjLTAuMywwLjgsMC4xLDEuOCwxLDIuMWMwLjYsMC4yLDEuMSwwLjIsMS43LTAuMWMxLjQtMC42LDEuOS0yLjUsMC40LTQuMyBjLTAuMi0wLjMtMC42LTAuNS0wLjktMC43Yy0xLjktMC43LTQuMSwwLjMtNC44LDIuMmMtMC42LDEuNS0wLjMsMy4zLDAuNiw0LjZjMC42LDAuOCwxLjMsMS4zLDIuMiwxLjdjMy4yLDEuMiw2LjctMC41LDcuOS0zLjYgYzAuOC0yLjIsMC42LTQuNy0wLjUtNi43Yy0xLjEtMS45LTIuOS0zLjItNS4xLTMuOGMtNS4yLTEuNS05LjcsMC44LTExLjcsNS45QzEtNTUsMC44LTU0LjksMC43LTU1bC0wLjUtMC4yQzAtNTUuMiwwLTU1LjQsMC01NS41IGMyLjItNS42LDcuMy04LjIsMTMtNi42YzIuMSwwLjYsNC45LDIuNiw1LjksNC42YzEuMiwyLjMsMS40LDUsMC41LDcuNEMxOC40LTQ3LjMsMTUuNi00NS40LDEyLjYtNDUuNEwxMi42LTQ1LjRMMTIuNi00NS40eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "rectangular-grid",
          "name": "Rectangular Grid",
          "key": "",
          "use": "Builds a grid made of rectangular cells.",
          "description": "Rectangle divided into rows and columns.",
          "prompt": "Create a grid with six rectangular columns and four rows.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-rectangular-grid-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MikiPjxwYXRoIGQ9Ik0tMTQyLjYsMS45aC0xOC44Yy0wLjMsMC0wLjYsMC4zLTAuNiwwLjZ2MTVjMCwwLjQsMC4zLDAuNiwwLjYsMC42aDE4LjggYzAuMywwLDAuNi0wLjMsMC42LTAuNnYtMTVDLTE0MiwyLjEtMTQyLjMsMS45LTE0Mi42LDEuOXogTS0xNDguMiwzLjFoNXYzLjhoLTVWMy4xTC0xNDguMiwzLjF6IE0tMTQzLjIsOC4xdjMuOGgtNVY4LjFILTE0My4yeiBNLTE1NC41LDMuMWg1djMuOGgtNVYzLjF6IE0tMTQ5LjUsOC4xdjMuOGgtNVY4LjFILTE0OS41eiBNLTE2MC44LDMuMWg1djMuOGgtNVYzLjF6IE0tMTU1LjgsOC4xdjMuOGgtNVY4LjFILTE1NS44eiBNLTE2MC44LDE2Ljl2LTMuOGg1djMuOEgtMTYwLjh6IE0tMTU0LjUsMTYuOXYtMy44aDV2My44SC0xNTQuNXogTS0xNDguMiwxNi45di0zLjhoNXYzLjhILTE0OC4yeiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "polar-grid",
          "name": "Polar Grid",
          "key": "",
          "use": "Builds a circular grid from concentric rings and radial divisions.",
          "description": "Circle with concentric rings and radial spokes.",
          "prompt": "Create circular construction guides with concentric rings and spokes.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-polar-grid-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMCwwQzQuNDgsMCwwLDQuNDgsMCwxMHM0LjQ4LDEwLDEwLDEwLDEwLTQuNDgsMTAtMTBTMTUuNTIsMCwxMCwwWm0wLDEuMTJjMS42OCwwLDMuMzMsLjQ4LDQuNzQsMS4zOWwtMS45MSwyLjYzYy0xLjc1LTEuMDMtMy45Mi0xLjAzLTUuNjYsMGwtMS45MS0yLjYzYzEuNDItLjkxLDMuMDYtMS4zOSw0Ljc0LTEuMzlabTQuNSw4Ljg4YzAsLjI4LS4wMywuNTctLjA4LC44NGwtMy41MS0xLjE0LDIuMTctMi45OGMuOTEsLjg1LDEuNDIsMi4wMywxLjQyLDMuMjhabS05LDBjMC0xLjI0LC41Mi0yLjQzLDEuNDItMy4yOGwyLjE3LDIuOTgtMy41MSwxLjE0Yy0uMDUtLjI4LS4wOC0uNTYtLjA4LS44NFptMy45NCwuNzd2My42OWMtMS41My0uMTktMi44NS0xLjE2LTMuNS0yLjU1bDMuNS0xLjE0Wm00LjYzLDEuMTRjLS42NiwxLjM5LTEuOTgsMi4zNS0zLjUsMi41NXYtMy42OWwzLjUsMS4xNFptLTQuMDctMi44N2wtMi4xNy0yLjk4YzEuMzUtLjc1LDIuOTktLjc1LDQuMzQsMGwtMi4xNywyLjk4Wm0tOC44NywuOTZjMC0yLjY0LDEuMTgtNS4xNSwzLjIyLTYuODNsMS45MiwyLjY0Yy0xLjUyLDEuMzUtMi4xOSwzLjQxLTEuNzUsNS4zOWwtMy4wOSwxYy0uMTktLjcyLS4yOC0xLjQ2LS4yOS0yLjJabS42MywzLjI3bDMuMS0xLjAxYy44MiwxLjg2LDIuNTcsMy4xMyw0LjU5LDMuMzN2My4yNmMtMy40Mi0uMjItNi40MS0yLjQtNy42OC01LjU4Wm04LjgxLDUuNTh2LTMuMjZjMi4wMi0uMiwzLjc3LTEuNDgsNC41OC0zLjMzbDMuMSwxLjAxYy0xLjI3LDMuMTktNC4yNiw1LjM2LTcuNjgsNS41OFptNC45My03LjY2Yy40My0xLjk4LS4yNC00LjA0LTEuNzUtNS4zOWwxLjkyLTIuNjRjMi42NiwyLjE4LDMuOCw1LjcxLDIuOTMsOS4wM2wtMy4wOS0xLjAxWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "rectangle",
      "slot": 8,
      "children": [
        {
          "id": "rectangle",
          "name": "Rectangle",
          "key": "M",
          "use": "Draws rectangles and squares.",
          "description": "Rectangular outline with square corners.",
          "prompt": "Drag out a square-cornered background panel for a flyer.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-rectangle-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MiAxMjgpIj48cGF0aCBkPSJNLTE2Mi0xMjYuMXYxNi4yYzAsMC4zLDAuMywwLjYsMC42LDAuNmgxOC44YzAuMywwLDAuNi0wLjMsMC42LTAuNnYtMTYuMiBjMC0wLjMtMC4zLTAuNi0wLjYtMC42aC0xOC44Qy0xNjEuNy0xMjYuNy0xNjItMTI2LjUtMTYyLTEyNi4xeiBNLTE0My4yLTExMC41aC0xNy41di0xNWgxNy41Vi0xMTAuNXoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTE0My4yLTExMC41aC0xNy41di0xNWgxNy41Vi0xMTAuNXoiIG9wYWNpdHk9IjAuMyIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvZz48L3N2Zz4="
        },
        {
          "id": "rounded-rectangle",
          "name": "Rounded Rectangle",
          "key": "",
          "use": "Draws a rectangle with rounded corners from the start.",
          "description": "Rectangular outline with rounded corners.",
          "prompt": "Draw a pill-shaped label with rounded corners in one drag.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-rounded-rectangle-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0MCAxMjgpIj48cGF0aCBkPSJNLTU0MC0xMjEuOHY3LjVjMCwyLjgsMi4yLDUsNSw1aDEwYzIuOCwwLDUtMi4yLDUtNXYtNy41YzAtMi44LTIuMi01LTUtNWgtMTAgQy01MzcuOC0xMjYuOC01NDAtMTI0LjUtNTQwLTEyMS44eiBNLTUyNC45LTExMC41aC0xMC4yYy0yLDAtMy42LTEuNi0zLjYtMy42di03LjhjMC0yLDEuNi0zLjYsMy42LTMuNmgxMC4yYzIsMCwzLjYsMS42LDMuNiwzLjYgdjcuOEMtNTIxLjItMTEyLjEtNTIyLjktMTEwLjUtNTI0LjktMTEwLjV6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS01MjQuOS0xMTAuNWgtMTAuMmMtMiwwLTMuNi0xLjYtMy42LTMuNnYtNy44YzAtMiwxLjYtMy42LDMuNi0zLjZoMTAuMmMyLDAsMy42LDEuNiwzLjYsMy42IHY3LjhDLTUyMS4yLTExMi4xLTUyMi45LTExMC41LTUyNC45LTExMC41eiIgb3BhY2l0eT0iMC4zIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "ellipse",
          "name": "Ellipse",
          "key": "L",
          "use": "Draws circles and ellipses.",
          "description": "Oval outline.",
          "prompt": "Draw the perfectly round outer boundary of a button.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-ellipse-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzNTApIj48cGF0aCBkPSJNLTEzNDAsMy4zYzUsMCw5LDMsOSw2LjdzLTQsNi43LTksNi43cy05LTMtOS02LjdTLTEzNDUsMy4zLTEzNDAsMy4zeiBNLTEzNDAsMi4zIGMtNS41LDAtMTAsMy41LTEwLDcuN3M0LjUsNy43LDEwLDcuN3MxMC0zLjUsMTAtNy43Uy0xMzM0LjUsMi4zLTEzNDAsMi4zTC0xMzQwLDIuM3oiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTEzNDAsMy4zYzUsMCw5LDMsOSw2LjdzLTQsNi43LTksNi43cy05LTMtOS02LjdTLTEzNDUsMy4zLTEzNDAsMy4zeiIgb3BhY2l0eT0iMC4zIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "polygon",
          "name": "Polygon",
          "key": "",
          "use": "Draws regular polygons with a chosen number of sides.",
          "description": "Six-sided outline.",
          "prompt": "Draw a regular hexagon for a honeycomb cell.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-polygon-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTI4KSI+PHBhdGggZD0iTTE5LjktMTE4LjNsLTQuNi03LjhjLTAuMS0wLjItMC4zLTAuMy0wLjYtMC4zSDUuMmMtMC4yLDAtMC40LDAuMS0wLjYsMC4zbC00LjYsNy43IGMtMC4xLDAuMi0wLjEsMC40LDAsMC42bDQuNiw3LjdjMC4xLDAuMiwwLjMsMC4zLDAuNiwwLjNoOS41YzAuMiwwLDAuNC0wLjEsMC42LTAuM2w0LjYtNy43QzIwLTExNy45LDIwLTExOC4xLDE5LjktMTE4LjMgTDE5LjktMTE4LjNMMTkuOS0xMTguM3ogTTE0LjQtMTEwLjhINS42TDEuMy0xMThsNC4zLTcuMmg4LjlsNC4zLDcuMkwxNC40LTExMC44TDE0LjQtMTEwLjh6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTE0LjQtMTEwLjhINS42TDEuMy0xMThsNC4zLTcuMmg4LjlsNC4zLDcuMkwxNC40LTExMC44TDE0LjQtMTEwLjh6IiBvcGFjaXR5PSIwLjMiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "star",
          "name": "Star",
          "key": "",
          "use": "Draws a star with adjustable points and inner and outer radii.",
          "description": "Five-pointed star outline.",
          "prompt": "Create a seven-pointed award star with a narrow inner radius.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-star-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MCAxOTIpIj48cGF0aCBkPSJNLTI2MC0xODkuNGwyLjUsNWw1LjUsMC44bC00LDMuOWwwLjksNS41bC00LjktMi42bC00LjksMi42bDAuOS01LjVsLTQtMy45bDUuNS0wLjggQy0yNjIuNC0xODQuNC0yNjAtMTg5LjQtMjYwLTE4OS40eiBNLTI2MC4zLTE5MS40bC0yLjksNS45bC02LjUsMC45Yy0wLjIsMC0wLjMsMC4yLTAuMywwLjRjMCwwLjEsMCwwLjEsMC4xLDAuMmw0LjcsNC42bC0xLjEsNi41IGMwLDAuMiwwLjEsMC4zLDAuMywwLjRjMC4xLDAsMC4xLDAsMC4yLDBsNS44LTMuMWw1LjgsMy4xYzAuMSwwLjEsMC4zLDAsMC40LTAuMWMwLTAuMSwwLTAuMSwwLTAuMmwtMS4xLTYuNWw0LjctNC42IGMwLjEtMC4xLDAuMS0wLjMsMC0wLjRjMC0wLjEtMC4xLTAuMS0wLjItMC4xbC02LjUtMWwtMi45LTUuOWMtMC4xLTAuMi0wLjMtMC4yLTAuNC0wLjFDLTI2MC4yLTE5MS41LTI2MC4zLTE5MS40LTI2MC4zLTE5MS40IEwtMjYwLjMtMTkxLjRMLTI2MC4zLTE5MS40eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMjYwLTE4OS40bDIuNSw1bDUuNSwwLjhsLTQsMy45bDAuOSw1LjVsLTQuOS0yLjZsLTQuOSwyLjZsMC45LTUuNWwtNC0zLjlsNS41LTAuOCBDLTI2Mi40LTE4NC40LTI2MC0xODkuNC0yNjAtMTg5LjR6IiBvcGFjaXR5PSIwLjMiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "flare",
          "name": "Flare",
          "key": "",
          "use": "Creates a lens flare with a luminous center, rings, and rays.",
          "description": "Overlapping rings and a solid circle.",
          "prompt": "Add a stylized lens flare to the sun in an illustration.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-flare%20tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0zLjc1LDEzLjYzYzEuNDUsMCwyLjYyLDEuMTgsMi42MiwyLjYyLDAsMS40NS0xLjE4LDIuNjItMi42MiwyLjYyLTEuNDUsMC0yLjYyLTEuMTctMi42Mi0yLjYyLDAtMS40NSwxLjE3LTIuNjIsMi42Mi0yLjYyaDBabTAtMS4xM0MxLjY4LDEyLjUsMCwxNC4xOCwwLDE2LjI1czEuNjgsMy43NSwzLjc1LDMuNzUsMy43NS0xLjY4LDMuNzUtMy43NS0xLjY4LTMuNzUtMy43NS0zLjc1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PGNpcmNsZSBjeD0iMTEuODgiIGN5PSI4LjEyIiByPSI1IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNMTguNzMsNC42N2MxLjItLjY3LDEuNjMtMi4yLC45NS0zLjQtLjY3LTEuMi0yLjItMS42My0zLjQtLjk1LS40LC4yMi0uNzMsLjU1LS45NSwuOTUsMS40MSwuODIsMi41OCwxLjk5LDMuNCwzLjRaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTAuNjMsMEM1LjQ1LDAsMS4yNSw0LjIsMS4yNSw5LjM4YzAsMS4yMywuMjQsMi40NCwuNzEsMy41OCwuMzMtLjE4LC42OS0uMzEsMS4wNi0uMzhDMS4yNiw4LjM3LDMuMjMsMy41NCw3LjQzLDEuNzcsMTEuNjMsMCwxNi40NywxLjk4LDE4LjIzLDYuMThjMS43Nyw0LjItLjIxLDkuMDQtNC40MSwxMC44LTIuMDUsLjg2LTQuMzUsLjg2LTYuNCwwLS4wNywuMzctLjIsLjczLS4zOCwxLjA2LDQuNzksMS45NywxMC4yNy0uMzEsMTIuMjQtNS4wOSwxLjk3LTQuNzktLjMxLTEwLjI3LTUuMDktMTIuMjRDMTMuMDYsLjI0LDExLjg1LDAsMTAuNjMsMFoiIG9wYWNpdHk9Ii42Ii8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "paintbrush",
      "slot": 9,
      "children": [
        {
          "id": "paintbrush",
          "name": "Paintbrush",
          "key": "B",
          "use": "Applies a brush appearance along a freehand path.",
          "description": "Brush with a tapered handle and bristles.",
          "prompt": "Draw a flowing brush stroke using the selected calligraphic brush.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-paintbrush-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0KSI+PHBhdGggZD0iTS00Ny41LDEyYy0wLjktMC4yLTEuOSwwLjEtMi42LDAuN2MtMC44LDAuOS0xLjMsMS45LTEuNywyLjljLTAuMywxLjItMC42LDIuMy0yLjEsMyBjLTAuMiwwLjEtMC4zLDAuMy0wLjIsMC40YzAsMC4yLDAuMiwwLjQsMC40LDAuNGMwLjQsMC4xLDAuOCwwLjIsMS4yLDAuMmMxLjYsMC4yLDQuNiwwLjUsNi43LTFjMC44LTAuNSwxLjgtMS44LDEuNy0yLjggQy00NC4xLDEzLjktNDUuNSwxMi4zLTQ3LjUsMTJMLTQ3LjUsMTJ6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS00Mi45LDEzLjljNC41LTUuMSwxMC4xLTEyLjEsOC42LTEzLjVjLTEuNS0xLjUtNy42LDUuNC0xMi4xLDEwLjMgQy00NC44LDExLjItNDMuNiwxMi40LTQyLjksMTMuOUwtNDIuOSwxMy45eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "blob-brush",
          "name": "Blob Brush",
          "key": "Shift+B",
          "use": "Paints filled vector shapes that can merge with compatible neighboring shapes.",
          "description": "Brush passing over an outlined shape.",
          "prompt": "Paint a solid patch onto a matching filled shape so the two silhouettes merge.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-blob-brush-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMC4wNiw4LjA4Yy0uNzktLjE3LTEuNjIsMC0yLjI4LC40OS0uNiwuNTQtMS4wNywxLjIxLTEuMzYsMS45Ni0uNDUsLjk2LS44OCwxLjg2LTIuMjUsMi4yOS0uMTksLjA2LS4zLC4yNi0uMjQsLjQ1LC4wNCwuMTEsLjEyLC4yLC4yNCwuMjQsLjI4LC4wOSwuNjEsLjE4LC45NywuMjUsMS4yOSwuMjgsMy43NCwuNTgsNS43MS0uNTMsLjcyLS4zOCwxLjIzLTEuMDUsMS40MS0xLjg0LC4zMS0xLjUyLS42Ny0zLTIuMTktMy4zMloiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMC45MSw2Ljg4YzEuMiwuMzcsMi4xNSwxLjI4LDIuNTksMi40NSwxLjQyLTEuNTgsNS4yMi02LjAzLDYuNS03LjYyaC00LjIzYy0xLjQzLDEuNDYtMy40NywzLjY2LTQuODYsNS4xN1oiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNy4yNSw2LjdjLS4yNiwuMy0uNTEsLjU5LS43NiwuODgsLjAyLC4wOCwuMDYsLjE2LC4wNywuMjQsLjU5LDIuNzUtMS4xNyw1LjQ2LTMuOTIsNi4wNS0uMTYsLjAzLS4zMywuMDYtLjQ5LC4wOHYzLjI0SDEuMVY3LjI0SDYuOGMuNzEtMi4wNSwyLjYzLTMuNDIsNC44LTMuNDMsLjIsMCwuNDEsLjAxLC42MSwuMDQsLjI2LS4yOCwuNTMtLjU3LC44LS44NS0uNDYtLjEzLS45My0uMTktMS40MS0uMTktMi4yOCwwLTQuMzcsMS4yOC01LjQxLDMuMzFILjU1Yy0uMzEsMC0uNTUsLjI1LS41NSwuNTV2MTEuMDVjMCwuMzEsLjI1LC41NSwuNTUsLjU1SDEyLjcxYy4zMSwwLC41NS0uMjUsLjU1LS41NXYtM2MyLjYxLS43NCw0LjQyLTMuMTMsNC40Mi01Ljg0LDAtLjE5LS4wMS0uMzgtLjAzLS41Ni0uMDUtLjU2LS4xOS0xLjExLS40LTEuNjNaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTYuNSw3LjU4aDBjLS4xMS0uNDEtLjI3LS43OS0uNDgtMS4xNS0xLjAxLDEuMTgtMS45NiwyLjI3LTIuNTMsMi45LS40NC0xLjE4LTEuMzktMi4wOC0yLjU5LTIuNDUsLjczLS43OCwxLjYyLTEuNzUsMi41Mi0yLjcxLS4zOS0uMTYtLjgtLjI2LTEuMjItLjMyaDBjLS4wNiwwLS4xMy0uMDEtLjE5LS4wMi0uMTQtLjAxLS4yOC0uMDItLjQxLS4wMi0uMiwwLS40LC4wMS0uNiwuMDQtLjEsLjAxLS4yLC4wMy0uMywuMDUtMS44MSwuMzItMy4zLDEuNi0zLjksMy4zNEgxLjF2OS45NEgxMi4xNXYtMy4yNGMuMzgtLjA0LC43NS0uMTMsMS4xLS4yNSwxLjY3LS41OCwyLjkxLTEuOTgsMy4zLTMuN2gwYy4wNC0uMTcsLjA2LS4zMywuMDgtLjUsMC0uMDMsMC0uMDUsMC0uMDgsLjAyLS4xOCwuMDMtLjM1LC4wMy0uNTMsMC0uMzYtLjA0LS43Mi0uMTItMS4wOC0uMDItLjA4LS4wNS0uMTYtLjA3LS4yNFptLTQuMjUsMy44MmMtLjE4LC43OS0uNjksMS40Ni0xLjQxLDEuODQtMS45NywxLjEtNC40MiwuOC01LjcxLC41My0uMzYtLjA4LS42OC0uMTctLjk3LS4yNS0uMTktLjA2LS4zLS4yNi0uMjQtLjQ1LC4wNC0uMTEsLjEyLS4yLC4yNC0uMjQsMS4zNy0uNDMsMS44LTEuMzMsMi4yNS0yLjI5LC4yOS0uNzUsLjc2LTEuNDMsMS4zNi0xLjk2LC42Ni0uNDgsMS40OC0uNjUsMi4yOC0uNDksMS41MiwuMzEsMi41LDEuOCwyLjE5LDMuMzFaIiBvcGFjaXR5PSIuMyIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "shaper",
      "slot": 10,
      "children": [
        {
          "id": "shaper",
          "name": "Shaper",
          "key": "Shift+N",
          "use": "Recognizes rough geometric gestures as vector shapes and combines shapes with scribbles.",
          "description": "Drawing tip next to a circular outline.",
          "prompt": "Sketch a loose circle and have Illustrator recognize it as a geometric shape.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-shaper-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNy42OSw0LjA3Yy4zNy0uMzcsLjk4LS4zNywxLjM1LDBsLjY4LC42OGMuMzcsLjM3LC4zNywuOTgsMCwxLjM1TDExLjYxLDE0LjIxbC0xLjUyLDIuMjdjLS4wNCwuMDUtLjA5LC4wOS0uMTUsLjFsLTMuNCwuNjcsLjY4LTMuMzJjLjAxLS4wNiwuMDUtLjExLC4xLS4xNWwyLjI2LTEuNkwxNy42OSw0LjA3WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTUuOTEsMTMuNjZjLjA4LS4zOSwuMzEtLjc0LC42My0uOTdsMi4xNy0xLjU0LDIuNjItMi42MkMxMC4xOCwxLjE4LDEuMDQsNC4xNywxLjExLDcuOGMtLjI0LDEuNzIsLjIyLDMuNDYsMS4yNyw0Ljg0LC42LC44MSwyLjA2LDEuMSwzLjM5LDEuNzVsLjE1LS43M1oiIG9wYWNpdHk9Ii4zIi8+PHBhdGggZD0iTTUuNzYsMTQuMzhjLTEuMzMtLjY1LTIuNzktLjk0LTMuMzktMS43NS0xLjA1LTEuMzgtMS41MS0zLjEyLTEuMjctNC44NC0uMDctMy42Miw5LjA3LTYuNjEsMTAuMjMsLjc0bC41NC0uNTRDMTAuNTEtMS4xMSwuMjgsMy40NiwwLDguMDRjMCwxLjgyLS4xLDMuNjgsMS45LDUuNjgsLjY5LC42OSwyLjI2LDEuMTYsMy42MywxLjc4bC4yMy0xLjExWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "pencil",
          "name": "Pencil",
          "key": "N",
          "use": "Draws or redraws a freehand vector path.",
          "description": "Slanted pencil with a pointed tip.",
          "prompt": "Trace a hand-drawn signature into a simple vector path with a continuous stroke.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-pencil-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MDQpIj48cGF0aCBkPSJNLTEzOTIuNCwzLjdsLTkuNyw5LjZjLTAuMSwwLjEtMC4xLDAuMi0wLjIsMC4zbC0xLjcsNS44YzAsMC4zLDAuMiwwLjUsMC41LDAuNWMwLDAsMCwwLDAsMCBjMC4yLDAsNC45LTEuNSw1LjgtMS43YzAuMSwwLDAuMi0wLjEsMC4zLTAuMmw5LjYtOS42TC0xMzkyLjQsMy43eiBNLTEzOTguMSwxNy4xYy0xLjQsMC40LTMuMSwwLjktNC4yLDEuM2wxLjMtNC4yIEMtMTQwMS4xLDE0LjItMTM5OC4xLDE3LjEtMTM5OC4xLDE3LjF6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS0xMzg0LjIsMy44bC0zLjYtMy42Yy0wLjEtMC4xLTAuMy0wLjItMC41LTAuMmgwYy0wLjIsMC0wLjQsMC4xLTAuNiwwLjJsLTIuNiwyLjZsNC43LDQuNyBsMi42LTIuNmMwLjEtMC4yLDAuMi0wLjMsMC4yLTAuNkMtMTM4NCw0LjItMTM4NC4xLDQtMTM4NC4yLDMuOEwtMTM4NC4yLDMuOHoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "smooth",
          "name": "Smooth",
          "key": "",
          "use": "Reduces bumps along a selected path by drawing over it.",
          "description": "Slanted pencil with a striped shaft.",
          "prompt": "Soften a bumpy stretch of a selected outline by brushing along it.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-smooth-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MiAxOTIpIj48cGF0aCBkPSJNLTE1Mi45LTE4NS45bC0yLjMsMi4zYzAsMS4zLDAuMSw1LjEsMi44LDYuN2wyLjctMi43Qy0xNTItMTgxLjItMTUyLjctMTgzLjktMTUyLjktMTg1LjkgTC0xNTIuOS0xODUuOXoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTE0OS4xLTE4OS42bC0yLjMsMi4zYzAsMS4zLDAuMSw1LjEsMi44LDYuN2wyLjctMi43Qy0xNDguMy0xODQuOS0xNDguOS0xODcuNy0xNDkuMS0xODkuNiBMLTE0OS4xLTE4OS42eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTQyLjItMTg4LjJsLTMuNi0zLjZjLTAuMi0wLjEtMC4zLTAuMi0wLjUtMC4yaDBjLTAuMiwwLTAuNCwwLjEtMC42LDAuMmwtMC42LDAuNiBjMCwxLjMsMC4xLDUuMSwyLjgsNi43bDIuNi0yLjZjMC4xLTAuMiwwLjItMC40LDAuMi0wLjZDLTE0Mi0xODcuOC0xNDIuMS0xODgtMTQyLjItMTg4LjJMLTE0Mi4yLTE4OC4yeiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTU2LjYtMTgyLjFsLTMuNSwzLjVjLTAuMSwwLjEtMC4xLDAuMi0wLjIsMC4zbC0xLjgsNS45YzAsMC4zLDAuMiwwLjUsMC41LDAuNWMwLDAsMCwwLDAsMCBjMC4yLDAsNC45LTEuNSw1LjgtMS43YzAuMSwwLDAuMi0wLjEsMC4zLTAuMmwxLjktMS45Qy0xNTUuOC0xNzcuNC0xNTYuNS0xODAuMi0xNTYuNi0xODIuMUwtMTU2LjYtMTgyLjF6IE0tMTYwLjQtMTczLjZsMS4zLTQuMiBsMywyLjlDLTE1Ny41LTE3NC41LTE1OS4yLTE3NC0xNjAuNC0xNzMuNnoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "path-eraser",
          "name": "Path Eraser",
          "key": "",
          "use": "Erases the length of a selected path that you trace over.",
          "description": "Pencil reversed with its eraser at lower left.",
          "prompt": "Rub along a stretch of a selected open path to remove that stretch.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-path-eraser-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEzNTApIj48cGF0aCBkPSJNLTEzNDkuOCwxNi4ybDMuNiwzLjZjMC4xLDAuMSwwLjMsMC4yLDAuNSwwLjJoMGMwLjIsMCwwLjQtMC4xLDAuNi0wLjJsMi40LTIuNGwtNC43LTQuNyBsLTIuNCwyLjRjLTAuMSwwLjEtMC4yLDAuNC0wLjIsMC42Qy0xMzUwLDE1LjgtMTM0OS45LDE2LTEzNDkuOCwxNi4yTC0xMzQ5LjgsMTYuMnoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTEzNDEuNSwxNi4ybDkuNi05LjZjMC4xLTAuMSwwLjEtMC4yLDAuMi0wLjNsMS43LTUuOGMwLTAuMy0wLjItMC41LTAuNS0wLjVjMCwwLDAsMCwwLDAgYy0wLjIsMC00LjksMS41LTUuOCwxLjdjLTAuMSwwLTAuMiwwLjEtMC4zLDAuMmwtOS42LDkuNkwtMTM0MS41LDE2LjJ6IE0tMTMzMS42LDEuNmwtMS4zLDQuMmwtMy0yLjkgQy0xMzM0LjUsMi41LTEzMzIuOCwyLTEzMzEuNiwxLjZ6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvZz48L3N2Zz4="
        },
        {
          "id": "join",
          "name": "Join",
          "key": "",
          "use": "Joins nearby open paths and trims excess segments with a brush stroke.",
          "description": "Brush beside two intersecting arcs.",
          "prompt": "Brush across two overlapping line ends to trim the excess and connect them.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-join-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik03LjMsOS41NmMxLjItMi4yMSwyLjIxLTQuNTEsMy4wMi02Ljg5LC4wNS0uMTQtLjAzLS4yOS0uMTctLjM0bC0uNC0uMTNjLS4xNC0uMDQtLjI4LC4wMy0uMzMsLjE3LS43NCwyLjE5LTEuNjYsNC4zMS0yLjc0LDYuMzUsLjIxLC4yOCwuNDIsLjU2LC42MiwuODVaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik02LjY4LDguNzJDNC45Nyw2LjQxLDIuOTUsNC4zNCwuNjcsMi41OGMtLjEyLS4wOS0uMjgtLjA2LS4zNywuMDVoMEwuMDUsMi45N2MtLjA5LC4xMS0uMDYsLjI4LC4wNSwuMzZoMGMyLjMxLDEuODEsNC4zNSwzLjkzLDYuMDcsNi4zMS0xLjUsMi42OC0zLjMxLDUuMTctNS4zNyw3LjQ0LS4xLC4xMS0uMDksLjI3LC4wMSwuMzdoMGwuMzEsLjI5Yy4xMSwuMSwuMjgsLjA5LC4zOC0uMDIsMi4wMi0yLjIxLDMuNzktNC42Myw1LjI5LTcuMjIsLjE4LS4zMSwuMzUtLjYyLC41Mi0uOTQtLjItLjI5LS40MS0uNTctLjYyLS44NFoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMi43MSwxMC40OGMtLjc2LS4xNi0xLjU1LDAtMi4xOCwuNDYtLjU4LC41MS0xLjAyLDEuMTYtMS4zLDEuODgtLjQzLC45MS0uODUsMS43OC0yLjE1LDIuMTktLjE4LC4wNi0uMjksLjI1LS4yMywuNDMsLjAzLC4xMSwuMTIsLjE5LC4yMywuMjMsLjI3LC4wOSwuNTgsLjE3LC45MiwuMjQsMS4yMywuMjYsMy41OCwuNTUsNS40Ni0uNSwuNjktLjM2LDEuMTgtMSwxLjM1LTEuNzYsLjMtMS40NS0uNjQtMi44Ny0yLjA5LTMuMTdaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMjAsMi42NmMtMS45MSwxLjctNC4zMyw0LjM2LTYuNDgsNi42NywxLjE1LC4zNSwyLjA2LDEuMjIsMi40OCwyLjM1LDEuMzYtMS41MiwyLjc4LTMuMTQsNC00LjY3VjIuNjZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOS4yMiwxMi44MmwuMDctLjE1Yy0uNjEtMS4wNy0xLjI4LTIuMTEtMS45OS0zLjExLS4xNywuMzEtLjM0LC42My0uNTIsLjk0LC43MiwxLjAzLDEuMzgsMi4wOSwxLjk4LDMuMTksLjE3LS4yOCwuMzItLjU3LC40NS0uODdaIiBvcGFjaXR5PSIuNiIvPjwvZz48L3N2Zz4="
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
          "key": "Shift+E",
          "use": "Brushes away portions of vector artwork along the dragged stroke.",
          "description": "Tilted block eraser.",
          "prompt": "Brush a small opening through the filled shapes of a stencil.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-eraser-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS44Myw4LjA2TDExLjk0LC4xN2MtLjIzLS4yMy0uNjEtLjIzLS44NCwwTDMuMDcsOC4yMWMtLjIzLC4yMy0uMjMsLjYxLDAsLjg0bC40MiwuNDJMLjM1LDEyLjZjLS40NiwuNDYtLjQ2LDEuMjEsMCwxLjY4bDUuMzcsNS4zN2MuNDYsLjQ2LDEuMjEsLjQ2LDEuNjgsMGwzLjE0LTMuMTQsLjQyLC40MmMuMjMsLjIzLC42MSwuMjMsLjg0LDBsOC4wMy04LjAzYy4yMy0uMjMsLjIzLS42MSwwLS44NFpNNi41NiwxOC44MkwxLjE4LDEzLjQ0bDMuMTQtMy4xNCw1LjM3LDUuMzctMy4xNCwzLjE0WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "scissors",
          "name": "Scissors",
          "key": "C",
          "use": "Cuts a path at the anchor or segment you click.",
          "description": "Pair of scissors.",
          "prompt": "Open a closed outline precisely at one chosen anchor.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-scissors-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNi41NywxMi4zNnMuMDEtLjAxLC4wMS0uMDJjLTEuNjYtLjAxLTMuMTktLjg4LTQuMDctMi4yOSwwLS4wMi0uMDMtLjAzLS4wNC0uMDQsLjAxLS4wMiwuMDMtLjAzLC4wNC0uMDQsLjg3LTEuNDEsMi40MS0yLjI3LDQuMDctMi4yOSwwLDAsMC0uMDEtLjAxLS4wMiwxLjg2LC4wMywzLjQtMS40NSwzLjQzLTMuMzEsLjAzLTEuODYtMS40NS0zLjQtMy4zMS0zLjQzLTEuODYtLjAzLTMuNCwxLjQ1LTMuNDMsMy4zMS0uMDIsLjk2LC4zNywxLjg3LDEuMDcsMi41MmwtMy42OCwxLjk2TDMuNDcsNC45MWMtLjY4LS4zNi0xLjQ5LS4zNi0yLjE2LC4wMWwtMS4zMSwuNzEsOC4yMiw0LjM4TDAsMTQuMzlsMS4zMSwuNzFjLjY3LC4zNywxLjQ5LC4zNywyLjE2LC4wMWw3LjE4LTMuODIsMy42OCwxLjk2Yy0xLjM1LDEuMjctMS40MiwzLjM5LS4xNiw0Ljc0LDEuMjcsMS4zNSwzLjM5LDEuNDIsNC43NCwuMTYsMS4zNS0xLjI3LDEuNDItMy4zOSwuMTYtNC43NC0uNjUtLjY5LTEuNTYtMS4wOC0yLjUxLTEuMDZabS4yMS0xMC4yN2MxLjIzLC4wOSwyLjE2LDEuMTYsMi4wOCwyLjM5cy0xLjE2LDIuMTYtMi4zOSwyLjA4LTIuMTYtMS4xNi0yLjA4LTIuMzloMGMuMDktMS4yNCwxLjE2LTIuMTYsMi4zOS0yLjA4Wm0wLDE1Ljg1Yy0xLjIzLC4wOS0yLjMxLS44NC0yLjM5LTIuMDdzLjg0LTIuMzEsMi4wNy0yLjM5YzEuMjMtLjA5LDIuMzEsLjg0LDIuMzksMi4wN2gwYy4wOSwxLjI0LS44NCwyLjMxLTIuMDcsMi4zOVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "knife",
          "name": "Knife",
          "key": "",
          "use": "Slices filled artwork into separate shapes along a drawn cut.",
          "description": "Notched blade.",
          "prompt": "Slice a filled pear into two separately selectable pieces with a curved cut.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-knife-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS40NCwxLjExaC03LjU1Yy0uMTUsMC0uMjksLjA2LS4zOSwuMTZsLTIuMjIsMi4yMmMtLjIyLC4yMi0uMjIsLjU3LDAsLjc5bC4zNiwuMzZMLjMzLDEzLjk3Yy0uMjEsLjIxLS4zMywuNDktLjMzLC43OXYzLjU4YzAsLjMxLC4yNSwuNTYsLjU2LC41NkgzLjMzYy42MSwwLDEuMTEtLjUsMS4xMS0xLjExdi0xLjExaDEuMTFjLjYxLDAsMS4xMS0uNSwxLjExLTEuMTF2LTEuMTFoMS4xMWMuNjEsMCwxLjExLS41LDEuMTEtMS4xMXYtMS4xMWgxLjExYy42MSwwLDEuMTEtLjUsMS4xMS0xLjExdi0xLjExaDEuMTFjLjYxLDAsMS4xMS0uNSwxLjExLTEuMTF2LS41NmwxLjI3LDEuMjdjLjIyLC4yMiwuNTcsLjIyLC43OSwwbC42My0uNjNjLjM3LS4zNywuNDMtLjk2LC4xNC0xLjRsLS4xLS4xNWMtLjI5LS40NC0uMjQtMS4wMywuMTQtMS40bDMuNjQtMy42NGMuMS0uMSwuMTYtLjI1LC4xNi0uMzl2LS4zM2MwLS4zMS0uMjUtLjU2LS41Ni0uNTZabS03LjIyLDcuNzhoLTEuMTFjLS42MSwwLTEuMTEsLjUtMS4xMSwxLjExdjEuMTFoLTEuMTFjLS42MSwwLTEuMTEsLjUtMS4xMSwxLjExdjEuMTFoLTEuMTFjLS42MSwwLTEuMTEsLjUtMS4xMSwxLjExdjEuMTFoLTEuMTFjLS42MSwwLTEuMTEsLjUtMS4xMSwxLjExdjEuMTFIMS4xMXYtMy4xOEwxMC4zNSw1LjM1bDEuODcsMS44N3YxLjY3Wm0yLjIyLTQuNDRjLS42MSwwLTEuMTEtLjUtMS4xMS0xLjExcy41LTEuMTEsMS4xMS0xLjExLDEuMTEsLjUsMS4xMSwxLjExLS41LDEuMTEtMS4xMSwxLjExWiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "rotate",
      "slot": 12,
      "children": [
        {
          "id": "rotate",
          "name": "Rotate",
          "key": "R",
          "use": "Rotates artwork around a chosen reference point.",
          "description": "Circular arrow with a dotted lower half.",
          "prompt": "Swing a clock hand around the pivot at its base.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-rotate-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxjaXJjbGUgY3g9IjE1LjI5IiBjeT0iMTcuNTkiIHI9Ii42OSIgZmlsbD0iY3VycmVudENvbG9yIi8+PGNpcmNsZSBjeD0iMTcuNTQiIGN5PSIxNS4xNyIgcj0iLjY5IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSIxMi4zMyIgY3k9IjE5LjAxIiByPSIuNjkiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9IjkuMDgiIGN5PSIxOS4zMSIgcj0iLjY5IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSI1LjkxIiBjeT0iMTguNDgiIHI9Ii42OSIgZmlsbD0iY3VycmVudENvbG9yIi8+PGNpcmNsZSBjeD0iMy4yIiBjeT0iMTYuNTkiIHI9Ii42OSIgZmlsbD0iY3VycmVudENvbG9yIi8+PGNpcmNsZSBjeD0iMS4zOCIgY3k9IjEzLjk4IiByPSIuNjkiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik05Ljg0LDBDNy4yLDAsNC42NywxLjA0LDIuOCwyLjkxTC42NiwxLjQ0Yy0uMTQtLjEtLjM0LS4wNi0uNDMsLjA4LS4wNCwuMDYtLjA2LC4xNC0uMDUsLjIxbC42Niw2LjM4LDYuMTgtMS42N2MuMTctLjA1LC4yNi0uMjIsLjIyLS4zOC0uMDItLjA3LS4wNi0uMTMtLjEyLS4xN2wtMi4wOS0xLjQ0YzEuNTMtMS4yNiwzLjQ1LTEuOTUsNS40My0xLjkzLDQuNDgsMCw4LjEyLDMuNCw4LjEyLDcuNTR2LjAyYzAsLjYzLS4wOCwxLjI2LS4yMSwxLjg4LS4xLC4zMywuMDksLjY4LC40MywuNzgsLjMzLC4xLC42OC0uMDksLjc4LS40MywwLS4wMywuMDItLjA3LC4wMi0uMUMyMC43OSw2LjgsMTcuNDEsMS40NiwxMi4wMywuMjQsMTEuMzEsLjA4LDEwLjU4LDAsOS44NCwwWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "reflect",
          "name": "Reflect",
          "key": "O",
          "use": "Mirrors artwork across an axis.",
          "description": "Two opposing triangles divided by a dotted line.",
          "prompt": "Reflect one butterfly wing across a vertical line to make a mirror image.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-reflect-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLDE2LjA1bDYuNjQtNi42NEwxLDIuNzdjLS4yMy0uMjMtLjYtLjIzLS44MywwQy4wNiwyLjg4LDAsMy4wMywwLDMuMThWMTUuNjRjMCwuMzIsLjI2LC41OSwuNTksLjU5LC4xNiwwLC4zMS0uMDYsLjQyLS4xN1ptLjE3LTEuOTRWNC43MWw0LjcxLDQuNzFMMS4xOCwxNC4xMloiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0yMCwzLjE4VjE1LjY0YzAsLjMyLS4yNiwuNTktLjU5LC41OS0uMTYsMC0uMzEtLjA2LS40Mi0uMTdsLTYuNjQtNi42NCw2LjY0LTYuNjRjLjIzLS4yMywuNi0uMjMsLjgzLDAsLjExLC4xMSwuMTcsLjI2LC4xNywuNDJaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cmVjdCB4PSI5LjQxIiB5PSIxNy42NSIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOS40MSIgeT0iMTUuMjkiIHdpZHRoPSIxLjE4IiBoZWlnaHQ9IjEuMTgiIHJ4PSIuMjkiIHJ5PSIuMjkiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxyZWN0IHg9IjkuNDEiIHk9IjEyLjk0IiB3aWR0aD0iMS4xOCIgaGVpZ2h0PSIxLjE4IiByeD0iLjI5IiByeT0iLjI5IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cmVjdCB4PSI5LjQxIiB5PSIxMC41OSIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOS40MSIgeT0iOC4yNCIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOS40MSIgeT0iNS44OCIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOS40MSIgeT0iMy41MyIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOS40MSIgeT0iMS4xOCIgd2lkdGg9IjEuMTgiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "scale",
      "slot": 13,
      "children": [
        {
          "id": "scale",
          "name": "Scale",
          "key": "S",
          "use": "Resizes artwork relative to a reference point.",
          "description": "Two overlapping squares with an arrow.",
          "prompt": "Enlarge a symbol around its lower-left corner.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-scale-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS40NCwxLjExSDVjLS4zMSwwLS41NiwuMjUtLjU2LC41NnY3LjIySC41NmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djguODljMCwuMzEsLjI1LC41NiwuNTYsLjU2SDEwLjU2Yy4zMSwwLC41Ni0uMjUsLjU2LS41NnYtMy44OWg4LjMzYy4zMSwwLC41Ni0uMjUsLjU2LS41NlYxLjY3YzAtLjMxLS4yNS0uNTYtLjU2LS41NlpNMTAsMTcuNzhIMS4xMXYtNy43OGgzLjMzdjMuODljMCwuMzEsLjI1LC41NiwuNTYsLjU2aDV2My4zM1ptMC00LjQ0SDUuNTZ2LTMuMzNoNC40NHYzLjMzWm04Ljg5LDBoLTcuNzh2LTMuODljMC0uMzEtLjI1LS41Ni0uNTYtLjU2SDUuNTZWMi4yMmgxMy4zM1YxMy4zM1oiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEyLjQ5LDcuODNsMi44NS0yLjg1LTEuMS0xLjFjLS4xMS0uMTEtLjExLS4yOCwwLS4zOSwuMDUtLjA1LC4xMi0uMDgsLjItLjA4aDMuMjZ2My4yNmMwLC4xNS0uMTIsLjI4LS4yOCwuMjgtLjA3LDAtLjE0LS4wMy0uMi0uMDhsLTEuMS0xLjEtMi44NSwyLjg1Yy0uMTEsLjExLS4yOCwuMTEtLjM5LDBsLS4zOS0uNGMtLjExLS4xMS0uMTEtLjI4LDAtLjM5WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "shear",
          "name": "Shear",
          "key": "",
          "use": "Slants an object along an axis.",
          "description": "Slanted block and an arrow.",
          "prompt": "Skew a rectangle sideways into a parallelogram.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-shear-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0zLjgyLDIuMTRoNi43NlYuNWMwLS4xNiwuMTMtLjI5LC4yOS0uMjksLjA4LDAsLjE1LC4wMywuMjEsLjA5bDIuNDQsMi40NC0yLjQ0LDIuNDRjLS4xMSwuMTItLjMsLjEyLS40MiwwLS4wNi0uMDYtLjA5LS4xMy0uMDktLjIxdi0xLjY0SDMuODJjLS4xNiwwLS4yOS0uMTMtLjI5LS4yOXYtLjU5YzAtLjE2LC4xMy0uMjksLjI5LS4yOVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE5LjQxLDYuODVIMTEuMzhjLS4yMSwwLS40MSwuMTEtLjUxLC4zbC0yLjYzLDQuNDFWNy40NGMwLS4zMi0uMjYtLjU5LS41OS0uNTlILjU5Yy0uMzIsMC0uNTksLjI2LS41OSwuNTl2MTEuNzZjMCwuMzIsLjI2LC41OSwuNTksLjU5SDEyLjM5Yy4yMSwwLC40LS4xMSwuNTEtLjI5bDcuMDMtMTEuNzZjLjE3LS4yOCwuMDgtLjY0LS4yLS44MS0uMDktLjA1LS4yLS4wOC0uMy0uMDhaTTEuMTgsOC4wM0g3LjA2djUuNDhsLTMuMDMsNS4xMUgxLjE4VjguMDNaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "reshape",
          "name": "Reshape",
          "key": "",
          "use": "Repositions part of a path while preserving its overall continuity.",
          "description": "Pointer beneath a curved path with square ends.",
          "prompt": "Pull part of a selected open path outward while leaving its end anchors in place.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-reshape-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik05LDcuNTN2MTAuM2MwLC4xNCwuMTEsLjI1LC4yNSwuMjUsLjA3LDAsLjEzLS4wMywuMTgtLjA3bDMuMDctMy4wOGgzLjljLjE0LDAsLjI1LS4xMSwuMjUtLjI1LDAtLjA2LS4wMy0uMTMtLjA3LS4xN2wtNy4xNS03LjE1Yy0uMS0uMS0uMjYtLjEtLjM1LDAtLjA1LC4wNS0uMDcsLjExLS4wNywuMThaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xOS43NSwxLjkzaC0yLjVjLS4xNCwwLS4yNSwuMTEtLjI1LC4yNXYyLjVjMCwuMTQsLjExLC4yNSwuMjUsLjI1aC41NGMtMS4zNCwxLjktMy4zMywzLjI1LTUuNTksMy43OWwuNzMsLjc0YzIuNDctLjczLDQuNTgtMi4zNCw1Ljk0LTQuNTJoLjg3Yy4xNCwwLC4yNS0uMTEsLjI1LS4yNVYyLjE4YzAtLjE0LS4xMS0uMjUtLjI1LS4yNVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTgsOC43NmMtMi4zNC0uNTEtNC40MS0xLjg4LTUuNzktMy44M2guNTRjLjE0LDAsLjI1LS4xMSwuMjUtLjI1VjIuMThjMC0uMTQtLjExLS4yNS0uMjUtLjI1SC4yNWMtLjE0LDAtLjI1LC4xMS0uMjUsLjI1djIuNWMwLC4xNCwuMTEsLjI1LC4yNSwuMjVoLjg3YzEuNTMsMi40Nyw0LjAyLDQuMTksNi44OCw0Ljc2di0uOTJaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "width",
      "slot": 14,
      "children": [
        {
          "id": "width",
          "name": "Width",
          "key": "Shift+W",
          "use": "Adjusts the width of a stroke locally along its path.",
          "description": "Variable-width stroke with handles.",
          "prompt": "Thicken a single stretch of an existing stroke while keeping its ends narrow.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-width-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNy4yMyw2LjQyYy0xLjE3LS4wNS0yLjMyLC40MS0zLjY2LDEuODgtMS4xNiwxLjE5LTIuOTQsMS41My00LjQ1LC44NGwyLjU3LTIuNTdjLjIzLC4xMiwuNDgsLjE5LC43NCwuMTksLjksMCwxLjYyLS43MywxLjYyLTEuNjJzLS43My0xLjYyLTEuNjItMS42Mi0xLjYyLC43My0xLjYyLDEuNjJjMCwuMjYsLjA3LC41MiwuMTksLjc0bC0yLjcsMi43Yy0uMjEtLjItLjM2LS40Ni0uNDQtLjc0LS4zNS0xLjU4LS45MS01LjMyLTMuMjQtNS40MVMxLjQ2LDUuNzEsMi40NSw2Ljc2Yy4zNCwuMzYsMS4wMS0yLjQxLDIuMTYtMi4xNiwxLjEsLjI0LTEuOTQsNS4zMy0uODMsOC40OWwtMS40MiwxLjQyYy0uMjMtLjEyLS40OC0uMTktLjc0LS4xOS0uOSwwLTEuNjIsLjczLTEuNjIsMS42MnMuNzMsMS42MiwxLjYyLDEuNjIsMS42Mi0uNzMsMS42Mi0xLjYyaDBjMC0uMjYtLjA3LS41Mi0uMTktLjc0bDEuMjItMS4yMmMuODgsMS4xMiwyLjY0LDEuNyw1LjAxLDEuNDIsMi40LS4zOCw0LjQ4LTEuODUsNS42NC0zLjk5LC41MS0xLjAxLDEuMDMtMy4wMiwyLjY2LTIuNXMuMjIsNC4yNiwxLjA4LDQuMzIsLjc1LC4yNCwxLjA4LTEuMDhjMS4wMy00LjA0LTEuMzctNS42OS0yLjUyLTUuNzVabS00LjgtMi4xNWMuNDgsMCwuODYsLjM5LC44NiwuODZzLS4zOSwuODYtLjg2LC44Ni0uODYtLjM5LS44Ni0uODYsLjM5LS44NiwuODYtLjg2aDBaTTEuNjIsMTYuODFjLS40OCwwLS44Ni0uMzktLjg2LS44NiwwLS40OCwuMzktLjg2LC44Ni0uODZzLjg2LC4zOSwuODYsLjg2LS4zOSwuODYtLjg2LC44NmgwWm0yLjQzLTUuNzNjMC0xLjM0LDEuMDktMi40MywyLjQzLTIuNDMsLjQ4LDAsLjk0LC4xNCwxLjM0LC40bC0xLjAxLDEuMDFjLS4xMS0uMDQtLjIyLS4wNi0uMzMtLjA2LS42LDAtMS4wOCwuNDgtMS4wOCwxLjA4LDAsLjExLC4wMiwuMjMsLjA2LC4zM2wtMS4wMSwxYy0uMjYtLjQtLjQtLjg2LS40LTEuMzRabTIuNDMsMi40M2MtLjQ4LDAtLjk0LS4xNC0xLjM0LS40bDEuMDEtMS4wMWMuMTEsLjA0LC4yMiwuMDYsLjMzLC4wNiwuNiwwLDEuMDgtLjQ4LDEuMDgtMS4wOCwwLS4xMS0uMDItLjIzLS4wNi0uMzNsMS4wMS0xYy43NCwxLjEyLC40MywyLjYzLS42OSwzLjM3LS40LC4yNi0uODYsLjQtMS4zNCwuNFoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "warp",
          "name": "Warp",
          "key": "Shift+R",
          "use": "Pushes parts of an outline in the direction you brush.",
          "description": "Block with an indentation pushed into one side.",
          "prompt": "Push one edge of a silhouette inward with a brushlike drag.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-warp-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS40NCwxNy43OEguNTZjLS4zMSwwLS41Ni0uMjUtLjU2LS41NlYyLjc4YzAtLjMxLC4yNS0uNTYsLjU2LS41NkgxOS40NGMuMzEsMCwuNTYsLjI1LC41NiwuNTZ2Mi4wMmMwLC40NS0uMjcsLjg2LS42OSwxLjAzLTEuNzEsLjY5LTUuOTcsLjg1LTUuOTcsNC4xN3M0LjI3LDMuNDksNS45Nyw0LjE3Yy40MiwuMTcsLjY5LC41OCwuNjksMS4wM3YyLjAyYzAsLjMxLS4yNSwuNTYtLjU2LC41NloiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "twirl",
          "name": "Twirl",
          "key": "",
          "use": "Twists nearby portions of artwork around the pointer.",
          "description": "Block with a curled corner.",
          "prompt": "Twist the edge of a shape into a curl around one point.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-twirl-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMCwxMy41OVYxLjgyYzAtLjMyLS4yNi0uNTktLjU5LS41OUg0LjEyYy0uMzIsMC0uNTksLjI2LS41OSwuNTlWNS45MkMxLjI5LDcuMTYtLjA3LDkuNTUsMCwxMi4xMiwwLDE1Ljg1LDIuNjQsMTguNzYsNS44OCwxOC43NmM1LjU5LDAsNS4xNC00LjYzLDIuMDktNS4xMy0uMTYtLjAyLS4zLC4wOS0uMzIsLjI1LDAsLjAxLDAsLjAzLDAsLjA0LDAsLjE5LDAsLjQ0LDAsLjYxLDAsLjEzLC4xLC4yNCwuMjMsLjI3LDEuMjgsLjQsLjkzLDIuMzEtLjgyLDIuMzEtMi4zNSwwLTMuNTMtMS44Ny0zLjUzLTQuMTgsLjAyLTIuMjcsMS44Ny00LjEsNC4xNS00LjA5LDIuMjcsLjAyLDQuMSwxLjg3LDQuMDksNC4xNWgwYzAsLjE3LS4wMSwuMzQtLjAzLC41LS4wNSwuMzIsLjE4LC42MiwuNSwuNjcsLjAzLDAsLjA1LDAsLjA4LDBoNy4xYy4zMiwwLC41OS0uMjYsLjU5LS41OVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "pucker",
          "name": "Pucker",
          "key": "",
          "use": "Pulls parts of an outline toward the center of the brush.",
          "description": "Center shape surrounded by inward-pointing marks.",
          "prompt": "Pinch the sides of a vector shape toward the center of your brush.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-pucker-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMCwxNC40NGwtMi40LDIuODhjLS4xLC4xMi0uMDgsLjI5LC4wNCwuMzksLjA1LC4wNCwuMTEsLjA2LC4xOCwuMDZoNC4zN2MuMTUsMCwuMjgtLjEyLC4yOC0uMjgsMC0uMDYtLjAyLS4xMy0uMDYtLjE4bC0yLjQtMi44OFoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLDUuNTZsLTIuNC0yLjg4Yy0uMS0uMTItLjA4LS4yOSwuMDQtLjM5LC4wNS0uMDQsLjExLS4wNiwuMTgtLjA2aDQuMzdjLjE1LDAsLjI4LC4xMiwuMjgsLjI4LDAsLjA2LS4wMiwuMTMtLjA2LC4xOGwtMi40LDIuODhaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNi42NywxMGwyLjg4LDIuNGMuMTIsLjEsLjI5LC4wOCwuMzktLjA0LC4wNC0uMDUsLjA2LS4xMSwuMDYtLjE4VjcuODJjMC0uMTUtLjEyLS4yOC0uMjgtLjI4LS4wNiwwLS4xMywuMDItLjE4LC4wNmwtMi44OCwyLjRaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0zLjMzLDEwTC40NiwxMi40Yy0uMTIsLjEtLjI5LC4wOC0uMzktLjA0Qy4wMiwxMi4zMSwwLDEyLjI1LDAsMTIuMThWNy44MmMwLS4xNSwuMTItLjI4LC4yOC0uMjgsLjA2LDAsLjEzLC4wMiwuMTgsLjA2bDIuODgsMi40WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTcuMjIsMTUuNTZoLTIuOTdjLS41OSwwLTEuMTUtLjIzLTEuNTctLjY1bC0yLjY4LTIuNjgtMi42OCwyLjY4Yy0uNDIsLjQyLS45OCwuNjUtMS41NywuNjVIMi43OGMtLjMxLDAtLjU2LS4yNS0uNTYtLjU2di0uNzVjMC0uNTksLjIzLTEuMTUsLjY1LTEuNTdsMi42OC0yLjY4LTIuNjgtMi42OGMtLjQyLS40Mi0uNjUtLjk4LS42NS0xLjU3di0uNzVjMC0uMzEsLjI1LS41NiwuNTYtLjU2aDIuOTdjLjU5LDAsMS4xNSwuMjMsMS41NywuNjVsMi42OCwyLjY4LDIuNjgtMi42OGMuNDItLjQyLC45OC0uNjUsMS41Ny0uNjVoMi45N2MuMzEsMCwuNTYsLjI1LC41NiwuNTZ2Ljc1YzAsLjU5LS4yMywxLjE1LS42NSwxLjU3bC0yLjY4LDIuNjgsMi42OCwyLjY4Yy40MiwuNDIsLjY1LC45OCwuNjUsMS41N3YuNzVjMCwuMzEtLjI1LC41Ni0uNTYsLjU2WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "bloat",
          "name": "Bloat",
          "key": "",
          "use": "Pushes parts of an outline outward from the center of the brush.",
          "description": "Rounded shape with four outward-pointing marks.",
          "prompt": "Bulge the side of a shape outward around a point.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-bloat-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMCwybC0yLjE2LDIuNTljLS4wOSwuMTEtLjA3LC4yNiwuMDMsLjM1LC4wNCwuMDQsLjEsLjA2LC4xNiwuMDZoMy45M2MuMTQsMCwuMjUtLjExLC4yNS0uMjUsMC0uMDYtLjAyLS4xMi0uMDYtLjE2bC0yLjE2LTIuNTlaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMCwxOGwtMi4xNi0yLjU5Yy0uMDktLjExLS4wNy0uMjYsLjAzLS4zNSwuMDUtLjA0LC4xLS4wNiwuMTYtLjA2aDMuOTNjLjE0LDAsLjI1LC4xMSwuMjUsLjI1LDAsLjA2LS4wMiwuMTItLjA2LC4xNmwtMi4xNiwyLjU5WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMCwxMGwyLjU5LDIuMTZjLjExLC4wOSwuMjYsLjA3LC4zNS0uMDMsLjA0LS4wNSwuMDYtLjEsLjA2LS4xNnYtMy45M2MwLS4xNC0uMTEtLjI1LS4yNS0uMjUtLjA2LDAtLjEyLC4wMi0uMTYsLjA2TDAsMTBaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0yMCwxMGwtMi41OSwyLjE2Yy0uMTEsLjA5LS4yNiwuMDctLjM1LS4wMy0uMDQtLjA1LS4wNi0uMS0uMDYtLjE2di0zLjkzYzAtLjE0LC4xMS0uMjUsLjI1LS4yNSwuMDYsMCwuMTIsLjAyLC4xNiwuMDZsMi41OSwyLjE2WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTQuNSwxMy41Yy0yLjk2LC42Ny02LjA0LC42Ny05LDAtLjI4LDAtLjUtLjIyLS41LS41LTEuMzMtMS43OC0xLjMzLTQuMjIsMC02LDAtLjI4LC4yMi0uNSwuNS0uNSwyLjk2LS42Nyw2LjA0LS42Nyw5LDAsLjI4LDAsLjUsLjIyLC41LC41LDEuMzMsMS43OCwxLjMzLDQuMjIsMCw2LDAsLjI4LS4yMiwuNS0uNSwuNVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "scallop",
          "name": "Scallop",
          "key": "",
          "use": "Adds rounded indentations to the outline where you brush.",
          "description": "Rectangular block with curved notches in its edge.",
          "prompt": "Give the edge of a paper doily rounded notches.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-scallop-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0wLDIuMzV2MTUuMjljMCwuMzIsLjI2LC41OSwuNTksLjU5SDIwcy04LjItMS41Ny04LjI0LTQuNzFjLS4wMy0yLjI4LDguMjItNC4xMiw4LjIyLTQuMTItNC41NSwwLTguMjItMi4xOS04LjIyLTMuODFzMy42OS0zLjgzLDguMjQtMy44M0guNTljLS4zMiwwLS41OSwuMjYtLjU5LC41OVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "crystallize",
          "name": "Crystallize",
          "key": "",
          "use": "Pulls an outline into sharp outward spikes.",
          "description": "Rectangular shape with an outward starburst.",
          "prompt": "Turn a smooth edge into the pointed outline of an ice crystal.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-crystallize-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMCwxNy42OFY4LjgxYzAtLjMxLS4yNS0uNTYtLjU2LS41NmgtLjAxYy0uNTIsLjAxLTEuMzMsLjAzLTIuMTEsLjA1LTQuMjUsLjA4LTIuOTEtMS45NC0yLjkyLTUuNTctMy42NiwzLjk4LTQuMTYsNC41My02LjQzLS45NiwuNTUsNS45Mi0uOTcsNi4wNy01LjMzLDIuMjcsMy42OCw0LjU3LDQuMDYsNC43LTIuNjQsNS43NSw2LjcsMS4xNiw0Ljk5LDIuMzEsMi44Niw1LjM1LDMuOTMtMS41Miw0LjA1LDEuMjIsMy45MSwyLjUtLjAzLC4zMSwuMTksLjU4LC41LC42MSwuMDIsMCwuMDQsMCwuMDYsMGgxMi4xMmMuMzEsMCwuNTYtLjI1LC41Ni0uNTZoMFoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "wrinkle",
          "name": "Wrinkle",
          "key": "",
          "use": "Adds irregular folds and ripples along an outline.",
          "description": "Block with an uneven zigzag edge.",
          "prompt": "Give a straight edge a crumpled, rippled appearance.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-wrinkle-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0wLDQuNDlsMy4yOCwzLjAxTDUuNywyLjVzLjIzLDMuODMsMS44LDMuNzVjMS40Ni0uMDcsMy44My01LjA4LDQuMy01LDEuMy0uMDEsMy43OSw4LjkxLDMuNzksOC45MSwwLDAsMS45OC03LjY2LDMuMTctNy42NiwxLjExLDAsMS4yNSwyLjUsMS4yNSwyLjV2MTMuMTJjMCwuMzUtLjI4LC42Mi0uNjIsLjYySC42MmMtLjM1LDAtLjYyLS4yOC0uNjItLjYyVjQuNDlaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "free-transform",
      "slot": 15,
      "children": [
        {
          "id": "free-transform",
          "name": "Free Transform",
          "key": "E",
          "use": "Scales, rotates, shears, or distorts artwork with an on-canvas bounding box.",
          "description": "Pointer beside a bounding box with handles.",
          "prompt": "Pull a bounding-box corner to distort a selected poster mockup.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-free-transform-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0wLDIuMDNWMTUuOThjMCwuMTUsLjEyLC4yNiwuMjYsLjI2LC4wNywwLC4xNC0uMDMsLjE5LS4wOGw0LjI5LTQuMjYsNS4xNSwuMDJjLjE1LDAsLjI2LS4xMiwuMjYtLjI2LDAtLjA3LS4wMy0uMTQtLjA4LS4xOUwuNDUsMS44NGMtLjEtLjEtLjI3LS4xLS4zNywwLS4wNSwuMDUtLjA4LC4xMi0uMDgsLjE5WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMjAsNS42di0xLjU4YzAtLjI5LS4yNC0uNTMtLjUzLS41M2gtMS41OHYxLjA1aC00LjIxdi0xLjA1aC0yLjExdjEuMDVINy4zN3YtMS4wNWgtMS41OGMtLjI5LDAtLjUzLC4yNC0uNTMsLjUzdjEuNThoMS4wNXYuNDNsMS4wNSwxLjA1di0xLjQ4aDEwLjUzdjEwLjUzSDcuMzd2LTMuMTZoLTEuMDV2My4xNmgtMS4wNXYxLjU4YzAsLjI5LC4yNCwuNTMsLjUzLC41M2gxLjU4di0xLjA1aDQuMjF2MS4wNWgyLjExdi0xLjA1aDQuMjF2MS4wNWgxLjU4Yy4yOSwwLC41My0uMjQsLjUzLS41M3YtMS41OGgtMS4wNXYtNC4yMWgxLjA1di0yLjExaC0xLjA1VjUuNmgxLjA1WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "puppet-warp",
          "name": "Puppet Warp",
          "key": "",
          "use": "Places and moves pins to bend parts of an object while other areas remain anchored.",
          "description": "Pushpin.",
          "prompt": "Pin a character at the shoulder and elbow, then bend the forearm.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-puppet-warp-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik01LjM4LDEzLjA1bDEuNjQsMS42NS00LjIzLDQuMjFMLjA4LDIwbDEuMTQtMi43NSw0LjE2LTQuMjFabTguNSwyLjk5aDBsLjAzLTQuMTcsMy40NS0zLjYxLDEuNTctLjAyaDBjLjU1LDAsLjk5LS40NiwuOTgtMS4wMSwwLS4yNi0uMTEtLjUxLS4yOS0uNjlsLTMuMTItMy4xNEwxMy4zNiwuMjljLS4zOS0uMzktMS4wMi0uMzktMS40MSwwLS4xOSwuMTktLjI5LC40NC0uMjksLjdoMGwtLjAyLDEuNTMtMy40NSwzLjYyLTQuMTYsLjAzaDBjLS41NS0uMDQtMS4wMiwuMzgtMS4wNiwuOTMtLjAyLC4yOSwuMDksLjU3LC4yOSwuNzdsNC40Niw0LjQ2LDQuNDYsNC40NmMuMzksLjM5LDEuMDIsLjM5LDEuNDEsMCwuMi0uMiwuMzEtLjQ4LC4yOS0uNzdoMFoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "shape-builder",
      "slot": 16,
      "children": [
        {
          "id": "shape-builder",
          "name": "Shape Builder",
          "key": "Shift+M",
          "use": "Merges or removes regions where selected shapes overlap.",
          "description": "Pointer next to two overlapping shapes.",
          "prompt": "Drag across overlapping circle regions to join them into one logo shape.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-shape-builder-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yLjgsNy44OWgtLjUxYy0uMTQsMC0uMjUsLjExLS4yNSwuMjV2LjUxYzAsLjE0LC4xMSwuMjUsLjI1LC4yNWguNTFjLjE0LDAsLjI1LS4xMSwuMjUtLjI1di0uNTFjMC0uMTQtLjExLS4yNS0uMjUtLjI1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTQuODQsNy44OWgtLjUxYy0uMTQsMC0uMjUsLjExLS4yNSwuMjV2LjUxYzAsLjE0LC4xMSwuMjUsLjI1LC4yNWguNTFjLjE0LDAsLjI1LS4xMSwuMjUtLjI1di0uNTFjMC0uMTQtLjExLS4yNS0uMjUtLjI1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTYuODcsNy44OWgtLjUxYy0uMTQsMC0uMjUsLjExLS4yNSwuMjV2LjUxYzAsLjE0LC4xMSwuMjUsLjI1LC4yNWguNTFjLjE0LDAsLjI1LS4xMSwuMjUtLjI1di0uNTFjMC0uMTQtLjExLS4yNS0uMjUtLjI1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEwLjk0LDcuODloLS41MWMtLjE0LDAtLjI1LC4xMS0uMjUsLjI1di41MWMwLC4xNCwuMTEsLjI1LC4yNSwuMjVoLjUxYy4xNCwwLC4yNS0uMTEsLjI1LS4yNXYtLjUxYzAtLjE0LS4xMS0uMjUtLjI1LS4yNVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMi4yMiw3LjQ4djEwLjQ4YzAsLjE0LC4xMSwuMjUsLjI1LC4yNSwuMDcsMCwuMTMtLjAzLC4xOC0uMDdsMy4xMy0zLjEzaDMuOTdjLjE0LDAsLjI1LS4xMiwuMjUtLjI2LDAtLjA3LS4wMy0uMTMtLjA3LS4xN2wtNy4yOC03LjI4Yy0uMS0uMS0uMjYtLjEtLjM2LDAtLjA1LC4wNS0uMDcsLjExLS4wNywuMThaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTEuMiwxMy44OGMtMi4xOCwuNjItNC41Mi0uMTMtNS45NC0xLjg5LTEuOTksLjM4LTMuOTEtLjkzLTQuMjktMi45MS0uMzgtMS45OSwuOTMtMy45MSwyLjkxLTQuMjksLjQ1LS4wOSwuOTItLjA5LDEuMzcsMCwxLjk5LTIuNDQsNS41OC0yLjgxLDguMDItLjgyLDEuMzMsMS4wOCwyLjEsMi43MSwyLjEsNC40MiwwLC4wNiwwLC4xMiwwLC4xOGwuODQsLjg0Yy41Ny0zLjYtMS44OS02Ljk4LTUuNDktNy41NS0yLjE0LS4zNC00LjMsLjM5LTUuOCwxLjk1LS4wMiwuMDItLjAyLC4wMi0uMDIsLjAyLS4xLDAtLjIxLS4wMi0uMzEtLjAyQzIuMDUsMy44MiwwLDUuODcsMCw4LjRzMi4wNSw0LjU4LDQuNTgsNC41OGMuMSwwLC4yLDAsLjMxLS4wMiwwLDAsLjAyLDAsLjAyLC4wMiwxLjYxLDEuNyw0LjAxLDIuNCw2LjI5LDEuODV2LS45NVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik04LjIyLDcuOTZzLjExLS4wOCwuMTgtLjA4aC41MWMuMTEsMCwuMjEsLjA4LC4yNCwuMTktLjEzLTEuODYtMS4zOC0zLjQ2LTMuMTUtNC4wNC0uMjcsLjIzLS41MiwuNDgtLjc0LC43NSwxLjU3LC4zLDIuNzcsMS41OCwyLjk2LDMuMTdaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik04LjkxLDguOTFoLS41MWMtLjA3LDAtLjEzLS4wMy0uMTgtLjA4LS4xOSwxLjU5LTEuMzksMi44Ny0yLjk2LDMuMTcsLjIyLC4yNywuNDcsLjUzLC43NCwuNzUsMS43Ny0uNTgsMy4wMi0yLjE3LDMuMTUtNC4wNC0uMDMsLjExLS4xMywuMTktLjI0LC4xOVoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTguOTEsNy44OWgtLjUxYy0uMTQsMC0uMjUsLjExLS4yNSwuMjV2LjUxYzAsLjE0LC4xMSwuMjUsLjI1LC4yNWguNTFjLjE0LDAsLjI1LS4xMSwuMjUtLjI1di0uNTFjMC0uMTQtLjExLS4yNS0uMjUtLjI1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "live-paint-bucket",
          "name": "Live Paint Bucket",
          "key": "K",
          "use": "Applies color to faces or edges in a Live Paint group.",
          "description": "Tipped paint bucket over overlapping squares.",
          "prompt": "Fill the enclosed face of a Live Paint illustration with a swatch.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-live-paint-bucket-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik01LjI2LDMuNzFsLTEuOTYtMS45OGMtLjMyLS4zMi0uODQtLjMyLTEuMTcsMC0uMzIsLjMyLS4zMiwuODQsMCwxLjE3bDEuOTYsMS45OCwxLjE2LTEuMTdaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTkuNDUsNS4zM2gtNi4yYy4xNiwuMjcsLjI4LC41NSwuMzUsLjg1LDAsLjAyLC4wMywuMTEsLjA2LC4yNGg1LjIzdjcuNjloLTMuM3YxLjFoMy44NGMuMywwLC41NS0uMjUsLjU1LS41NVY1Ljg4YzAtLjMtLjI1LS41NS0uNTUtLjU1WiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNMTUuMDYsOC42M2gtMi4wM2MtLjIxLTEuMS0uNDgtMi4xOC0uNDgtMi4xOC0uMzQtMS4zNC0xLjYtMS42NC0yLjkzLTEuODJsLTIuMjQtMi4yNmMtLjIxLS4yMS0uNTYtLjIxLS43OCwwaDBsLTEuMzMsMS4zNCwxLjU2LDEuNThjLjMzLC4zMiwuMzQsLjg0LC4wMiwxLjE2cy0uODQsLjM0LTEuMTYsLjAybC0uMDItLjAyLTEuNTYtMS41OEwuMTYsOC44MWMtLjIxLC4yMS0uMjEsLjU2LDAsLjc4aDBsMy42OSwzLjdjLjIxLC4yMSwuNTYsLjIxLC43OCwwbDYuMzYtNi4zN2MuMjEtLjIxLC4yMi0uNTUsMC0uNzcsLjA5LS4wNywuMjItLjA1LC4yOSwuMDUsMCwuMDEsLjAxLC4wMiwuMDIsLjAzLC4yMywuNDQsLjM0LDEuMjQtLjA0LDIuMzloLS40M2wtMS4xLDEuMWgxLjA1Yy0uMjgsLjQtLjQ3LC44Ny0uNTQsMS4zNi0uMDksLjc2LC40NSwxLjQ1LDEuMjEsMS41NCwuMTEsLjAxLC4yMSwuMDEsLjMyLDAsLjksMCwxLjY1LS44NSwxLjQ4LTIuNTMtLjAxLS4xMS0uMDMtLjI0LS4wNS0uMzdoMS4zdjQuMzloLTUuNDl2LTMuNjdsLTEuMSwxLjF2My4xMmMwLC4zLC4yNSwuNTUsLjU1LC41NWg3LjE0di02LjA0YzAtLjMtLjI1LS41NS0uNTUtLjU1WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE0LjUxLDE1LjIydjIuMkg0LjYydi0yLjkxYy0uMzcsLjA5LS43NiwuMDUtMS4xLS4xM3YzLjU5YzAsLjMsLjI1LC41NSwuNTUsLjU1SDE1LjA2Yy4zLDAsLjU1LS4yNSwuNTUtLjU1di0yLjc1aC0xLjFaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0xNC41MSw5LjczaC0xLjI5Yy4wMiwuMTMsLjAzLC4yNSwuMDUsLjM3LC4xNywxLjY4LS41OCwyLjUzLTEuNDgsMi41My0uNzYsLjA4LTEuNDQtLjQ2LTEuNTMtMS4yMi0uMDEtLjExLS4wMS0uMjEsMC0uMzIsLjA3LS40OSwuMjUtLjk1LC41NC0xLjM2aC0xLjA1bC0uNzMsLjczdjMuNjdoNS40OXYtNC4zOVoiIG9wYWNpdHk9Ii4zIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "live-paint-selection",
          "name": "Live Paint Selection",
          "key": "Shift+L",
          "use": "Selects individual faces or edges of a Live Paint group.",
          "description": "Pointer beneath overlapping outlined rectangles.",
          "prompt": "Select just one Live Paint edge so its stroke can change independently.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-live-paint-selection-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMS4xMSw2Ljd2MTEuNDRjMCwuMTUsLjEyLC4yOCwuMjgsLjI4LC4wNywwLC4xNC0uMDMsLjItLjA4bDMuNDEtMy40Mmg0LjMzYy4xNSwwLC4yOC0uMTMsLjI3LS4yOCwwLS4wNy0uMDMtLjE0LS4wOC0uMTlsLTcuOTQtNy45NGMtLjExLS4xMS0uMjgtLjExLS4zOSwwLS4wNSwuMDUtLjA4LC4xMi0uMDgsLjJaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOS43MiwxMy44MUgxLjExVjQuOTJINi42N3YtMS4xMUguNTZjLS4zMSwwLS41NiwuMjUtLjU2LC41NlYxNC4zNmMwLC4zMSwuMjUsLjU2LC41NiwuNTZIOS43MmMuMTUsMCwuMjgtLjEyLC4yOC0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yOC0uMjhaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0xOC44OSw5LjM2aC0yLjU0Yy0uMDgsMC0uMTQsLjA2LS4xNCwuMTQsMCwuMDQsLjAxLC4wNywuMDQsLjFsLjg3LC44N2gyLjMyYy4zMSwwLC41Ni0uMjUsLjU2LS41NlYyLjE0YzAtLjMxLS4yNS0uNTYtLjU2LS41Nkg3LjIyYy0uMzEsMC0uNTYsLjI1LS41NiwuNTZ2MS42N2gxLjExdi0xLjExaDExLjExdjYuNjdaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik05LjcyLDkuMzZoLTEuOTRWNC45Mmg1LjU2djEuNzZsLjg3LC44N2MuMDUsLjA1LC4xNCwuMDUsLjIsMCwuMDMtLjAzLC4wNC0uMDYsLjA0LS4xdi0zLjA5YzAtLjMxLS4yNS0uNTYtLjU2LS41Nkg2LjY3djYuMTFjMCwuMzEsLjI1LC41NiwuNTYsLjU2aDIuNWMuMTUsMCwuMjgtLjEyLC4yOC0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yOC0uMjhaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTEuMTEsNi43djExLjQ0YzAsLjE1LC4xMiwuMjgsLjI4LC4yOCwuMDcsMCwuMTQtLjAzLC4yLS4wOGwzLjQxLTMuNDJoNC4zM2MuMTUsMCwuMjgtLjEzLC4yNy0uMjgsMC0uMDctLjAzLS4xNC0uMDgtLjE5bC03Ljk0LTcuOTRjLS4xMS0uMTEtLjI4LS4xMS0uMzksMC0uMDUsLjA1LS4wOCwuMTItLjA4LC4yWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTkuNzIsMTMuODFIMS4xMVY0LjkySDYuNjd2LTEuMTFILjU2Yy0uMzEsMC0uNTYsLjI1LS41NiwuNTZWMTQuMzZjMCwuMzEsLjI1LC41NiwuNTYsLjU2SDkuNzJjLjE1LDAsLjI4LS4xMiwuMjgtLjI4di0uNTZjMC0uMTUtLjEyLS4yOC0uMjgtLjI4WiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNMTguODksOS4zNmgtMi41NGMtLjA4LDAtLjE0LC4wNi0uMTQsLjE0LDAsLjA0LC4wMSwuMDcsLjA0LC4xbC44NywuODdoMi4zMmMuMzEsMCwuNTYtLjI1LC41Ni0uNTZWMi4xNGMwLS4zMS0uMjUtLjU2LS41Ni0uNTZINy4yMmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djEuNjdoMS4xMXYtMS4xMWgxMS4xMXY2LjY3WiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNOS43Miw5LjM2aC0xLjk0VjQuOTJoNS41NnYxLjc2bC44NywuODdjLjA1LC4wNSwuMTQsLjA1LC4yLDAsLjAzLS4wMywuMDQtLjA2LC4wNC0uMXYtMy4wOWMwLS4zMS0uMjUtLjU2LS41Ni0uNTZINi42N3Y2LjExYzAsLjMxLC4yNSwuNTYsLjU2LC41NmgyLjVjLjE1LDAsLjI4LS4xMiwuMjgtLjI4di0uNTZjMC0uMTUtLjEyLS4yOC0uMjgtLjI4WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "perspective-grid",
      "slot": 17,
      "children": [
        {
          "id": "perspective-grid",
          "name": "Perspective Grid",
          "key": "Shift+P",
          "use": "Displays and adjusts the perspective grid and its vanishing points.",
          "description": "Two receding planes made of grid lines.",
          "prompt": "Set up a two-point perspective grid before drawing a storefront.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-perspective-grid-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik00Ljg4LDE1LjUzaDEzLjQ1bC0uNTYtMS4xMUg2LjI5bC0xLjQxLDEuMTFaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik04LjQsMTIuNzVoOC4yN2wtLjU2LTEuMTFoLTYuM2wtMS40MSwxLjExWiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNMTEuNjcsOS45YzAsLjE3LS4wOCwuMzMtLjIxLC40NGwtLjI0LC4xOWgzLjc5bC0uNTYtMS4xMWgtMi43OHYuNDhaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0xOS40NCwxNy43NUgyLjA3bC0xLjE3LC45MmMtLjIyLC4xNy0uNTIsLjE2LS43Mi0uMDMsLjEyLC4xNCwuMywuMjIsLjQ5LC4yMkgyMGwtLjU2LTEuMTFaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0xMS42Nyw5LjlWNS4wM2MwLS4yNC0uMTYtLjQ2LS4zOS0uNTNMLjcyLDEuMTZjLS4yOS0uMDktLjYsLjA3LS43LC4zNkMwLDEuNTgsMCwxLjY0LDAsMS42OVYxOC4yM2MwLC4zMSwuMjUsLjU2LC41NiwuNTYsLjEzLDAsLjI1LS4wNCwuMzQtLjEyTDExLjQ2LDEwLjM0Yy4xMy0uMTEsLjIxLS4yNywuMjEtLjQ0Wm0tMi43OC01LjExbDEuNjcsLjUzdjEuNWwtMS42NywuNDR2LTIuNDZabTAsMy41bDEuNjctLjQ0djEuOTJsLTEuNjcsMS4zMnYtMi43OWgwWk01LjU2LDMuNzRsMi4yMiwuNzF2My4xMWwtMi4yMiwuNThWMy43NGgwWm0wLDUuNDNsMi4yMi0uNTl2My4zOGwtMi4yMiwxLjc1di00LjU0aDBaTTEuMTEsMi4zNGwzLjMzLDEuMDV2NS4wNGwtMy4zMywuODhWMi4zNFptMCw4bDMuMzMtLjg4djUuMTNsLTMuMzMsMi42M3YtNi44OWgwWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "perspective-selection",
          "name": "Perspective Selection",
          "key": "Shift+V",
          "use": "Selects, moves, and attaches artwork in perspective.",
          "description": "Pointer alongside a small cube.",
          "prompt": "Attach an existing window shape to the active perspective plane.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-perspective-selection-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNC44NSwxMi43Mmw0LjEyLTIuMzhjMC4xNC0wLjA4LDAuMTktMC4yNiwwLjExLTAuNGMtMC4wMy0wLjA0LTAuMDYtMC4wOC0wLjExLTAuMTEgbC00LjEyLTIuMzhjLTAuMDktMC4wNS0wLjItMC4wNS0wLjI5LDBsLTQuMTIsMi4zOGMtMC4xNCwwLjA4LTAuMTksMC4yNi0wLjExLDAuNGMwLjAzLDAuMDQsMC4wNiwwLjA4LDAuMTEsMC4xMWw0LjEyLDIuMzggQzE0LjY1LDEyLjc3LDE0Ljc2LDEyLjc3LDE0Ljg1LDEyLjcyeiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik05LjQxLDExLjYydjQuNzVjMCwwLjExLDAuMDYsMC4yLDAuMTUsMC4yNUwxMy42OCwxOWMwLjE0LDAuMDgsMC4zMiwwLjAzLDAuNC0wLjExIGMwLjAzLTAuMDQsMC4wNC0wLjEsMC4wNC0wLjE1di00Ljc1YzAtMC4xMS0wLjA2LTAuMi0wLjE1LTAuMjVsLTQuMTItMi4zOGMtMC4xNC0wLjA4LTAuMzItMC4wMy0wLjQsMC4xMSBDOS40MywxMS41MSw5LjQxLDExLjU2LDkuNDEsMTEuNjJ6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTE1LjI5LDEzLjk5djQuNzVjMCwwLjE2LDAuMTMsMC4yOSwwLjI5LDAuMjljMC4wNSwwLDAuMS0wLjAxLDAuMTUtMC4wNGw0LjEyLTIuMzggYzAuMDktMC4wNSwwLjE1LTAuMTUsMC4xNS0wLjI1di00Ljc1YzAtMC4xNi0wLjEzLTAuMjktMC4yOS0wLjI5Yy0wLjA1LDAtMC4xLDAuMDEtMC4xNSwwLjA0bC00LjEyLDIuMzggQzE1LjM1LDEzLjc5LDE1LjI5LDEzLjg5LDE1LjI5LDEzLjk5eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0wLDEuMjV2MTIuMTEgYzAsMC4xNiwwLjEzLDAuMjksMC4yOSwwLjI5YzAuMDgsMCwwLjE1LTAuMDMsMC4yMS0wLjA5bDMuNjItMy42Mmg0LjU5QzguODcsOS45NSw5LDkuODIsOSw5LjY2YzAtMC4wOC0wLjAzLTAuMTUtMC4wOC0wLjIgTDAuNSwxLjA0Yy0wLjEyLTAuMTEtMC4zLTAuMTEtMC40MiwwQzAuMDMsMS4xLDAsMS4xNywwLDEuMjV6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "mesh",
      "slot": 18,
      "children": [
        {
          "id": "mesh",
          "name": "Mesh",
          "key": "U",
          "use": "Adds or edits mesh points for localized color transitions within an object.",
          "description": "Square filled with curved mesh lines.",
          "prompt": "Add a mesh point to create a localized highlight on a vector apple.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-mesh-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS4zOCwxLjI1SC42MmMtLjM1LDAtLjYyLC4yOC0uNjIsLjYyVjE4LjEyYzAsLjM1LC4yOCwuNjIsLjYyLC42MkgxOS4zOGMuMzUsMCwuNjItLjI4LC42Mi0uNjJWMS44OGMwLS4zNS0uMjgtLjYyLS42Mi0uNjJabS0uNjIsOC45M2MtLjg1LC4xOC0xLjcyLC4yMS0yLjU4LC4xLDAtMi44LS44OC01LjUyLTIuNTMtNy43OGg1LjExdjcuNjhaTTEuMjUsOS41NGMyLjU5LTIuNzEsNC40MS0zLjA5LDYuMTUtMi40OSwuMDgsMS43Mi0uMTMsMy40NC0uNjIsNS4xLS4yNC0uMDItLjQ5LS4wMy0uNzQtLjAxLTEuNjEsLjEtMy4xOSwuOTYtNC44LDIuNTl2LTUuMTloMFptNi4zNSwzLjljMS42MSwuNDgsMy4wMiwxLjgzLDQuMjksMy4wNCwuMjIsLjIxLC40NCwuNDIsLjY1LC42MS0uMSwuMTMtLjE5LC4yNy0uMjksLjRINi40Yy4xMy0uNDEsLjI0LS44MiwuMzctMS4yMiwuMjktLjk1LC41OC0xLjksLjg0LTIuODRabTUuMDcsMi4yM2MtMS4zMi0xLjI2LTIuOS0yLjc2LTQuNzgtMy4zMiwuNDMtMS41NiwuNjUtMy4xNiwuNjYtNC43OCwuNjEsLjM0LDEuMjIsLjc2LDEuODgsMS4yMSwxLjM4LDEuMDUsMi45MiwxLjg2LDQuNTcsMi40LS4yNCwxLjc3LS44NiwzLjQ2LTEuODIsNC45Ny0uMTctLjE1LS4zNC0uMzEtLjUxLS40OGgwWm0tMS42MS03LjgxYy0uODMtLjYxLTEuNzItMS4xNC0yLjY0LTEuNi0uMjMtMS41LTEuMDUtMi44NS0yLjI3LTMuNzZoNi4xMWMxLjg4LDIuNTMsMi44Miw1LjAzLDIuODIsNy41My0xLjQ0LS41Mi0yLjc5LTEuMjUtNC4wMS0yLjE4Wk0zLjc5LDIuNWMxLjksLjc0LDIuOTIsMS44OCwzLjM3LDMuMzItMS42OS0uMzgtMy41OCwwLTUuOTEsMi4xNFYyLjVIMy43OVpNMS4yNSwxNi4zOWMxLjctMiwzLjI5LTMuMDMsNC44Ny0zLjEzLC4xMiwwLC4yNSwwLC4zNywwLS4yNSwuODctLjUyLDEuNzgtLjgsMi43LS4xNiwuNTItLjMxLDEuMDMtLjQ2LDEuNTVIMS4yNXYtMS4xMVptMTMuNjksMS4xMWMtLjMzLS4xNi0uNjQtLjM3LS45MS0uNiwxLjA4LTEuNjYsMS43OC0zLjUzLDIuMDYtNS40OSwuMzYsLjA1LC43MywuMDgsMS4wOSwuMDgsLjUyLDAsMS4wNS0uMDUsMS41Ni0uMTV2Ni4xN2gtMy44WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "gradient",
      "slot": 19,
      "children": [
        {
          "id": "gradient",
          "name": "Gradient",
          "key": "G",
          "use": "Sets a gradient's direction and extent directly on an object.",
          "description": "Rectangle shaded from dark to light.",
          "prompt": "Drag across a filled rectangle to set the angle and length of its gradient.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-paint-gradient.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxyZWN0IHg9IjEuMjUiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9IiMyZDJkMmQiLz48cmVjdCB4PSIyLjUiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9IiMzOTM5MzkiLz48cmVjdCB4PSIzLjc1IiB5PSIxLjI1IiB3aWR0aD0iMS4yNSIgaGVpZ2h0PSIxNy41IiBmaWxsPSIjNDU0NTQ1Ii8+PHJlY3QgeD0iNSIgeT0iMS4yNSIgd2lkdGg9IjEuMjUiIGhlaWdodD0iMTcuNSIgZmlsbD0iIzUyNTI1MiIvPjxyZWN0IHg9IjYuMjUiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9IiM1ZTVlNWUiLz48cmVjdCB4PSI4Ljc1IiB5PSIxLjI1IiB3aWR0aD0iMS4yNSIgaGVpZ2h0PSIxNy41IiBmaWxsPSIjNzc3Ii8+PHJlY3QgeD0iMTIuNSIgeT0iMS4yNSIgd2lkdGg9IjEuMjUiIGhlaWdodD0iMTcuNSIgZmlsbD0iIzliOWI5YiIvPjxyZWN0IHg9IjExLjI1IiB5PSIxLjI1IiB3aWR0aD0iMS4yNSIgaGVpZ2h0PSIxNy41IiBmaWxsPSIjOGU4ZThlIi8+PHJlY3QgeD0iMTAiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9IiM4MjgyODIiLz48cmVjdCB4PSIxMy43NSIgeT0iMS4yNSIgd2lkdGg9IjEuMjUiIGhlaWdodD0iMTcuNSIgZmlsbD0iI2E3YTdhNyIvPjxyZWN0IHg9IjE1IiB5PSIxLjI1IiB3aWR0aD0iMS4yNSIgaGVpZ2h0PSIxNy41IiBmaWxsPSIjYjNiM2IzIi8+PHJlY3QgeD0iMTYuMjUiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9InNpbHZlciIvPjxyZWN0IHg9IjcuNSIgeT0iMS4yNSIgd2lkdGg9IjEuMjUiIGhlaWdodD0iMTcuNSIgZmlsbD0iIzZhNmE2YSIvPjxwYXRoIGQ9Ik0wLC42MlYxOS4zOGMwLC4zNSwuMjgsLjYyLC42MiwuNjJIMTkuMzdjLjM1LDAsLjYyLS4yOCwuNjItLjYyVi42MmMwLS4zNS0uMjgtLjYyLS42Mi0uNjJILjYyQy4yOCwwLDAsLjI4LDAsLjYyWk0xOC43NSwxOC43NUgxLjI1VjEuMjVIMTguNzVWMTguNzVaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxyZWN0IHg9IjE3LjUiIHk9IjEuMjUiIHdpZHRoPSIxLjI1IiBoZWlnaHQ9IjE3LjUiIGZpbGw9IiNjY2MiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "dimension",
      "slot": 20,
      "children": [
        {
          "id": "dimension",
          "name": "Dimension",
          "key": "",
          "use": "Creates labeled linear, angular, or radial measurements in artwork.",
          "description": "Double-ended diagonal dimension line between two ticks.",
          "prompt": "Place a dimension line that labels the diameter of a circular part.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-dimension-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Im0xNS43NiwzLjk0aC00LjI0Yy0uMjcsMC0uNDEuMzMtLjIxLjUybDEuMjYsMS4yNi02Ljg0LDYuODQtMS4yNi0xLjI2Yy0uMTktLjE5LS41Mi0uMDYtLjUyLjIxdjQuMjRjMCwuMTcuMTQuMy4zLjNoNC4yNGMuMjcsMCwuNDEtLjMzLjIxLS41MmwtMS4yNi0xLjI2LDYuODQtNi44NCwxLjI2LDEuMjZjLjE5LjE5LjUyLjA2LjUyLS4yMXYtNC4yNGMwLS4xNy0uMTQtLjMtLjMtLjNaIiBmaWxsPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMHB4Ii8+PHJlY3QgeD0iMTYuMDYiIHk9Ii0uOTUiIHdpZHRoPSIxLjIxIiBoZWlnaHQ9IjguNTciIHJ4PSIuMyIgcnk9Ii4zIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyLjUyIDEyLjc2KSByb3RhdGUoLTQ1KSIgZmlsbD0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjBweCIvPjxyZWN0IHg9IjIuNzMiIHk9IjEyLjM4IiB3aWR0aD0iMS4yMSIgaGVpZ2h0PSI4LjU3IiByeD0iLjMiIHJ5PSIuMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEwLjgxIDcuMjQpIHJvdGF0ZSgtNDUpIiBmaWxsPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMHB4Ii8+PHJlY3QgeD0iNC40IiB5PSI1Ljc2IiB3aWR0aD0iNS4xNCIgaGVpZ2h0PSIyLjQyIiByeD0iLjYxIiByeT0iLjYxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMi44OSA2Ljk3KSByb3RhdGUoLTQ1KSIgZmlsbD0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjBweCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "eyedropper",
      "slot": 21,
      "children": [
        {
          "id": "eyedropper",
          "name": "Eyedropper",
          "key": "I",
          "use": "Samples color or appearance attributes for selected artwork.",
          "description": "Slanted pipette.",
          "prompt": "Give a selected shape the fill sampled from another object.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-eye-dropper-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNy40Nyw3LjY2bC0uODYtLjg2LDIuNzQtMi43NGMuODUtLjg1LC44NS0yLjIzLDAtMy4wOGwtLjM0LS4zNGMtLjg1LS44NS0yLjIzLS44NS0zLjA4LDBsLTIuNzQsMi43NC0uODYtLjg2Yy0uMjQtLjI0LS42Mi0uMjQtLjg2LDBsLTIuMDQsMi4wNGMtLjI0LC4yNC0uMjQsLjYyLDAsLjg2bC40MywuNDNMMy43MiwxMS45OWMtLjQ4LC40OC0uODIsMS4wOS0uOTcsMS43NWwtLjAyLC4wNmMtLjEyLC4zOS0uMzgsLjcyLS43MywuOTMtLjM5LC4xOS0uNzQsLjQyLTEuMDYsLjcxQy4zMSwxNi4wNy0uMDMsMTYuOTMsMCwxNy44MmMuMDYsMS4yNCwxLjA5LDIuMjEsMi4zMywyLjE4LC44MywwLDEuNjMtLjM1LDIuMjEtLjk1LC4yOC0uMzMsLjUyLS42OSwuNzEtMS4wOCwuMi0uMzUsLjUzLS42LC45Mi0uNzFsLjA2LS4wMmMuNjYtLjE1LDEuMjctLjQ5LDEuNzUtLjk3bDYuMTUtNi4xNSwuNDMsLjQzYy4yNCwuMjQsLjYyLC4yNCwuODYsMGwyLjA0LTIuMDRjLjI0LS4yNCwuMjQtLjYyLDAtLjg2aDBaTTcuMTUsMTUuNDJjLS4zMiwuMzItLjczLC41NS0xLjE3LC42NWgtLjA2Yy0uNzEsLjItMS4zMiwuNjYtMS43LDEuMjktLjA1LC4wOS0uMSwuMTgtLjE1LC4yNy0uMSwuMjEtLjIzLC40LS4zOCwuNTctLjMxLC4zMS0uNzEsLjUyLTEuMTQsLjU4LS4zNywuMDYtLjc1LS4wNS0xLjAzLS4zLS4yNi0uMjgtLjM3LS42Ni0uMy0xLjAzLC4wNi0uNDMsLjI3LS44MywuNTgtMS4xNCwuMjItLjE4LC40Ni0uMzQsLjcyLS40N2wuMDUtLjAzaDBjLjY1LS4zOCwxLjEzLTEsMS4zMy0xLjczbC4wMi0uMDdjLjEtLjQ0LC4zMy0uODUsLjY1LTEuMTdsNi4xNC02LjE0LDIuNTcsMi41Ny02LjE0LDYuMTRaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "measure",
          "name": "Measure",
          "key": "",
          "use": "Reports measurements in the Info panel, including distance and angle between two points.",
          "description": "Diagonal ruler with tick marks.",
          "prompt": "Read the distance between two corners in the Info panel without placing a dimension label.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-measure-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNC40OSwuMjdMLjE4LDE0LjU4Yy0uMjQsLjI1LS4yNCwuNjQsMCwuODlsNC40NCw0LjQ0Yy4yNSwuMjQsLjY0LC4yNCwuODksMGwyLjMzLTIuMzMtMy4zMy0zLjMzYy0uMTItLjEyLS4xMi0uMzIsMC0uNDRsLjUtLjVjLjEyLS4xMiwuMzItLjEyLC40NCwwbDMuMzMsMy4zMywzLjQ5LTMuNDktMS45NC0xLjk0Yy0uMTItLjEyLS4xMi0uMzIsMC0uNDRsLjQ0LS40NGMuMTItLjEyLC4zMi0uMTIsLjQ0LDBsMS45NCwxLjk0LDMuNC0zLjQtMy4zMy0zLjMzYy0uMTItLjEyLS4xMi0uMzIsMC0uNDRsLjU5LS41OWMuMTItLjEyLC4zMi0uMTIsLjQ0LDBsMy4zMywzLjMzLDIuMjItMi4yMmMuMjQtLjI1LC4yNC0uNjQsMC0uODlMMTUuMzgsLjI3Yy0uMjUtLjI0LS42NC0uMjQtLjg5LDBaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "blend",
      "slot": 22,
      "children": [
        {
          "id": "blend",
          "name": "Blend",
          "key": "W",
          "use": "Builds intermediate objects between selected shapes.",
          "description": "Square and circles shifting in size and tone.",
          "prompt": "Make a row of intermediate shapes that changes from a square to a circle.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-modify-blend-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMCwxMy4zM2MwLTIuMjEsMS4zMi00LjIxLDMuMzQtNS4wOS0uMjktMS0xLjE5LTEuNjgtMi4yMy0xLjY5aC0yLjIyYy0xLjI5LDAtMi4zMywxLjA0LTIuMzMsMi4zM2gwdjIuMjJjMCwxLjI5LDEuMDQsMi4zMywyLjMzLDIuMzNoMS4xMnMtLjAxLS4wNy0uMDEtLjExWiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNMTAuMDEsMTMuNDRoLTEuMTJjLTEuMjksMC0yLjMzLTEuMDQtMi4zMy0yLjMzaDB2LTIuMjJjMC0xLjI5LDEuMDQtMi4zMywyLjMzLTIuMzNoMi4yMmMxLjA0LDAsMS45NSwuNjksMi4yMywxLjY5LC4zLS4xMywuNjItLjIzLC45NC0uMzEtLjQyLTEuNDEtMS43MS0yLjM4LTMuMTgtMi4zOGgtMi4yMmMtMS44NCwwLTMuMzMsMS40OS0zLjMzLDMuMzN2Mi4yMmMwLDEuODQsMS40OSwzLjMzLDMuMzMsMy4zM2gxLjIyYy0uMDYtLjMzLS4xLS42Ni0uMS0xWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTguODksNC40NHYtMS45NGMwLS4xNS0uMTItLjI4LS4yOC0uMjhILjI4Yy0uMTUsMC0uMjgsLjEyLS4yOCwuMjhWMTAuODNjMCwuMTUsLjEyLC4yOCwuMjgsLjI4SDQuNDR2LTIuMjJjMC0yLjQ1LDEuOTktNC40NCw0LjQ0LTQuNDRaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTUuNTYsOS44OWMxLjksMCwzLjQ0LDEuNTQsMy40NCwzLjQ0cy0xLjU0LDMuNDQtMy40NCwzLjQ0LTMuNDQtMS41NC0zLjQ0LTMuNDQsMS41NC0zLjQ0LDMuNDQtMy40NGgwWm0wLTFjLTIuNDUsMC00LjQ0LDEuOTktNC40NCw0LjQ0czEuOTksNC40NCw0LjQ0LDQuNDQsNC40NC0xLjk5LDQuNDQtNC40NC0xLjk5LTQuNDQtNC40NC00LjQ0WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "symbol-sprayer",
      "slot": 23,
      "children": [
        {
          "id": "symbol-sprayer",
          "name": "Symbol Sprayer",
          "key": "Shift+S",
          "use": "Places multiple instances of a symbol into a symbol set.",
          "description": "Spray can beside a cluster of dots.",
          "prompt": "Spray a cluster of the selected leaf symbol onto an artboard.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-spayer-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MCkiPjxjaXJjbGUgY3g9Ii0yNjIuMiIgY3k9IjMuMyIgcj0iMS4xIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSItMjY4LjkiIGN5PSIzLjMiIHI9IjEuMSIgZmlsbD0iY3VycmVudENvbG9yIi8+PGNpcmNsZSBjeD0iLTI2NS42IiBjeT0iMy4zIiByPSIxLjEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9Ii0yNjUuNiIgY3k9IjYuNyIgcj0iMS4xIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSItMjY4LjkiIGN5PSI2LjciIHI9IjEuMSIgZmlsbD0iY3VycmVudENvbG9yIi8+PGNpcmNsZSBjeD0iLTI2OC45IiBjeT0iMTAiIHI9IjEuMSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS0yNTUuNiwxMC40YzEsMCwxLjgsMC44LDEuOCwxLjhzLTAuOCwxLjgtMS44LDEuOGMtMSwwLTEuOC0wLjgtMS44LTEuOCBTLTI1Ni41LDEwLjQtMjU1LjYsMTAuNEwtMjU1LjYsMTAuNHogTS0yNTUuNiw4LjljLTEuOCwwLTMuMywxLjUtMy4zLDMuM3MxLjUsMy4zLDMuMywzLjNzMy4zLTEuNSwzLjMtMy4zUy0yNTMuNyw4LjktMjU1LjYsOC45eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMjUxLjEsNS41Yy0xLjEsMC4xLTEuOS0wLjMtMi4yLTEuMVYxLjdjMC0wLjMtMC4yLTAuNi0wLjYtMC42aC0zLjNjLTAuMywwLTAuNiwwLjItMC42LDAuNiB2MC42aC0wLjZjLTAuMywwLTAuNiwwLjItMC42LDAuNnYwLjZjMCwwLjMsMC4yLDAuNiwwLjYsMC42aDAuNnYwLjZjLTAuNCwwLjctMS4xLDEuMS0yLjIsMS4xaC0wLjZjLTAuMywwLTAuNiwwLjItMC42LDAuNnYxMi4yIGMwLDAuMywwLjIsMC42LDAuNiwwLjZoMTBjMC4zLDAsMC42LTAuMiwwLjYtMC42VjYuMWMwLTAuMy0wLjItMC42LTAuNi0wLjZMLTI1MS4xLDUuNUwtMjUxLjEsNS41eiBNLTI1MS4xLDE3LjhoLTguOVY2LjdoOC45IEMtMjUxLjEsNi43LTI1MS4xLDE3LjgtMjUxLjEsMTcuOHoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "symbol-shifter",
          "name": "Symbol Shifter",
          "key": "",
          "use": "Moves symbol instances within a set.",
          "description": "Three arrows next to a ring.",
          "prompt": "Shift a few leaves inside a symbol set without moving the entire set.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-shifter-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwOCkiPjxwYXRoIGQ9Ik0tOTYuNSw4Yy0xLjksMC0zLjUsMS42LTMuNSwzLjVzMS42LDMuNSwzLjUsMy41czMuNS0xLjYsMy41LTMuNVMtOTQuNiw4LTk2LjUsOEwtOTYuNSw4eiBNLTk2LjUsMTMuNWMtMS4xLDAtMi0wLjktMi0yczAuOS0yLDItMnMyLDAuOSwyLDJTLTk1LjQsMTMuNS05Ni41LDEzLjV6IiBvcGFjaXR5PSIwLjMiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tOTYuNSw4YzEuOSwwLDMuNSwxLjYsMy41LDMuNXMtMS42LDMuNS0zLjUsMy41cy0zLjUtMS42LTMuNS0zLjVTLTk4LjQsOC05Ni41LDhMLTk2LjUsOHogTS05Ni41LDYuOGMtMi42LDAtNC43LDIuMS00LjcsNC43czIuMSw0LjcsNC43LDQuN3M0LjctMi4xLDQuNy00LjdTLTkzLjksNi44LTk2LjUsNi44eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tOTYuNSwxMC42YzAuNSwwLDAuOSwwLjQsMC45LDAuOXMtMC40LDAuOS0wLjksMC45cy0wLjktMC40LTAuOS0wLjlsMCwwIEMtOTcuNCwxMS05NywxMC42LTk2LjUsMTAuNnogTS05Ni41LDkuNWMtMS4xLDAtMiwwLjktMiwyczAuOSwyLDIsMnMyLTAuOSwyLTJTLTk1LjQsOS41LTk2LjUsOS41eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTAwLjgsNi4ybC00LTRsMS43LTEuNmMwLjEtMC4xLDAuMS0wLjQsMC0wLjVjLTAuMS0wLjEtMC4yLTAuMS0wLjItMC4xaC00LjZ2NC42IGMwLDAuMiwwLjIsMC4zLDAuMywwLjNjMC4xLDAsMC4yLDAsMC4yLTAuMWwxLjctMS43bDQsNEwtMTAwLjgsNi4yTC0xMDAuOCw2LjJ6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS04OCw4LjJsLTYtNmwxLjctMS42YzAuMS0wLjEsMC4xLTAuNCwwLTAuNUMtOTIuNCwwLTkyLjUsMC05Mi42LDBoLTQuNnY0LjYgYzAsMC4yLDAuMiwwLjMsMC4zLDAuM2MwLjEsMCwwLjIsMCwwLjItMC4xbDEuNy0xLjdsNiw2TC04OCw4LjJMLTg4LDguMnoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTk4LjgsMTlsLTYtNmwxLjctMS42YzAuMS0wLjEsMC4xLTAuNCwwLTAuNWMtMC4xLTAuMS0wLjItMC4xLTAuMi0wLjFoLTQuNnY0LjYgYzAsMC4yLDAuMiwwLjMsMC4zLDAuM2MwLjEsMCwwLjIsMCwwLjItMC4xbDEuNy0xLjZsNiw2TC05OC44LDE5TC05OC44LDE5eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "symbol-scruncher",
          "name": "Symbol Scruncher",
          "key": "",
          "use": "Changes the spacing between neighboring symbol instances.",
          "description": "Small rings drawn toward a central arrow.",
          "prompt": "Pull the scattered symbols closer together within one part of a set.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-scruncher-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0KSI+PHBhdGggZD0iTS0zNy41LDguOWMtMS40LDAtMi42LDEuMi0yLjYsMi42czEuMiwyLjYsMi42LDIuNnMyLjYtMS4yLDIuNi0yLjZTLTM2LjEsOC45LTM3LjUsOC45IEwtMzcuNSw4Ljl6IE0tMzcuNSwxM2MtMC44LDAtMS41LTAuNy0xLjUtMS41czAuNy0xLjUsMS41LTEuNWMwLjgsMCwxLjUsMC43LDEuNSwxLjVTLTM2LjcsMTMtMzcuNSwxM3oiIG9wYWNpdHk9IjAuMyIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS0zNy41LDguOWMxLjQsMCwyLjYsMS4yLDIuNiwyLjZzLTEuMiwyLjYtMi42LDIuNnMtMi42LTEuMi0yLjYtMi42Uy0zOC45LDguOS0zNy41LDguOSBMLTM3LjUsOC45eiBNLTM3LjUsOGMtMS45LDAtMy41LDEuNi0zLjUsMy41czEuNiwzLjUsMy41LDMuNXMzLjUtMS42LDMuNS0zLjVTLTM1LjYsOC0zNy41LDh6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS0zNy41LDEwLjhjMC40LDAsMC43LDAuMywwLjcsMC43cy0wLjMsMC43LTAuNywwLjdjLTAuNCwwLTAuNy0wLjMtMC43LTAuNyBTLTM3LjksMTAuOC0zNy41LDEwLjhMLTM3LjUsMTAuOHogTS0zNy41LDEwYy0wLjgsMC0xLjUsMC43LTEuNSwxLjVzMC43LDEuNSwxLjUsMS41YzAuOCwwLDEuNS0wLjcsMS41LTEuNVMtMzYuNywxMC0zNy41LDEweiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tNDYuNSwxMC45Yy0wLjIsMC0wLjQsMC0wLjUsMC4xYy0wLjIsMS4yLTAuOSwyLjItMiwyLjdjMC4xLDEuNCwxLjQsMi41LDIuOCwyLjQgYzEuNC0wLjEsMi41LTEuNCwyLjQtMi44Qy00NCwxMS45LTQ1LjEsMTAuOS00Ni41LDEwLjlMLTQ2LjUsMTAuOXogTS00Ni41LDE1Yy0wLjgsMC0xLjUtMC43LTEuNS0xLjVzMC43LTEuNSwxLjUtMS41IHMxLjUsMC43LDEuNSwxLjVTLTQ1LjYsMTUtNDYuNSwxNXoiIG9wYWNpdHk9IjAuMyIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS00Ni41LDEyLjhjMC40LDAsMC43LDAuMywwLjcsMC43cy0wLjMsMC43LTAuNywwLjdzLTAuNy0wLjMtMC43LTAuN2wwLDAgQy00Ny4yLDEzLjEtNDYuOSwxMi44LTQ2LjUsMTIuOHogTS00Ni41LDEyYy0wLjgsMC0xLjUsMC43LTEuNSwxLjVzMC43LDEuNSwxLjUsMS41czEuNS0wLjcsMS41LTEuNVMtNDUuNiwxMi00Ni41LDEyeiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tNTAuNSw3LjljLTEuNCwwLTIuNiwxLjItMi42LDIuNnMxLjIsMi42LDIuNiwyLjZzMi42LTEuMiwyLjYtMi42Uy00OSw3LjktNTAuNSw3LjkgQy01MC41LDcuOS01MC41LDcuOS01MC41LDcuOXogTS01MC41LDEyYy0wLjgsMC0xLjUtMC43LTEuNS0xLjVTLTUxLjMsOS01MC41LDljMC44LDAsMS41LDAuNywxLjUsMS41Uy00OS42LDEyLTUwLjUsMTJ6IiBvcGFjaXR5PSIwLjMiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tNDYuNSwxMGMtMC4yLDAtMC40LDAtMC41LDBjLTAuMi0xLjktMi0zLjMtMy45LTMuMWMtMS45LDAuMi0zLjMsMi0zLDMuOSBjMC4yLDEuOSwyLDMuMywzLjksMy4xYzAsMCwwLjEsMCwwLjEsMGMwLjIsMS45LDIsMy4zLDMuOSwzYzEuOS0wLjIsMy4zLTIsMy0zLjlDLTQzLjIsMTEuMy00NC43LDEwLTQ2LjUsMTBMLTQ2LjUsMTB6IE0tNTMuMSwxMC41YzAtMS40LDEuMi0yLjYsMi42LTIuNnMyLjYsMS4yLDIuNiwyLjZzLTEuMiwyLjYtMi42LDIuNlMtNTMuMSwxMS45LTUzLjEsMTAuNUMtNTMuMSwxMC41LTUzLjEsMTAuNS01My4xLDEwLjV6IE0tNDYuNSwxNi4xYy0xLjMsMC0yLjUtMS0yLjYtMi40YzEuMS0wLjUsMS45LTEuNSwyLTIuN2wwLDBjMS40LTAuMywyLjgsMC42LDMuMSwyYzAuMywxLjQtMC42LDIuOC0yLDMuMSBDLTQ2LjEsMTYuMS00Ni4zLDE2LjEtNDYuNSwxNi4xTC00Ni41LDE2LjF6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTS01MC41LDkuOGMwLjQsMCwwLjcsMC4zLDAuNywwLjdzLTAuMywwLjctMC43LDAuN3MtMC43LTAuMy0wLjctMC43bDAsMCBDLTUxLjIsMTAuMS01MC45LDkuOC01MC41LDkuOHogTS01MC41LDljLTAuOCwwLTEuNSwwLjctMS41LDEuNXMwLjcsMS41LDEuNSwxLjVjMC44LDAsMS41LTAuNywxLjUtMS41Uy00OS42LDktNTAuNSw5eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMzYuNSw2LjhsLTIuMi0yLjJsMS4yLTEuMmMwLjEtMC4xLDAuMS0wLjMsMC0wLjNjMCwwLTAuMS0wLjEtMC4yLTAuMUgtNDF2My40IGMwLDAuMSwwLjEsMC4yLDAuMiwwLjJjMC4xLDAsMC4xLDAsMC4yLTAuMWwxLjItMS4ybDIuMiwyLjJMLTM2LjUsNi44TC0zNi41LDYuOHoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTQ3LjUsNi44bDIuMi0yLjJsLTEuMi0xLjJjLTAuMS0wLjEtMC4xLTAuMywwLTAuM2MwLDAsMC4xLTAuMSwwLjItMC4xaDMuNHYzLjQgYzAsMC4xLTAuMSwwLjItMC4yLDAuMmMtMC4xLDAtMC4xLDAtMC4yLTAuMWwtMS4yLTEuMmwtMi4yLDIuMkwtNDcuNSw2LjhMLTQ3LjUsNi44eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "symbol-sizer",
          "name": "Symbol Sizer",
          "key": "",
          "use": "Changes the size of individual instances in a symbol set.",
          "description": "Nested circles of different sizes with an arrow.",
          "prompt": "Enlarge a few leaves in a symbol set without scaling their neighbors.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-sizer.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE2MikiPjxwYXRoIGQ9Ik0tMTQ3LjYsMTFjLTEuNSwwLTIuOCwxLjItMi44LDIuOHMxLjIsMi44LDIuOCwyLjhzMi44LTEuMiwyLjgtMi44Uy0xNDYuMSwxMS0xNDcuNiwxMSBDLTE0Ny42LDExLTE0Ny42LDExLTE0Ny42LDExeiBNLTE0Ny42LDE1LjNjLTAuOSwwLTEuNi0wLjctMS42LTEuNnMwLjctMS42LDEuNi0xLjZzMS42LDAuNywxLjYsMS42Uy0xNDYuNywxNS4zLTE0Ny42LDE1LjN6IiBvcGFjaXR5PSIwLjMiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTQ3LjYsMTFjMS41LDAsMi44LDEuMiwyLjgsMi44cy0xLjIsMi44LTIuOCwyLjhzLTIuOC0xLjItMi44LTIuOFMtMTQ5LjIsMTEtMTQ3LjYsMTEgQy0xNDcuNiwxMS0xNDcuNiwxMS0xNDcuNiwxMXogTS0xNDcuNiwxMGMtMi4xLDAtMy43LDEuNy0zLjcsMy43czEuNywzLjcsMy43LDMuN3MzLjctMS43LDMuNy0zLjdTLTE0NS42LDEwLTE0Ny42LDEweiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTQ3LjYsMTNjMC40LDAsMC44LDAuMywwLjgsMC44cy0wLjMsMC44LTAuOCwwLjhzLTAuOC0wLjMtMC44LTAuOGwwLDAgQy0xNDguNCwxMy4zLTE0OCwxMy0xNDcuNiwxM3ogTS0xNDcuNiwxMi4xYy0wLjksMC0xLjYsMC43LTEuNiwxLjZzMC43LDEuNiwxLjYsMS42czEuNi0wLjcsMS42LTEuNlMtMTQ2LjcsMTIuMS0xNDcuNiwxMi4xeiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxwYXRoIGQ9Ik0tMTQyLDlsLTQuNy00LjdsMS4zLTEuM2MwLjEtMC4xLDAuMS0wLjMsMC0wLjRjMCwwLTAuMS0wLjEtMC4yLTAuMWgtMy42djMuNiBjMCwwLjIsMC4xLDAuMywwLjMsMC4zYzAuMSwwLDAuMSwwLDAuMi0wLjFsMS4zLTEuM2w0LjcsNC43TC0xNDIsOXoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTE1OS4yLDQuOWMtMy4xLDIuMi0zLjgsNi42LTEuNSw5LjdjMS4xLDEuNSwyLjgsMi41LDQuNiwyLjhjLTAuNi0wLjQtMS4xLTAuOS0xLjUtMS40Yy0zLTEuMy00LjQtNC45LTMtNy45IGMxLjMtMyw0LjktNC40LDcuOS0zYzAuNCwwLjIsMC45LDAuNCwxLjIsMC43YzAuNywwLjEsMS4zLDAuMywxLjksMC42Qy0xNTEuOCwzLjQtMTU2LjEsMi43LTE1OS4yLDQuOUwtMTU5LjIsNC45eiIgb3BhY2l0eT0iMC4zIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48cGF0aCBkPSJNLTE1MS42LDE2LjRjLTIuNCwwLjUtNC43LTEuMS01LjEtMy40Yy0wLjUtMi40LDEuMS00LjcsMy40LTUuMWMxLjUtMC4zLDMuMSwwLjIsNC4xLDEuNCBjMC4zLTAuMSwwLjctMC4yLDEtMC4yYy0xLjgtMi40LTUuMS0yLjktNy40LTEuMXMtMi45LDUuMS0xLjEsNy40YzEuMywxLjgsMy43LDIuNiw1LjgsMS45Qy0xNTEuMSwxNy0xNTEuNCwxNi43LTE1MS42LDE2LjR6IiBvcGFjaXR5PSIwLjYiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "symbol-spinner",
          "name": "Symbol Spinner",
          "key": "",
          "use": "Rotates instances within a symbol set.",
          "description": "Circular arrows around a ring.",
          "prompt": "Turn several grass symbols to point in a different direction.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-spinner-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMCw2LjkxYy0xLjcsMC0zLjA5LDEuMzgtMy4wOSwzLjA5czEuMzgsMy4wOSwzLjA5LDMuMDksMy4wOS0xLjM4LDMuMDktMy4wOS0xLjM4LTMuMDktMy4wOS0zLjA5aDBabTAsNC44N2MtLjk4LDAtMS43OC0uOC0xLjc4LTEuNzhzLjgtMS43OCwxLjc4LTEuNzgsMS43OCwuOCwxLjc4LDEuNzgtLjgsMS43OC0xLjc4LDEuNzhaIiBvcGFjaXR5PSIuMyIvPjxwYXRoIGQ9Ik0xMCw2LjkxYzEuNywwLDMuMDksMS4zOCwzLjA5LDMuMDlzLTEuMzgsMy4wOS0zLjA5LDMuMDktMy4wOS0xLjM4LTMuMDktMy4wOSwxLjM4LTMuMDksMy4wOS0zLjA5aDBabTAtMS4wN2MtMi4yOSwwLTQuMTUsMS44Ni00LjE1LDQuMTVzMS44Niw0LjE1LDQuMTUsNC4xNSw0LjE1LTEuODYsNC4xNS00LjE1LTEuODYtNC4xNS00LjE1LTQuMTVaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTAsOS4xN2MuNDYsMCwuODMsLjM3LC44MywuODNzLS4zNywuODMtLjgzLC44My0uODMtLjM3LS44My0uODNoMGMwLS40NiwuMzctLjgzLC44My0uODNabTAtLjk1Yy0uOTgsMC0xLjc4LC44LTEuNzgsMS43OHMuOCwxLjc4LDEuNzgsMS43OCwxLjc4LS44LDEuNzgtMS43OC0uOC0xLjc4LTEuNzgtMS43OFoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNy4wNywxNS4yOGMtMy45NiwzLjA0LTEwLjczLDQuMjUtMTMuOTQtMi41MmgwbDEuMS0uMjhjLjE2LS4wNCwuMjYtLjIsLjIyLS4zNiwwLS4wNC0uMDMtLjA3LS4wNS0uMTFMMS4xLDcuNjMsMCwxMy4xYy0uMDMsLjE2LC4wNywuMzIsLjIzLC4zNSwuMDQsMCwuMDksMCwuMTMsMGwxLjM2LS4zNGgwYzMuMjcsNy45OCwxMi41Miw2LjU3LDE1LjU0LDIuMzcsLjE3LS4yNCwuMDMtLjM3LS4yLS4yWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE5LjYzLDYuNTVsLTEuMzYsLjM0aDBDMTUtMS4wOCw1Ljc1LC4zMiwyLjczLDQuNTJjLS4xNywuMjQtLjAzLC4zNywuMiwuMkM2Ljg5LDEuNjgsMTMuNjcsLjQ3LDE2Ljg3LDcuMjRoMGwtMS4xLC4yOGMtLjE2LC4wNC0uMjYsLjItLjIyLC4zNiwwLC4wNCwuMDMsLjA3LC4wNSwuMTFsMy4yOSw0LjM5LDEuMDktNS40N2MuMDMtLjE2LS4wNy0uMzItLjIzLS4zNS0uMDQsMC0uMDksMC0uMTMsMFoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "symbol-stainer",
          "name": "Symbol Stainer",
          "key": "",
          "use": "Tints symbol instances toward a chosen color.",
          "description": "Tipped paint container beside rings.",
          "prompt": "Tint selected areas of a leaf symbol set toward orange.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-stainer-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik00Ljk4LDQuNTZsLTEuODYtMS44OGMtLjMtLjMtLjgtLjMtMS4xLDAtLjMsLjMtLjMsLjgsMCwxLjFsMS44NiwxLjg4LDEuMS0xLjFaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTMuNDIsMTIuOTVoMGMuNTMsLjY5LC40LDEuNjctLjI4LDIuMi0uNjgsLjUzLTEuNjYsLjQtMi4xOS0uMjgtLjM5LS41LS40My0xLjE5LS4xMS0xLjc0LS40OCwuMy0xLjA5LDEuMDItMS4zNSwuODcsLjA1LDEuNDksMS4zLDIuNjUsMi43OCwyLjYsMS4zNy0uMDUsMi40OS0xLjEyLDIuNTktMi40OS0uNTctLjI1LTEuMDctLjY1LTEuNDQtMS4xNVoiIG9wYWNpdHk9Ii4zIi8+PHBhdGggZD0iTTEzLjYzLDEwLjc4YzAsMS40OSwxLjIxLDIuNywyLjcsMi43czIuNy0xLjIxLDIuNy0yLjctMS4yMS0yLjctMi43LTIuN2MtMS40OSwwLTIuNywxLjIxLTIuNywyLjdoMFptMS4xNCwwYzAtLjg2LC43LTEuNTYsMS41Ni0xLjU2czEuNTYsLjcsMS41NiwxLjU2LS43LDEuNTYtMS41NiwxLjU2LTEuNTYtLjctMS41Ni0xLjU2WiIgb3BhY2l0eT0iLjMiLz48cGF0aCBkPSJNMTYuMzMsNy4xNGMtMS44MywwLTMuMzcsMS4zNi0zLjYxLDMuMTctLjA3LS4wMS0uMTUtLjAxLS4yMi0uMDItLjE3LTEuMjUtLjY0LTMuMTMtLjY0LTMuMTMtLjMyLTEuMjctMS41Mi0xLjU1LTIuNzgtMS43MmwtMi4xMi0yLjE0Yy0uMi0uMi0uNTMtLjItLjc0LDBoMGwtMS4yNiwxLjI2LDEuNDgsMS40OWMuMzEsLjMsLjMyLC43OSwuMDIsMS4xcy0uNzksLjMyLTEuMSwuMDJsLS4wMi0uMDItMS40OC0xLjQ5TC4xNSw5LjM5Yy0uMiwuMi0uMiwuNTMsMCwuNzRoMGwzLjUsMy41Yy4yLC4yLC41MywuMiwuNzQsMGgwbDYuMDItNi4wM2MuMi0uMiwuMi0uNTIsMC0uNzMsLjA5LS4wNiwuMjEtLjA0LC4yOCwuMDUsMCwuMDEsLjAxLC4wMiwuMDIsLjAzLC4yNiwuNDksLjM2LDEuNDYtLjI3LDIuOS0uMjUsLjQzLS40NiwuODctLjY1LDEuMzMtMS41MSwxLjMyLTEuNjYsMy42Mi0uMzQsNS4xMywxLjMyLDEuNTEsMy42MiwxLjY2LDUuMTMsLjM0LC42Ny0uNTgsMS4xLTEuMzksMS4yMS0yLjI3LDEuOTgsLjMyLDMuODUtMS4wMyw0LjE3LTMuMDEsLjMyLTEuOTgtMS4wMy0zLjg1LTMuMDEtNC4xNy0uMi0uMDMtLjQtLjA1LS42MS0uMDVabS00LjE2LDYuMDNjLjQsMCwuNzMsLjMzLC43MywuNzNzLS4zMywuNzMtLjczLC43My0uNzMtLjMzLS43My0uNzNoMGMwLS40LC4zMy0uNzMsLjczLS43M1ptMCwzLjQzYy0xLjQ1LDAtMi42NC0xLjE1LTIuNjktMi42MSwuMjYsLjE1LC44Ni0uNTYsMS4zNC0uODYtLjE0LC4yMy0uMjEsLjUtLjIxLC43NywwLC44NiwuNjksMS41NiwxLjU1LDEuNTcsLjg2LDAsMS41Ni0uNjksMS41Ny0xLjU1LDAtLjM1LS4xMS0uNjktLjMzLS45NmgwYy4zNywuNSwuODcsLjksMS40NCwxLjE1LS4xMSwxLjQtMS4yNywyLjQ5LTIuNjgsMi41Wm00LjE2LTMuMTJjLTEuNDksMC0yLjctMS4yMS0yLjctMi43czEuMjEtMi43LDIuNy0yLjcsMi43LDEuMjEsMi43LDIuNy0xLjIxLDIuNy0yLjcsMi43aDBaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNMTcuMDYsMTAuNzhjMCwuNC0uMzMsLjczLS43MywuNzNzLS43My0uMzMtLjczLS43MywuMzMtLjczLC43My0uNzMsLjczLC4zMywuNzMsLjczaDBabS0yLjI5LDBjMCwuODYsLjcsMS41NiwxLjU2LDEuNTZzMS41Ni0uNywxLjU2LTEuNTYtLjctMS41Ni0xLjU2LTEuNTYtMS41NiwuNy0xLjU2LDEuNTZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "symbol-screener",
          "name": "Symbol Screener",
          "key": "",
          "use": "Changes the transparency of instances within a symbol set.",
          "description": "Overlapping rings with differing opacities.",
          "prompt": "Make part of a cloud symbol set more transparent.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-screener-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik04LjQyLDguODVjMi4zOCwwLDQuMzEsMS45Myw0LjMxLDQuMzFzLTEuOTMsNC4zMS00LjMxLDQuMzEtNC4zMS0xLjkzLTQuMzEtNC4zMWgwYzAtMi4zOCwxLjkzLTQuMzEsNC4zMS00LjMxWm0wLS45NWMtMi45MSwwLTUuMjYsMi4zNi01LjI2LDUuMjZzMi4zNiw1LjI2LDUuMjYsNS4yNiw1LjI2LTIuMzYsNS4yNi01LjI2LTIuMzYtNS4yNi01LjI2LTUuMjZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBkPSJNOC40MiwxMmMuNjQsMCwxLjE2LC41MiwxLjE2LDEuMTZzLS41MiwxLjE2LTEuMTYsMS4xNi0xLjE2LS41Mi0xLjE2LTEuMTYsLjUyLTEuMTYsMS4xNi0xLjE2aDBabTAtLjk1Yy0xLjE2LDAtMi4xLC45NC0yLjEsMi4xcy45NCwyLjEsMi4xLDIuMSwyLjEtLjk0LDIuMS0yLjEtLjk0LTIuMS0yLjEtMi4xWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTguNTIsOC44NWMtMi4zOCwwLTQuMzEsMS45My00LjMxLDQuMzFzMS45Myw0LjMxLDQuMzEsNC4zMSw0LjMxLTEuOTMsNC4zMS00LjMxaDBjMC0yLjM4LTEuOTMtNC4zMS00LjMxLTQuMzFabTAsNi40MmMtMS4xNiwwLTIuMS0uOTQtMi4xLTIuMXMuOTQtMi4xLDIuMS0yLjEsMi4xLC45NCwyLjEsMi4xLS45NCwyLjEtMi4xLDIuMVoiIG9wYWNpdHk9Ii4zIi8+PHBhdGggZD0iTTE0LjczLDQuNzRjLTEuNjYsMC0zLjIyLC43OC00LjIxLDIuMTEsMCwuNDgtLjA3LC45NS0uMiwxLjQsLjEzLC4wNSwuMjYsLjExLC4zOSwuMTcsLjg2LTIuMjMsMy4zNy0zLjMzLDUuNTktMi40NywyLjIzLC44NiwzLjMzLDMuMzcsMi40Nyw1LjU5LS44LDIuMDctMy4wNSwzLjItNS4xOSwyLjYtLjA2LC4zMS0uMTUsLjYxLS4yNiwuOTEsMi44LC43OCw1LjctLjg1LDYuNDktMy42NSwuNzgtMi44LS44NS01LjctMy42NS02LjQ5LS40Ni0uMTMtLjk0LS4yLTEuNDMtLjJaIiBvcGFjaXR5PSIuMyIvPjxwYXRoIGQ9Ik0xNC43Myw3LjljLTEuMTYsMC0yLjEsLjk0LTIuMSwyLjFoMGMuMzcsLjUxLC42NiwxLjA3LC44MywxLjY3LC45MiwuNywyLjI0LC41MiwyLjk0LS40LC43LS45MiwuNTItMi4yNC0uNC0yLjk0LS4zNy0uMjgtLjgxLS40My0xLjI4LS40M1ptMCwzLjI2Yy0uNjQsMC0xLjE2LS41Mi0xLjE2LTEuMTZzLjUyLTEuMTYsMS4xNi0xLjE2Yy42NCwwLDEuMTYsLjUyLDEuMTYsMS4xNnMtLjUyLDEuMTYtMS4xNiwxLjE2aDBaIiBvcGFjaXR5PSIuMyIvPjxwYXRoIGQ9Ik01LjI2LDguOTVoLjAxYy41LS4zNywxLjA2LS42NiwxLjY2LS44MywuNy0uOTIsLjUxLTIuMjQtLjQxLTIuOTQtLjkyLS43LTIuMjQtLjUxLTIuOTQsLjQxLS43LC45Mi0uNTEsMi4yNCwuNDEsMi45NCwuMzcsLjI4LC44MSwuNDIsMS4yNywuNDJabTAtMy4yNmMuNjQsMCwxLjE2LC41MiwxLjE2LDEuMTZzLS41MiwxLjE2LTEuMTYsMS4xNi0xLjE2LS41Mi0xLjE2LTEuMTZoMGMwLS42NCwuNTItMS4xNiwxLjE2LTEuMTZaIiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik01LjI3LDguOTVoLS4wMWMtMS4xNywuMDEtMi4xMy0uOTMtMi4xNC0yLjEtLjAxLTEuMTcsLjkzLTIuMTMsMi4xLTIuMTQsMS4xNy0uMDEsMi4xMywuOTMsMi4xNCwyLjEsMCwuNDctLjE1LC45My0uNDQsMS4zMSwuODEtLjI0LDEuNjYtLjI4LDIuNDgtLjEyLC42NC0yLjMtLjcxLTQuNjctMy01LjMxLTIuMy0uNjQtNC42NywuNzEtNS4zMSwzLS41OSwyLjEzLC41Myw0LjM3LDIuNTksNS4xNywuMzctLjc1LC45MS0xLjQxLDEuNTgtMS45MVoiIG9wYWNpdHk9Ii4zIi8+PHBhdGggZD0iTTMuNjksMTAuODZDMS40NywxMCwuMzYsNy40OSwxLjIzLDUuMjdTNC41OSwxLjk0LDYuODIsMi44YzIuMDcsLjgsMy4yLDMuMDUsMi42LDUuMTksLjMxLC4wNiwuNjEsLjE1LC45MSwuMjYsLjc4LTIuOC0uODUtNS43LTMuNjUtNi40OEMzLjg4LC45OSwuOTgsMi42MiwuMiw1LjQyYy0uNzMsMi42MSwuNjQsNS4zNCwzLjE2LDYuMzIsLjA4LS4zLC4yLS42LC4zMy0uODhaIiBvcGFjaXR5PSIuNiIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "symbol-styler",
          "name": "Symbol Styler",
          "key": "",
          "use": "Applies a selected graphic style to instances in a symbol set.",
          "description": "Overlapping square outlines and a circular symbol.",
          "prompt": "Brush a chosen graphic style onto a few scattered star symbols.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-symbol-styler-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMiw1Ljg3YzEuMTgsMCwyLjEzLC45NiwyLjEzLDIuMTNzLS45NiwyLjEzLTIuMTMsMi4xMy0yLjEzLS45Ni0yLjEzLTIuMTMsLjk2LTIuMTMsMi4xMy0yLjEzaDBabTAtMS4yYy0xLjg0LDAtMy4zMywxLjQ5LTMuMzMsMy4zM3MxLjQ5LDMuMzMsMy4zMywzLjMzLDMuMzMtMS40OSwzLjMzLTMuMzMtMS40OS0zLjMzLTMuMzMtMy4zM1oiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMiwxLjJjLTMuNzYsMC02LjgsMy4wNS02LjgsNi44LDAsLjQ1LC4wNCwuODksLjEzLDEuMzNoLjY3Yy4zNywwLC42NywuMywuNjcsLjY3djJoMy4zM2MuMzcsMCwuNjcsLjMsLjY3LC42N3YyYzMuNjgsLjc0LDcuMjctMS42NCw4LjAxLTUuMzMsLjc0LTMuNjgtMS42NC03LjI3LTUuMzMtOC4wMS0uNDQtLjA5LS44OS0uMTMtMS4zNS0uMTNabTAsMTAuMTNjLTEuODQsMC0zLjMzLTEuNDktMy4zMy0zLjMzczEuNDktMy4zMywzLjMzLTMuMzMsMy4zMywxLjQ5LDMuMzMsMy4zMy0xLjQ5LDMuMzMtMy4zMywzLjMzWiIgb3BhY2l0eT0iLjMiLz48cGF0aCBkPSJNMTIsMEM3LjU4LDAsNCwzLjU4LDQsOGMwLC40NSwuMDQsLjg5LC4xMSwxLjMzSC42N0MuMyw5LjMzLDAsOS42MywwLDEwdjUuMzNjMCwuMzcsLjMsLjY3LC42NywuNjdoMnYzLjMzYzAsLjM3LC4zLC42NywuNjcsLjY3aDYuNjdjLjM3LDAsLjY3LS4zLC42Ny0uNjd2LTMuNDRjNC4zNiwuNzMsOC40OC0yLjIsOS4yMi02LjU2QzIwLjYyLDQuOTcsMTcuNjgsLjg1LDEzLjMzLC4xMSwxMi44OSwuMDQsMTIuNDUsMCwxMiwwWk0xLjMzLDE0LjY3di00aDR2NEgxLjMzWm02LjY3LDIuNjdoLTIuNjd2LTEuMzNoLjY3Yy4zNywwLC42Ny0uMywuNjctLjY3di0uNjdoMS4zM3YyLjY3Wm00LTIuNTNjLS40NSwwLS44OS0uMDUtMS4zMy0uMTN2LTJjMC0uMzctLjMtLjY3LS42Ny0uNjdoLTMuMzN2LTJjMC0uMzctLjMtLjY3LS42Ny0uNjdoLS42N2MtLjc0LTMuNjgsMS42NS03LjI2LDUuMzMtOCwzLjY4LS43NCw3LjI2LDEuNjUsOCw1LjMzLC43NCwzLjY4LTEuNjUsNy4yNi01LjMzLDgtLjQ0LC4wOS0uODksLjEzLTEuMzMsLjEzWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "column-graph",
      "slot": 24,
      "children": [
        {
          "id": "column-graph",
          "name": "Column Graph",
          "key": "J",
          "use": "Creates a graph with separate vertical columns for values.",
          "description": "Axes with upright bars.",
          "prompt": "Compare the sales of four products using separate upright columns.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-column-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOC44OSwxNy4yMlY1LjU2YzAtLjMxLS4yNS0uNTYtLjU2LS41NmgtMi4yMmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djExLjY3aC0yLjIyVjMuMzNjMC0uMzEtLjI1LS41Ni0uNTYtLjU2aC0yLjIyYy0uMzEsMC0uNTYsLjI1LS41NiwuNTZ2MTMuODloLTIuMjJ2LTcuMjJjMC0uMzEtLjI1LS41Ni0uNTYtLjU2aC0yLjIyYy0uMzEsMC0uNTYsLjI1LS41NiwuNTZ2Ny4yMkgxLjExVjEuOTRjMC0uMTUtLjEyLS4yOC0uMjgtLjI4SC4yOGMtLjE1LDAtLjI4LC4xMi0uMjgsLjI4VjE4LjA2YzAsLjE1LC4xMiwuMjgsLjI4LC4yOEgxOS43MmMuMTUsMCwuMjgtLjEyLC4yOC0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yOC0uMjhoLS44M1oiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "stacked-column-graph",
          "name": "Stacked Column Graph",
          "key": "",
          "use": "Creates vertical columns whose segments show the components of each total.",
          "description": "Axes with vertical bars divided into segments.",
          "prompt": "Show each month's total sales and its product breakdown in one vertical stack.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-stacked-column-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOC44OSwzLjMzYzAtLjMxLS4yNS0uNTYtLjU2LS41NmgtMi4yMmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djMuODloMy4zM1YzLjMzWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEzLjMzLDEwYzAtLjMxLS4yNS0uNTYtLjU2LS41NmgtMi4yMmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djMuODloMy4zM3YtMy44OVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxyZWN0IHg9IjEwIiB5PSIxMy44OSIgd2lkdGg9IjMuMzMiIGhlaWdodD0iMi4yMiIgb3BhY2l0eT0iLjYiLz48cmVjdCB4PSIxNS41NiIgeT0iNy4yMiIgd2lkdGg9IjMuMzMiIGhlaWdodD0iNC40NCIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNNy43OCw1LjU2YzAtLjMxLS4yNS0uNTYtLjU2LS41NmgtMi4yMmMtLjMxLDAtLjU2LC4yNS0uNTYsLjU2djMuODloMy4zM3YtMy44OVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xOS43MiwxNy4yMmgtLjgzdi01LjU2aC0zLjMzdjUuNTZoLTIuMjJ2LTEuMTFoLTMuMzN2MS4xMWgtMi4yMnYtNi42N2gtMy4zM3Y2LjY3SDEuMTFWMS45NGMwLS4xNS0uMTItLjI4LS4yOC0uMjhILjI4Yy0uMTUsMC0uMjgsLjEyLS4yOCwuMjhWMTguMDZjMCwuMTUsLjEyLC4yOCwuMjgsLjI4SDE5LjcyYy4xNSwwLC4yOC0uMTIsLjI4LS4yOHYtLjU2YzAtLjE1LS4xMi0uMjgtLjI4LS4yOFoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxyZWN0IHg9IjQuNDQiIHk9IjkuNDQiIHdpZHRoPSIzLjMzIiBoZWlnaHQ9IjEuMTEiIG9wYWNpdHk9Ii42Ii8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "bar-graph",
          "name": "Bar Graph",
          "key": "",
          "use": "Creates a graph with separate horizontal bars for values.",
          "description": "Axes with horizontal bars.",
          "prompt": "Plot survey totals as separate horizontal bars beside long category names.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-bar-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS43MiwxNy4yMkgxLjExdi0zLjMzSDE1Yy4zMSwwLC41Ni0uMjUsLjU2LS41NnYtMy4zM2MwLS4zMS0uMjUtLjU2LS41Ni0uNTZIMS4xMXYtMi4yMkgxMC41NmMuMzEsMCwuNTYtLjI1LC41Ni0uNTZWMy4zM2MwLS4zMS0uMjUtLjU2LS41Ni0uNTZIMS4xMXYtLjgzYzAtLjE1LS4xMi0uMjgtLjI4LS4yOEguMjhjLS4xNSwwLS4yOCwuMTItLjI4LC4yOFYxOC4wNmMwLC4xNSwuMTIsLjI4LC4yOCwuMjhIMTkuNzJjLjE1LDAsLjI4LS4xMiwuMjgtLjI4di0uNTZjMC0uMTUtLjEyLS4yOC0uMjgtLjI4WiIgZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "stacked-bar-graph",
          "name": "Stacked Bar Graph",
          "key": "",
          "use": "Creates horizontal bars whose segments show components of a total.",
          "description": "Axes with horizontal bars divided into segments.",
          "prompt": "Show a department's budget categories as segments of one horizontal bar.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-stacked-bar-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMC41NiwyLjc4aC0zLjg5VjcuMjJoMy44OWMuMzEsMCwuNTYtLjI1LC41Ni0uNTZWMy4zM2MwLS4zMS0uMjUtLjU2LS41Ni0uNTZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cmVjdCB4PSI0LjQ0IiB5PSIyLjc4IiB3aWR0aD0iMi4yMiIgaGVpZ2h0PSI0LjQ0IiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Ik0xOS43MiwxNy4yMkgxLjExdi0zLjMzaDcuNzh2LTQuNDRIMS4xMXYtMi4yMmgzLjMzVjIuNzhIMS4xMXYtLjgzYzAtLjE1LS4xMi0uMjgtLjI4LS4yOEguMjhjLS4xNSwwLS4yOCwuMTItLjI4LC4yOFYxOC4wNmMwLC4xNSwuMTIsLjI4LC4yOCwuMjhIMTkuNzJjLjE1LDAsLjI4LS4xMiwuMjgtLjI4di0uNTZjMC0uMTUtLjEyLS4yOC0uMjgtLjI4WiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTE1LDkuNDRoLTEuNjd2NC40NGgxLjY3Yy4zMSwwLC41Ni0uMjUsLjU2LS41NnYtMy4zM2MwLS4zMS0uMjUtLjU2LS41Ni0uNTZaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48cmVjdCB4PSI4Ljg5IiB5PSI5LjQ0IiB3aWR0aD0iNC40NCIgaGVpZ2h0PSI0LjQ0IiBvcGFjaXR5PSIuNiIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "line-graph",
          "name": "Line Graph",
          "key": "",
          "use": "Plots data values as points connected by lines.",
          "description": "Axes with two connected zigzag lines.",
          "prompt": "Show how two attendance series change from month to month using connected points.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-line-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLjExLDE3LjIyVjEuOTRjMC0uMTUtLjEyLS4yOC0uMjgtLjI4SC4yOGMtLjE1LDAtLjI4LC4xMi0uMjgsLjI4VjE4LjA2YzAsLjE1LC4xMiwuMjgsLjI4LC4yOEgxOS43MmMuMTUsMCwuMjgtLjEyLC4yOC0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yOC0uMjhIMS4xMVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xNy43OCwxMC44OGwtLjcyLS43MmMtLjIyLS4yMi0uNTctLjIyLS43OSwwbC0xLjgzLDEuODNMNy4wNiw0LjYxYy0uMjItLjIyLS41Ny0uMjItLjc5LDBMMS4xMSw5Ljc3djEuNTdMNi42Nyw1Ljc5bDcuMzgsNy4zOGMuMjIsLjIyLC41NywuMjIsLjc5LDBsMS44My0xLjgzLC44NywuODdjLjA1LC4wNSwuMTQsLjA1LC4yLDAsLjAzLS4wMywuMDQtLjA2LC4wNC0uMXYtMS4yNFoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTE3Ljc4LDQuMjFsLS43Mi0uNzJjLS4yMi0uMjItLjU3LS4yMi0uNzksMEw3Ljc4LDExLjk5bC0xLjgzLTEuODNjLS4yMi0uMjItLjU3LS4yMi0uNzksMEwxLjExLDE0LjIxdjEuNTdsNC40NC00LjQ0LDEuODMsMS44M2MuMjIsLjIyLC41NywuMjIsLjc5LDBMMTYuNjcsNC42N2wuODcsLjg3Yy4wNSwuMDUsLjE0LC4wNSwuMiwwLC4wMy0uMDMsLjA0LS4wNiwuMDQtLjF2LTEuMjRaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+"
        },
        {
          "id": "area-graph",
          "name": "Area Graph",
          "key": "",
          "use": "Plots a series with a filled area under its line.",
          "description": "Axes with a shaded area beneath a line.",
          "prompt": "Show a trend with a colored area extending down to the chart baseline.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-area-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLjM3LDE3LjIyVjEuOTRjMC0uMTUtLjEyLS4yOC0uMjctLjI4SC41NWMtLjE1LDAtLjI3LC4xMi0uMjcsLjI4VjE4LjA2YzAsLjE1LC4xMiwuMjgsLjI3LC4yOEgxOS43M2MuMTUsMCwuMjctLjEyLC4yNy0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yNy0uMjhIMS4zN1oiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xLjM3LDguNDlsMy44My0zLjg3LDQuMzgsNC40NCwyLjE5LTIuMjIsMy4zNywzLjQsLjctLjcxLTMuNjgtMy43MmMtLjIxLS4yMi0uNTYtLjIyLS43NywwbC0xLjgsMS44M0w1LjYsMy41OWMtLjIxLS4yMi0uNTYtLjIyLS43NywwTDEuMzcsNy4wN3YxLjQxWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEuMzcsMTQuNjdsMy44My0zLjg5LDUuMDksNS4xNmMuMjEsLjIyLC41NiwuMjIsLjc3LDBsNi43My02Ljgzdi0xLjI0YzAtLjA4LS4wNi0uMTQtLjE0LS4xNC0uMDQsMC0uMDcsLjAxLS4xLC4wNGwtNi44OSw2Ljk5LTUuNDgtNS41Ni0zLjgzLDMuODl2MS41N1oiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik01LjIxLDQuNjFsNC4zOCw0LjQ0LDIuMTktMi4yMiwzLjM3LDMuNC00LjQ3LDQuNTMtNS40OC01LjU2LTMuODMsMy44OXYtNC42MmwzLjgzLTMuODdaIiBvcGFjaXR5PSIuNiIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "scatter-graph",
          "name": "Scatter Graph",
          "key": "",
          "use": "Plots paired numeric values as points on two axes.",
          "description": "Axes containing scattered dots.",
          "prompt": "Plot each student's commute distance against commute time as one point.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-scatter-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xLjExLDE3LjIyVjEuOTRjMC0uMTUtLjEyLS4yOC0uMjgtLjI4SC4yOGMtLjE1LDAtLjI4LC4xMi0uMjgsLjI4VjE4LjA2YzAsLjE1LC4xMiwuMjgsLjI4LC4yOEgxOS43MmMuMTUsMCwuMjgtLjEyLC4yOC0uMjh2LS41NmMwLS4xNS0uMTItLjI4LS4yOC0uMjhIMS4xMVoiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9IjguODkiIGN5PSI1IiByPSIxLjExIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSI2LjY3IiBjeT0iMTAuNTYiIHI9IjEuMTEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9IjEwIiBjeT0iMTUiIHI9IjEuMTEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9IjQuNDQiIGN5PSI3LjIyIiByPSIxLjExIiBvcGFjaXR5PSIuNiIvPjxjaXJjbGUgY3g9IjEzLjMzIiBjeT0iNy4yMiIgcj0iMS4xMSIgb3BhY2l0eT0iLjYiLz48Y2lyY2xlIGN4PSIxNy43OCIgY3k9IjkuNDQiIHI9IjEuMTEiIG9wYWNpdHk9Ii42Ii8+PGNpcmNsZSBjeD0iMTQuNDQiIGN5PSIxNSIgcj0iMS4xMSIgb3BhY2l0eT0iLjYiLz48Y2lyY2xlIGN4PSI1LjU2IiBjeT0iMTMuODkiIHI9IjEuMTEiIG9wYWNpdHk9Ii42Ii8+PGNpcmNsZSBjeD0iMTAiIGN5PSI4LjMzIiByPSIxLjExIiBvcGFjaXR5PSIuNiIvPjxjaXJjbGUgY3g9IjEzLjMzIiBjeT0iMTAuNTYiIHI9IjEuMTEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxjaXJjbGUgY3g9IjE3Ljc4IiBjeT0iMTIuNzgiIHI9IjEuMTEiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L3N2Zz4="
        },
        {
          "id": "pie-graph",
          "name": "Pie Graph",
          "key": "",
          "use": "Draws a circle divided into slices proportional to values.",
          "description": "Circle split into wedges.",
          "prompt": "Display the shares of one total as proportional slices of a circle.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-pir-graph-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOC41NCwxMi4zNmwtOC41NC0yLjM3djguODdjMy45OCwwLDcuNDctMi42Niw4LjU0LTYuNVoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTE5Ljk1LDkuMDdjMC0uMS0uMDItLjItLjAzLS4zLS4wMi0uMi0uMDYtLjQxLS4wOS0uNjEtLjAyLS4xMS0uMDQtLjIyLS4wNi0uMzItLjA1LS4yMS0uMS0uNDItLjE2LS42My0uMDItLjA4LS4wNC0uMTYtLjA2LS4yMy0uNDEtMS4zMS0xLjA5LTIuNTItMi0zLjU2LS4yMy0uMjYtLjYyLS4zLS44OS0uMDctLjAxLDAtLjAyLC4wMi0uMDMsLjAzbC02LjYxLDYuNjEsOC41NCwyLjM3Yy0xLjA3LDMuODMtNC41Niw2LjQ5LTguNTQsNi41Vi42NGMwLS4zNC0uMjctLjYyLS42MS0uNjMtLjAxLDAtLjAyLDAtLjAzLDBDMy44NSwuMzctLjMzLDUuMTIsLjAyLDEwLjYyYy4zNSw1LjUxLDUuMSw5LjY5LDEwLjYxLDkuMzQsNC4yNS0uMjcsNy44Ni0zLjIsOS03LjNoMGMuMS0uMzUsLjE3LS43LC4yMy0xLjA1LC4wMi0uMTMsLjA0LS4yNywuMDYtLjQsLjAxLS4xMiwuMDMtLjI0LC4wNC0uMzYsLjAyLS4yOCwuMDQtLjU3LC4wNC0uODYsMC0uMzEtLjAyLS42Mi0uMDUtLjkyWiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "radar-graph",
          "name": "Radar Graph",
          "key": "",
          "use": "Plots values along axes radiating from a common center.",
          "description": "Circle containing a connected plot with four marked points.",
          "prompt": "Compare a product across several metrics on axes radiating from the center.",
          "artSource": "https://helpx-prod.scene7.com/is/image/HelpxProd/-Illustrator-Tools-panel-with-the-Column-Graph-too?fmt=png&wid=1600",
          "artQuality": "Documented flyout screenshot, original glyph cropped and background made transparent",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGltYWdlIHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQgbWVldCIgaHJlZj0iZGF0YTppbWFnZS9wbmc7YmFzZTY0LGlWQk9SdzBLR2dvQUFBQU5TVWhFVWdBQUFEOEFBQUEvQ0FZQUFBQlhYeERmQUFBTjRFbEVRVlI0MnIyYitYTVQ1eG5Ibnk2TEpKK3ljVFFlNFJCanJsQlB4c05RNm9abTBreis5SjRKbEJLUFN3azNPTVpvTkVMWXNuekk4bnFuUC9UemxHOWVkbGNMT1RTenN6cDI5MzN1NC91OCtzMlRKMC9zVjNqRkhKRjhsOHI3U0w1TGcvZHB6alB6bnZWZVJQM1VWelJpOFpxWnpaclpGTyt6R05YbkpCdzlNK3ViMlNEbnVlblBvWkdmK3Nvam9tSm1kVE5yY3N5WjJiZ3dmOXJNanJrL01yTXEzeC9COEhNejY1aFoyOHkyZnlsei9MbGVGUmgwSnVmUStEbU9PVE1iNDlwakdFeGd2aUpXTWVTM3oyQitFd0gweld6UHpMb2pMS0tNTlpaaVBvYkEwQy9EMTdpWm5UZXpKVE83eEhrT3pjL0FkQTBtVXhnOGdJbVU2NlpaejkxaHo4ejIwZm9PNXcwenUyZG1UeERLS0d1TWlqN0hQOEc4WXpRN1oyWUxhT3BUTTd2QTV3cW1mUUt6aVRCMHdObTExemV6Q2JHQXFwbWRNYk1HUWozbW5rMHptK2Y1OTdDTURzL1AwM3hlWUIzSmZGTHdXeE10WCthOGJHYUxDR1NjZTdmTnJJWFo3aERFdG1IRU1xSzZ1OHUwbVgxc1poK1oyVm1FRU1ONHc4d3VzdFpqaExDSkFQV1owU2dsZnFqUEw1alpkVFA3blpuZHdLY2IvTlpERzFzdy9namlPakMrYTJhSE1Ea0ZEZTdQYmszVFBPK2NtVjFodlFiWE43R0twcGw5d3JYM3pPd3BheFFGNHFTc3owY2NvZmF2bXRrS3pLL3lmZ0lHbnByWmZXRzhiV1l2emV3TmpQZUNHRktEZU1OMDl5VU9UUEc4eDVJeGxoQkdFeUc1b09aNWY0KzEweklCTUI3aDQrRU5sMkQ0YzN6OFBNOW9tOWtETS92V3pQNEpBVDNNZXlEcHkxOTF0SFlaN2FZSXFJT3dYSGhiQ0hNR0JxOXd6UXBLYUNLa09SVGdBWE9yUkx4S3lwcDl4R0tyWnZZbGl5K2lyWWNRdUc1bWQzbmZ5d2hDL2xxRWllc0ljNEh2OTRrTGp6anVTa1RmNXIyN3p3Ym5UeERLRWpSV2hONnRnblJYT3RwWHhNZHZDdU1IWnZiQ3pHNmIyUjBJZmhvRW5xeVVlQVhMdVFieE0ySmxRL3k1TG5WQVMveDFpL011ekY4M3M5OWpBUmZneDRWK0VMaVptdjg3ekVkQlB2VDM4MmIybFpsOXdXTG5LRFNlbTlrM1p2WTN0TjB1SWNpekNPOFBuQ2VETlQzZ25XYU5iWVNnRlY1YktyOHUxdkluRkxSZ1psK0xkci9sbWpBTEZHcmVxNjU1Zkh1RkhENHIrZlliSG40dldLQ294bThHRlYrTXVUc3RZMloyU3JMSExQZGwwZmNFelE2d3FKZ1lkRkdLb3c2WjVXQlVxZ3NqNGl4K2ZoT05uK2YzWjJiMkR6UDdDMzdaTDFsZWpxSHBLWTVJbXBoWUl2NGg1MG1DV0sxQW9CMWlqZllNNXhIeURaZytnT2FEb21nZkVqdVB4bThRbUdLa2Zkdk0vb3pHKys5Wkh5UXdkd2l4eDhHNnh6QitMS2syUzVqNnVRMU5weENVMXdLZlVUdTBNd3FyUXViSENXb3JQR1RPekg0d3MrOEpibXNGblZaZVU3RXZEVWtpYXlZWnRjVXBTWkZwaVZLN1pXYmZFVHdiS0s1SjFmbUNveHMyUTNGQmszSVYvNW5HdHg2U3c5Y0R4dk8wRWpZVlE2TDBnUGVwdExGajBrUWRTSlc0dytkMFJOTmx4S0UxS1g1V1JBQlBZWDVqVkhuN3NXaThBY0VQQ0hDM3NZQlJoQlNsVFJWV0hHaGNmeCtJLzRlQ3pWclAwK0k2VEU4US9hOUswVFdRMVBrTzh4N2hMMUk0VEtHQkIvajQ4NHcrT3MyQWxMSk1mNDVuenhETXVsTEFKSUw0T0hNMUxLS1NZZTZKQ0VEWDZrRG5MR3Vka2Nwd1V5ckhUT1pqcEhaRm9uc1hrMTlEZW1XNnYxQUFDNWpmMTV4VENIMUc3ZDVET011czM0Q0dYWVRUemFoQkVnUXpES3pQbTZublBHK2UrTFZrWnJlS2ZINEN6WGgrZGVURS9TOHZZQ2J5T2V5anA2UW5XT0haZXhSR0R3aWdIUmh1a1YwdTRIYUptYjNpKzI1R3NNdDd2eTFGMEtMVS8zTkZSWTZERTJma0lSc3N2cDhETmhaWlFBV0pYNk5ldUl3MnZYWi9JcGxqaW13UVE4TWxNL3N0TVdZam8xZ3B3ZzkzdVcrVDlhdVNCV1pka0ZGUWdUV2tRK3B4OC9PTUNxNE1jaHJoT3RkaHZvbUpldmYzQ0tZck1Iek1XbmU1NWhVMS9qTEhKeG5LU2pOZ2JGZENHN2ZhUW5BMUVVQkZOUi96ZzZPc05hVDNFZ24yUmhRYVdhODVtUDZTaUJ2QjFHMXk4bXZTYXAzZmVnaDVYVFMwZ3UrM3NieHVBRmprQmQwVFd1UU5tSGVGTm9rLzIyYldqZ0xrZFlGekZXbTF1WGszSjZqbGdaNGV2SzV6bm9ib05aaHpOSFlvbWsvRjFieERiSk1abGhIZ1FrbU1jUkJBYUltQUh2TXU4Rmd3OURwRVR5TEZQUUVZK2psVlhJUkV4MkZpakhqaFdsL210emFNMzhIUGg1TFRvd3l6M1RTemYzSHZ1SlRhYmVoNk1hS3VTS0haZzk0US9pWmtlQkpya2VISWFTdzM5MWdzcStYMTRMZ29pRXBONE9vRnZqOFFlT3NCMnBpQ3FielN1RVY2bmNYc3p3cUswOEVGV2puSzBJYXBqOVh1UTFNa2x2Wi9uNitKSnNhb3FZZEJkUlhMZzkwbnJ3ZlZvR3ZVRjlnbDZOemplQ1BQT1MzdnF3aXRMd1ZNVjJDc2FZUjVnNVM3S3pDNHQ4SXB2cDVtelB4Q1hvWmhlVGtocmVaQUtybEpDQm9YeVo2bnYzZFE0akxFSjhLUUlyYmRRRERqWW1VZWM2YWthUEZKempZbXZpQVRvRS9GRFh0eS9iNVVmRDRMY0tIc0k2d2pxU0IvdFBpaytMdDNWTEZFWTI4K3htSDJCcHBmRktGRjRqWXhKcSt6dHJxZ3RsckhWMlNhazBoYk8wU0lEN0NzSlFxZ2lEVzM1V2hMSFpDS2tCVW5HR1F4YjhFSStTUUh4bzVaMU90bHIvKzFBWm5nZmgxYTdFakhhQVc5ZWh4MGw1NnZIOHNNY0JiTHE2UDVYWEVScndTN3VGSlVOTXFPNWN1QlNLYktNWlNCUW9MMjZ4STR4a1RUUTVuRHh3akVrZGFYckZQTllEWVNiYXV2bm9oQVV4bGtUTWdvYTErMDJrSklhd2lzQjQzSEVoY3FXZWp0VU9iaGFUQlUzT1czUTNtQUI1eEQ4ZDFLSUdYdjMxdVliaVN3VkNTTXA3TCtNS2pTamlSeWU4NzJJZWlNcE5pSWpGREZBcnhvcW5GdmxXdkhsRVp0VEE0RU9JZ0ZGSFJ0K084UmhQVDVQQ3ZBNDBsZ3VvbFlVd3BCeHhLSWttQW1meGlZcHNMUVNTRGNXTnpNQmRBUW9VUmloVFZSVXBSbDlvbEVXZFZTSmZCL2o5NHR6TnFsNy9lT3lhS1ZqUHVUb0VCSmd5TnIySEVpcGJEWEUySDNlSW8xcStLZUV5S2MwMkVNaUFOZzBYRzJwZ3dyR29GSkpxU2ZOYTdabHpSVkVTaFpPN3ErVEYrR0VIY29BVEF0d09zY1hUb0xwTjBVQmpRbWVLcWJKQ0Fmd2Zna0FqbVN6RERRY2RXeGJCZ1k4Tm0zbFRUUWNEZEFUTzl3L1d1RTVHbXl6dUpUUk9WVklhd1ZRTmw1ZzVLd1FWcmttQk5MR29vclZDV0ZUa0h6dHZUd05ka2ZzTzJ4TFpaR29DT203QXVkZzdFWDNKVEs5ZmZGL0M5S2tUTkRMMzRSSXI3Zyt4MHBkZzdSUk5GR2dpbVo2MTJqbUpvVGk5VWdxM3owZVhaZEJpUTFvYlZGcFptcXo3ZG9PbGJRcUhkNVN6Q2FWVXUzSlovWHBJSHdRZUlmNmNPdkVZVzdySkZJK3F3R3dhOU9LbHNPcHJGTmZIK0h0RmNYSC9aWThRcE1ZQlBCTDJCOVZRRTRQRmkvRTVsYk11THh3WVZQVXA4SFBtWlNnbTRIMWRvTEZxaUxHNnlpbVFwQ2l5VTRIdU9mZFRSOVdkcmhwZ2g0UitnNkk2NlRTSjUveFB0NXdlOTlidkJHZ1prUUdkbVRhTzVEUXdjVUt6bGRXQmFVZFNEUTBUUWw2UVZCYVo4aGlFalNhTXBhMTRDdkxpQ01JelI1bjNPS2Evbk9EaytWcjVrclBKV3VjNTZnK2diTjl4VUtDNWsvUWl1T2ZIcmJlaDcvNndkRUZ5RTVyNWp3ekxMT0ZicS9LVXk1SzdzeEV2SFJKZG5pOGd4YTFnVUU4VlRzczd4RENYNGQxcnFLOWN4RDd6T083U0wwTnBIeDgyTWVNSU1tWG1JWmozS1lybVMwalIwQkVhL0tkcEo5ZnR1VFFEb24rTnBRSmpEZjBkcy9LOWp3b1B3c1l6MlhFS2dqUXh0b3YzQmM1YVhvT1JoM2pSMWdQbGs3SXFNTXdoSVpPSjZTc2xtUm4xUnFldDlZc0VITXVDUDRlNzhFNHlZWXd3MW9kaUUrNUhrdFZWSVdHdXFJNm4ySmxnMGt1b1U1cjJkTlBUUG04U0dqQXltWnA0SVdlQmZHYjRtWmQwcXNvL3Q4ZkpQVU11dDN5QzVQTk1vWGFYNG9HNHlhNU91cldNSXFickhINzBuQmlNb1pPNTNUT2p1NE1SSDAvdXVpcGJLdldUVDlGUURMZ3ZqNm1reUZja2ZVVVRCUjdhRDljekRRbE1sTFZ4NmU1cUM1M3FhZUJJWEpxZUNhVkpDWWpxQS9aY2ZmRmRBZEIxZm1CZVQ4dDVuOUoyL0xUTkhPakIwa05pdXRyTS9zOStUK0J5TUlWZlRFdFg0U3RNQkQxdXVRc2dZNWRHWHRyL3VNS3ZKejRsTkVNWE9YWVBrc21EYVYycG5SSS9VNWV0S1FpYzUxU1hWSkRwU2N5dDZZbmpBVVMxbzFRVm05V05vdk9SL3c4dmVtK1BrMFd0N0FkUjRXdWMrb3JXZ0RpZ2JGdzVZRWwzZU03eDZSdVN0UmVTZzF3L2VTdStzeVVYVzBwbVZ2OTlBZWxBaHNNMUx6cjFJUVZRaklhMHlGMWxHS2xXVSt5Z2hlZlFpYkVKUDF2WGdWMlFveWlhUmZpcGFIVXAyTkU5RS93bzBhNHVjT1B6MHRHSU03NDVkaGR0WGVibVIwbk9HK21mMlZXZUJHeGw0QzdRWFN1TVM0MTVHVVc5TFhWd21FWGorZkpTRGV3dHkyQkYvYnh5b09JV2hlR2hPdjgrL2F1MXZhb21ETVBjMmFOMlZlNE52WnR0RDBiWTc3Qlh0NVBtalg5UUhFMytYektnUXVVZ0dlc2JlN29Wc3kzZTNhMjkyVGJ3UlNhaUxFYlpua1dEQTRuUkFCK3lZREg0UE5vRm1ueWZjTGJaU2NJci8zbHZNdUMzVUR4aHhoT1MzN2VINkE0ZWVjSFVRNERMYVdER1NYUlN4QmRaWjhmVW1zckNGYlc0WTgrKy8ydjMyQmE2dzVMTXRNbWIrWmhBMU1Eek9PcElPN2dsYnFFRnZCTnp2U1g3ZEZBTjdIdTNsZm9SU3V5czZRcGxTWTg0TGI5V1gyN2p2RVBGZ21PU2szTTJ1TVlqN05nWm5jM053Vnp1R0R5MlNEZVRIYldhckVQUmtjSGtxYTlHbFFUV1lCdmpscE9zZ09iZnpaLzJIeEVxYTdWbTQzMkFlYmZaU3g3OFU3cGdhbXZRV2pDK0xUdmlQaWJBQlQ5NldwR1pmSjdXbXVPNVJHeCtzQTcvVHV5L2ZERXJSbS92a2dmaytHODBER0RrTG9jNTZUd1lJSEs5OGQ0UUxZbFZ6djA2S2FwTWl1NElxdmNUZmZMTkVlVVFJWFZZVWZwUGxSNEVWTHdBVEgxaDBIL05HT0NKZzdvczZQZ3RyZnJjSW5OSnRTUEIyTHRYd29uYVdaVDBxVW1Wa0RpWUZnQXhzeVNaa0l1cnB3a0tpRGs1ZjI5aDlaUC9jci9aQlU5eUd2dmlCRWNSQjl3MGx0R3ZRTSs3OGtZYjhHODRtOS85YjBYK1gxWCs5cmNjYnZmMDIxQUFBQUFFbEZUa1N1UW1DQyIvPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "artboard",
      "slot": 25,
      "children": [
        {
          "id": "artboard",
          "name": "Artboard",
          "key": "Shift+O",
          "use": "Creates, moves, and resizes artboards.",
          "description": "Page with a crosshair at its corner.",
          "prompt": "Add another artboard for the reverse side of a ticket.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-test_tool-select-artboard.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik01Ljg4LDcuMDZ2MTEuNzZxMCwuNTksLjU5LC41OWgxMi45NHEuNTksMCwuNTktLjU5VjEwaDBsLTMuNTMtMy41M0g2LjQ3cS0uNTksMC0uNTksLjU5Wm0xMi45NCwxMS4xOEg3LjA2VjcuNjVIMTUuMjl2Mi45NHEwLC41OSwuNTksLjU5aDIuOTR2Ny4wNloiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjxyZWN0IHg9IjUuODgiIHk9Ii41OSIgd2lkdGg9IjEuMTgiIGhlaWdodD0iNC43MSIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeT0iNi40NyIgd2lkdGg9IjQuNzEiIGhlaWdodD0iMS4xOCIgcng9Ii4yOSIgcnk9Ii4yOSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHBhdGggZD0iTTE4LjgyLDE4LjI0SDcuMDZWNy42NUgxNS4yOXYyLjk0cTAsLjU5LC41OSwuNTloMi45NHY3LjA2WiIgZmlsbD0iIzNiM2IzYiIgb3BhY2l0eT0iLjEyIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "slice",
      "slot": 26,
      "children": [
        {
          "id": "slice",
          "name": "Slice",
          "key": "Shift+K",
          "use": "Marks a rectangular region of artwork for separate image export.",
          "description": "Angled slicing blade.",
          "prompt": "Draw a rectangular slice around one button in a sheet of web artwork.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-slice-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0KSI+PHBhdGggZD0iTS0zNC4yLDQuN2wtNS4zLTQuMmMtMC4yLTAuMi0wLjYtMC4yLTAuOCwwLjFMLTQzLDQuM2MtMC4yLDAuMi0wLjEsMC42LDAuMSwwLjh2MGwtMC40LDAuNSBjLTAuMiwwLjItMC40LDAuNC0wLjYsMC42bC0xLjYsMS40Yy0wLjMsMC4yLTAuNSwwLjUtMC44LDAuOEwtNTQsMTkuNmwxMy4zLTUuOWwyLTMuNWMwLjEtMC4yLDAuMi0wLjQsMC40LTAuNWwwLjUtMC43IGMwLDAsMC4xLDAuMSwwLjEsMC4xYzAuMiwwLjIsMC42LDAuMiwwLjgtMC4xYzAuMy0wLjQsMi44LTMuNCwyLjgtMy40Qy0zMy45LDUuMy0zNCw1LTM0LjIsNC43TC0zNC4yLDQuN0wtMzQuMiw0Ljd6IE0tMzkuMiw4LjkgYy0wLjIsMC4yLTAuMywwLjQtMC40LDAuNmwtMS44LDMuMmwtOS4yLDQuMWw1LjQtNy44YzAuMi0wLjIsMC4zLTAuNCwwLjYtMC42bDEuNi0xLjRjMC4zLTAuMiwwLjUtMC41LDAuOC0wLjhsMC40LTAuNWwzLjIsMi41IEwtMzkuMiw4LjlMLTM5LjIsOC45eiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9ImN1cnJlbnRDb2xvciIvPjwvZz48L2c+PC9zdmc+"
        },
        {
          "id": "slice-selection",
          "name": "Slice Selection",
          "key": "",
          "use": "Selects and adjusts existing slices.",
          "description": "Small arrow beside an angled blade.",
          "prompt": "Move an existing slice boundary to include the full button.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-draw-slice-selection-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOS43OCw0Ljc1TDE0LjQ3LC41OGMtLjI1LS4yLS42MS0uMTYtLjgxLC4wOWwtMi42LDMuNjNjLS4xNiwuMjMtLjEzLC41NSwuMDgsLjc1di4wMmwtLjM5LC41Yy0uMTgsLjIyLS4zOCwuNDMtLjU5LC42MWwtMS42MiwxLjM4Yy0uMjksLjI0LS41NCwuNTItLjc2LC44M0wuMDQsMTkuNTVsMTMuMjctNS45MSwyLjAzLTMuNDhjLjEtLjE4LC4yMi0uMzUsLjM1LS41MWwuNTItLjY1cy4wOCwuMDYsLjExLC4wOWMuMjUsLjIsLjYyLC4xNiwuODItLjA5LC4yOS0uMzYsMi43NS0zLjQzLDIuNzUtMy40MywuMi0uMjUsLjE2LS42MS0uMDktLjgxaDBabS01LjAxLDQuMThjLS4xNiwuMi0uMzEsLjQyLS40NCwuNjRsLTEuODQsMy4xNkwzLjM0LDE2LjgxbDUuMzktNy43N2MuMTYtLjIzLC4zNC0uNDMsLjU1LS42MWwxLjYyLTEuMzhjLjI4LS4yMywuNTMtLjQ5LC43NS0uNzhsLjM5LS41LDMuMjQsMi41LS41MiwuNjVaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0wLC45VjkuODZjMCwuMTYsLjEzLC4yOSwuMjksLjI5LC4wOCwwLC4xNi0uMDMsLjIxLS4wOWwyLjY2LTIuOTFoMy4wN2MuMTYsMCwuMjktLjEzLC4yOS0uMjksMC0uMDgtLjAzLS4xNS0uMDgtLjJMLjQ5LC43Yy0uMTEtLjExLS4zLS4xMS0uNDEsMEMuMDMsLjc1LDAsLjgzLDAsLjlaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvZz48L3N2Zz4="
        }
      ]
    },
    {
      "parent": "hand",
      "slot": 27,
      "children": [
        {
          "id": "hand",
          "name": "Hand",
          "key": "H",
          "use": "Pans the view across the artboard.",
          "description": "Open hand.",
          "prompt": "Pan to the far edge of an artboard without moving any objects.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-navigate-hand-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOC44OCw1LjA2Yy0uNTktLjIxLTEuMjMsLjMxLTEuNSwuOTVsLTEuNjksMy4wM2MtLjA4LC4yOS0uMzYsLjQ4LS42NiwuNDQtLjIyLS4xMS0uMjktLjQyLS4xNy0uOTFsLjgxLTUuNTNjLjIyLS43NS0uMjEtMS41NS0uOTYtMS43Ny0uMDQtLjAxLS4wNy0uMDItLjExLS4wMy0uNjYtLjAxLTEuMjMsLjQ3LTEuMzIsMS4xMmwtLjc3LDUuMTZzLS4wNiwuNjctLjUyLC42NS0uNDEtLjcxLS40MS0uNzFWMS40M2MuMDUtLjczLS41LTEuMzctMS4yMy0xLjQzLS43MywuMDYtMS4yOCwuNjktMS4yMywxLjQzVjcuNDRjMCwuMTYtLjE0LC4yOS0uMywuMjktLjE0LDAtLjI1LS4xLS4yOC0uMjMtLjQyLTEuNDMtMS4zNS00LjY4LTEuMzUtNC42OC0uMTMtLjY0LS43My0xLjA4LTEuMzgtMS4wMi0uNzcsLjIyLTEuMjEsMS4wMy0uOTksMS44LDAsLjAyLC4wMiwuMDUsLjAyLC4wN2wxLjY4LDUuNjZjLjA3LC4yNSwuMTIsLjUxLC4xNSwuNzcsLjExLC40OS0uMDcsMS0uNDYsMS4zMS0uMjQsLjE2LTMuMzItMS44LTMuMzItMS44LTEuMjMtLjk3LTEuOTktLjY0LTIuMzEtLjItLjM0LC40Ny0uMSwxLjIzLC4zOSwxLjgybDQuMzUsNC4zN2MuMSwuMTQsLjE5LC4yOCwuMjcsLjQ0LC4zNywuOCwuOCwxLjU2LDEuMjgsMi4yOSwuODYsMS4wOSwyLjA4LDEuNjcsMy45LDEuNjcsMi4yOSwwLDMuOTktMS4wMiw0LjU5LTIuNjcsLjQxLTEuMzgsLjgtMy4yNCwuOTgtMy44OSwuMTItLjQyLDMuMS02LjQ5LDMuMS02LjQ5LC4zMy0uNzgsLjItMS42Mi0uNTUtMS44OVoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "rotate-view",
          "name": "Rotate View",
          "key": "Shift+H",
          "use": "Turns the canvas view without rotating the artwork itself.",
          "description": "Hand with a curved arrow and a rotated corner.",
          "prompt": "Turn your view so a diagonal line is easier to draw while keeping the art upright on export.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/icon-ai_tool-navigate-rotate-view.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik00LjIsMi4wNWguMTZWLjU4YzAtLjE1LC4xMS0uMjgsLjI2LS4yOWguMDJjLjA4LDAsLjE1LC4wMywuMjEsLjA5bDIuMzcsMi4wOGMuMDksLjExLC4wOSwuMjYsMCwuMzdsLTIuMzcsMi4wOGMtLjA1LC4wNi0uMTMsLjA5LS4yMSwuMDktLjE1LDAtLjI4LS4xMy0uMjgtLjI4di0xLjUxaC0uMTVjLTEuMjMsMC0yLjIzLDEtMi4yMywyLjIzdi41NWMwLC4xMS0uMDgsLjE5LS4xOSwuMTloLS43N2MtLjExLDAtLjE5LS4wOC0uMTktLjE5aDB2LS40OWMtLjAzLTEuODYsMS40NS0zLjQsMy4zMS0zLjQ0aC4wNloiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PHBhdGggZD0iTTEzLjAzLDkuMTVjLS40MS0uMTUtLjg3LC4yMi0xLjA2LC42N2wtMS4xOSwyLjE0Yy0uMDksLjItLjMxLC4zOS0uNDcsLjMxcy0uMi0uMjktLjEyLS42NGwuNTctMy45MWMuMTYtLjUzLS4xNS0xLjA5LS42OC0xLjI1LS4wMiwwLS4wNS0uMDEtLjA3LS4wMi0uNDcsMC0uODcsLjMzLS45MywuNzlsLS41NCwzLjY0cy0uMDQsLjQ3LS4zNiwuNDYtLjI5LS41LS4yOS0uNVY2LjU5Yy4wNC0uNTItLjM1LS45Ny0uODctMS4wMS0uNTIsLjA0LS45LC40OS0uODcsMS4wMXY0LjI1YzAsLjEyLS4xLC4yMS0uMjIsLjItLjA5LDAtLjE3LS4wNy0uMi0uMTYtLjMtMS4wMS0uOTUtMy4zLS45NS0zLjMtLjA5LS40Ni0uNTEtLjc3LS45Ny0uNzItLjU0LC4xNi0uODYsLjczLS43LDEuMjcsMCwuMDIsMCwuMDMsLjAyLC4wNWwxLjE4LDRjLjA1LC4xOCwuMDksLjM2LC4xMSwuNTQsLjA4LC4zNC0uMDUsLjctLjMyLC45Mi0uMTcsLjExLTIuMzQtMS4yNy0yLjM0LTEuMjctLjg3LS42OS0xLjQtLjQ1LTEuNjMtLjE0LS4yNCwuMzMtLjA3LC44NywuMjcsMS4yOGwzLjA3LDMuMDljLjA3LC4xLC4xNCwuMiwuMTksLjMxLC4yNiwuNTYsLjU2LDEuMSwuOTEsMS42MiwuNjcsLjgyLDEuNjksMS4yNiwyLjc1LDEuMTgsMS42MSwwLDIuODEtLjcyLDMuMjQtMS44OCwuMjktLjk3LC41Ni0yLjI5LC42OS0yLjc1LC4wOS0uMywyLjE5LTQuNTksMi4xOS00LjU5LC4yMy0uNTUsLjE0LTEuMTQtLjM5LTEuMzNaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik04Ljc3LDQuN2wxLjY2LTEuN2MuMjItLjI0LC41OS0uMjYsLjgzLS4wNGwuMDIsLjAyLDguNTUsOC42NWMuMjMsLjIzLC4yMywuNiwwLC44M2wtNi4wNiw2LjA2LS44OC0uODgsNS41OS01LjU5LTcuNjMtNy42NS0xLjE5LDEuMTgtLjg4LS44OFoiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        },
        {
          "id": "print-tiling",
          "name": "Print Tiling",
          "key": "",
          "use": "Repositions the printable page tile relative to the artboard.",
          "description": "Page corners and a small plus.",
          "prompt": "Move the boundary of the printable page over a large drawing.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-navigate-print-tiling-tool.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik03LjE5LDE2LjI1aC0yLjE5di0yLjE5YzAtLjE3LS4xNC0uMzEtLjMxLS4zMWgtLjYyYy0uMTcsMC0uMzEsLjE0LS4zMSwuMzF2Mi4xOUgxLjU2Yy0uMTcsMC0uMzEsLjE0LS4zMSwuMzF2LjYyYzAsLjE3LC4xNCwuMzEsLjMxLC4zMUgzLjc1djIuMTljMCwuMTcsLjE0LC4zMSwuMzEsLjMxaC42MmMuMTcsMCwuMzEtLjE0LC4zMS0uMzF2LTIuMTloMi4xOWMuMTcsMCwuMzEtLjE0LC4zMS0uMzF2LS42MmMwLS4xNy0uMTQtLjMxLS4zMS0uMzFaIiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xOC4xMiwzLjc1aC0zLjEyVi42MmMwLS4zNS0uMjgtLjYyLS42Mi0uNjJINC4zOGMtLjM1LDAtLjYyLC4yOC0uNjIsLjYyVjEyLjE5YzAsLjE3LC4xNCwuMzEsLjMxLC4zMWguNjJjLjE3LDAsLjMxLS4xNCwuMzEtLjMxVjEuMjVIMTMuNzV2My4xMmMwLC4zNSwuMjgsLjYyLC42MiwuNjJoMy4xMnYxMS4yNUg5LjA2Yy0uMTcsMC0uMzEsLjE0LS4zMSwuMzF2LjYyYzAsLjE3LC4xNCwuMzEsLjMxLC4zMWg5LjA2Yy4zNSwwLC42Mi0uMjgsLjYyLS42MlY0LjM4YzAtLjM1LS4yOC0uNjItLjYyLS42MloiIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9nPjwvc3ZnPg=="
        }
      ]
    },
    {
      "parent": "objects-on-path",
      "slot": 28,
      "children": [
        {
          "id": "objects-on-path",
          "name": "Objects on Path",
          "key": "",
          "use": "Attaches multiple objects to a path for positioning and reordering along it.",
          "description": "Two blocks aligned beside a curved line.",
          "prompt": "Place a row of badges onto a wavy path and rearrange them along it.",
          "artSource": "https://helpx.adobe.com/content/dam/help/en/illustrator/using/tools-in-illustrator/tool-icons/icon-ai-objects-on-path.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0uMTIsMTkuNDRjLS4wOS0uMDItLjE0LS4xMS0uMTEtLjIuMTMtLjM5LjQ2LTEuNDEuNTktMS44OUMyLjA0LDEyLjA0LDEuOTcsNi4yMy4zNy43OGMtLjAyLS4wOC4wMi0uMTcuMTEtLjJsLjkzLS4yOGMuMDktLjAzLjE4LjAyLjIuMTEsMS42Niw1LjY0LDEuNzQsMTEuNjUuMjUsMTcuMTctLjE0LjUzLS40OSwxLjYyLS42MiwyLjAxLS4wMy4wOC0uMTEuMTMtLjIuMWwtLjk0LS4yNmgwWiIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iOC43MSIgeT0iNy40MiIgd2lkdGg9IjYuNDciIGhlaWdodD0iMTUuNTMiIHJ4PSIuNjUiIHJ5PSIuNjUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Ljc1IDI0LjkxKSByb3RhdGUoLTgyLjAzKSIgZmlsbD0iY3VycmVudENvbG9yIi8+PHJlY3QgeD0iNC4zMSIgeT0iMi4wMiIgd2lkdGg9IjEwLjM1IiBoZWlnaHQ9IjYuNDciIHJ4PSIuNjUiIHJ5PSIuNjUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uNiAxLjI4KSByb3RhdGUoLTcuNDcpIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9zdmc+"
        }
      ]
    },
    {
      "parent": "zoom",
      "slot": 29,
      "children": [
        {
          "id": "zoom",
          "name": "Zoom",
          "key": "Z",
          "use": "Changes the magnification of the document view.",
          "description": "Magnifying glass.",
          "prompt": "Magnify a small detail to inspect its anchor placement.",
          "artSource": "https://helpx.adobe.com/content/dam/helpx/icons/illustrator/Icon_Tool-Navigate-Zoom.svg",
          "artQuality": "Adobe tool SVG, adapted to the dark toolbar",
          "art": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIiBjb2xvcj0iI2UyZTJlMiI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAyKSIgc3Ryb2tlPSJub25lIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xOC4zMiwxNy4yOSwxMi43LDExLjY3YTYuMjcsNi4yNywwLDEsMC0xLjEyLDEuMDhsNS42NCw1LjY0YS4zOS4zOSwwLDAsMCwuNTUsMGwuNTUtLjU1QS4zOS4zOSwwLDAsMCwxOC4zMiwxNy4yOVpNNy44NSwxMi40NUE0LjY2LDQuNjYsMCwxLDEsMTIuNSw3LjgsNC42Niw0LjY2LDAsMCwxLDcuODUsMTIuNDVaIiBmaWxsPSJjdXJyZW50Q29sb3IiLz48L2c+PC9zdmc+"
        }
      ]
    }
  ]
});
