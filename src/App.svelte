<script>
  import {
    SurfaceComponent,
    SurfaceProvider,
    ShapePaletteComponent,
    ExportControlsComponent,
    ControlsComponent,
  } from '@visuallyjs/browser-ui-svelte';
  import diagramOptions from './diagram-options.ts';
  import Inspector from './Inspector.svelte';
  let props = $props();
  const modelOptions = {
    modelLeftAttribute: 'x',
    modelTopAttribute: 'y',
  };
</script>

<div class="vjs-cd-main">
  <SurfaceProvider>
    <div class="vjs-cd-palette-wrapper">
      <ControlsComponent></ControlsComponent><ShapePaletteComponent
        showLabels={true}
        iconSize={{
          width: 120,
          height: 80,
        }}
        allowDropOnEdge={true}
        autoEdgeConnect={true}
      ></ShapePaletteComponent>
    </div>
    <SurfaceComponent className="diagram-canvas" options={diagramOptions} {modelOptions} url={props.url}
    ></SurfaceComponent><Inspector></Inspector><ExportControlsComponent></ExportControlsComponent>
  </SurfaceProvider>
</div>

<style>
  :global(.diagram-canvas) {
    flex-grow: 1;
  }
</style>
