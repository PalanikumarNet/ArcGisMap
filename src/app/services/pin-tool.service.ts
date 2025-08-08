import { Injectable } from '@angular/core';

import Graphic from '@arcgis/core/Graphic';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import Point from '@arcgis/core/geometry/Point';
import MapView from '@arcgis/core/views/MapView';

@Injectable({
  providedIn: 'root'
})
export class PinToolService {
  activate(view: MapView) {
    view.on("click", (event) => {
      const point = view.toMap(event);

      if (!point || point.type !== "point") {
        console.warn("Invalid point geometry");
        return;
      }

      const marker = new Graphic({
        geometry: point,
        symbol: new SimpleMarkerSymbol({
          color: "blue",
          outline: { color: "white", width: 1 },
          size: 10
        }),
        popupTemplate: {
          title: "Pin",
          content: `Lat: ${(point.latitude ?? 0).toFixed(4)}<br>Lon: ${(point.longitude ?? 0).toFixed(4)}`
        }
      });

      view.graphics.removeAll();
      view.graphics.add(marker);

      // ✅ Defer popup.open to avoid timing issues
      setTimeout(() => {
        if (view.popup && typeof view.popup.open === 'function') {
          view.popup.open({
            features: [marker],
            location: point
          });
        } else {
          console.warn("view.popup.open is not available");
        }
      }, 0);
    });
  }
}
