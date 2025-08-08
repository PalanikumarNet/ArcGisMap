// src/app/services/print-map.service.ts

import MapView from '@arcgis/core/views/MapView';
import Print from '@arcgis/core/widgets/Print';

export class PrintMapService {
  private printWidget: Print | null = null;

  /**
   * Attach the print widget to the map view.
   */
  activate(view: MapView): void {
    if (this.printWidget) {
      view.ui.remove(this.printWidget);
    }

    this.printWidget = new Print({
      view,
      container: document.createElement('div'),
      printServiceUrl:
        "https://utility.arcgisonline.com/arcgis/rest/services/Utilities/PrintingTools/GPServer/Export Web Map Task"
    });

    view.ui.add(this.printWidget, {
      position: "top-right"
    });
  }
}
