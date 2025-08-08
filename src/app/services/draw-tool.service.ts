import { Injectable } from '@angular/core';

import MapView from '@arcgis/core/views/MapView';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Sketch from '@arcgis/core/widgets/Sketch';

@Injectable({
  providedIn: 'root'
})
export class DrawToolService {
  private sketch: Sketch | null = null;
  private graphicsLayer: GraphicsLayer | null = null;

  activate(view: MapView): void {
    // Clean up previous instance
    if (this.sketch) {
      view.ui.remove(this.sketch);
    }

    // Create a new graphics layer if needed
    if (!this.graphicsLayer) {
      this.graphicsLayer = new GraphicsLayer();
      if(view.map){
      view.map.add(this.graphicsLayer);
      }
    }

    // Create the Sketch widget
    this.sketch = new Sketch({
      layer: this.graphicsLayer,
      view: view,
      availableCreateTools: ["point", "polyline", "polygon", "rectangle", "circle"],
      creationMode: "update"
    });

    view.ui.add(this.sketch, {
      position: "top-right"
    });
  }

  clearDrawings(view: MapView): void {
    if (this.graphicsLayer) {
      this.graphicsLayer.removeAll();
    }
  }
}
