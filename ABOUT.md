---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Circuit Diagram in Svelte

Design electronic circuit diagrams with a drag-and-drop component library, editable component properties, component rotation, automatic terminal connections, orthogonal wire routing, wire crossings and junctions, and SVG/PNG/JPG export.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The drawing combines an electronics symbol catalogue with a diagram profile. [electronics-components.ts](src/electronics-components.ts) defines the symbols. [diagram-options.ts](src/diagram-options.ts) supplies the grid, edge routing and interaction rules.

App passes the surface options and model options separately. [Inspector](src/Inspector.svelte) binds the current selection and passes the selected node to `ShapePropertiesInspector`.

## Project structure

- [App](src/App.svelte) composes the views and binds their inputs.
- [diagram-options.ts](src/diagram-options.ts) — The default export configures orthogonal wires, the grid and the diagram profile.
- [Global styles](src/index.css) provide the entry point for the layout and theme.

## Initialisation

[main.js](src/main.js) imports the stylesheet and mounts `App` on the `root` element in [index.html](index.html). [Vite](vite.config.js) compiles Svelte components with the Svelte plugin. App receives `/dataset.json` as its URL. Serve the [sample](public/dataset.json) at the site root.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "x": 490,
  "y": 410,
  "type": "battery",
  "fill": "#FFFFFF",
  "outline": "#000000"
}
```

The battery type selects a symbol definition. Position and styling belong to the instance. Changing a palette thumbnail size has no effect on a battery already saved in the dataset.

## Rendering

`InspectorComponent` exposes the selected object through `bind:current`. The inspector renders the matching controls and VisuallyJS commits changes to fields marked `vjs-att`.

The shape palette enables automatic connections and drops on edges. The inspector and export controls sit beside the surface.

## User interactions

Select a component to inspect its shape properties. Compare a free component with a junction. The profile’s `canRotate` callback excludes junctions and members of groups. Wires must remain attached and use orthogonal routing.

## Custom functionality

The diagram profile enables line crossings. The renderer needs the geometry of actual SVG paths to draw them. Inspect two intersecting wires in a browser when changing the connector options.

## Extending the application

Change the grid spacing in [diagram-options.ts](src/diagram-options.ts) from ten to twenty in both directions. Reload and compare the grid with the saved battery coordinates. The symbol catalogue should remain unchanged.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=svelte) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=svelte) for event handling.
