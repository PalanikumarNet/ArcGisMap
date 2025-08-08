import { Injectable } from '@angular/core';

// ArcGIS Core Imports
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import Graphic from '@arcgis/core/Graphic';
import Point from '@arcgis/core/geometry/Point';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';

// Widgets
import Search from '@arcgis/core/widgets/Search';
import BasemapToggle from '@arcgis/core/widgets/BasemapToggle';
import LayerList from '@arcgis/core/widgets/LayerList';
import Legend from '@arcgis/core/widgets/Legend';
import ScaleBar from '@arcgis/core/widgets/ScaleBar';
import Compass from '@arcgis/core/widgets/Compass';
import Home from '@arcgis/core/widgets/Home';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  createMap(container: HTMLDivElement): MapView {
    const map = new Map({ basemap: 'topo-vector' });

    const view = new MapView({
      container,
      map,
      center: [-122.43, 37.76],
      zoom: 12
    });

    
    // Widgets
    const search = new Search({ view });
    const basemapToggle = new BasemapToggle({ view, nextBasemap: 'satellite' });
    const layerList = new LayerList({ view });
    const legend = new Legend({ view });
    const scaleBar = new ScaleBar({ view, unit: 'metric' });
    const compass = new Compass({ view });
    const home = new Home({ view });

    // Add widgets to the UI
    view.ui.add(search, 'top-right');
    view.ui.add(basemapToggle, 'top-right');
    view.ui.add(layerList, 'top-right');
    view.ui.add(legend, 'bottom-right');
    view.ui.add(scaleBar, 'bottom-left');
    view.ui.add(compass, 'top-left');
    view.ui.add(home, 'top-left');

    return view;
  }
}
