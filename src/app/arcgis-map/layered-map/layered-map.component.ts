import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';
import SimpleFillSymbol from '@arcgis/core/symbols/SimpleFillSymbol';
import Legend from '@arcgis/core/widgets/Legend';

@Component({
  selector: 'app-layered-map',
  templateUrl: './layered-map.component.html',
  styleUrls: ['./layered-map.component.scss'],
  imports: [CommonModule]
})
export class LayeredMapComponent implements OnInit {
  view: MapView | undefined;
  geojsonLayer: GeoJSONLayer | undefined;
  filterField = 'STATCAUSE';
  filterValue = '';

  filterFields = ['FIREYEAR', 'STATCAUSE', 'SIZECLASS', 'OWNERAGENCY'];
  filters?: Record<string, any[]>;
  activeFilterValues: Record<string, string> = {};




  ngOnInit(): void {
    const map = new Map({
      basemap: 'streets-navigation-vector',
    });

    this.view = new MapView({
      container: 'viewDiv',
      map: map,
      center: [-106.4, 36.5], // Adjust to your data's extent
      zoom: 8,
    });

const popupTemplate = {
  title: "Fire Name: {FIRENAME}",
  content: `
    <ul>
      <li><b>Acres:</b> {GISACRES}</li>
      <li><b>Year:</b> {FIREYEAR}</li>
      <li><b>Cause:</b> {STATCAUSE}</li>
    </ul>
  `,
  outFields: ["FIRENAME", "GISACRES", "FIREYEAR", "STATCAUSE"]
};

    const renderer = new UniqueValueRenderer({
      field: "STAT_CAUSE_DESCR", // or correct field name
      uniqueValueInfos: [
        {
          value: "Lightning",
          symbol: {
            type: "simple-fill",
            color: [255, 215, 0, 0.6],
            outline: { color: [0, 0, 0, 1], width: 1 }
          },
          label: "Lightning"
        },
        {
          value: "Incendiary",
          symbol: {
            type: "simple-fill",
            color: [255, 0, 0, 0.6],
            outline: { color: [0, 0, 0, 1], width: 1 }
          },
          label: "Incendiary"
        },
        // ... add other categories
      ],
      defaultSymbol: {
        type: "simple-fill",
        color: [128, 128, 128, 0.4],
        outline: { color: [0, 0, 0, 1], width: 1 }
      },
      defaultLabel: "Other"
    });

    this.geojsonLayer = new GeoJSONLayer({
      url: 'Fire_Perimeters.geojson',
      renderer: {
        type: "simple",
        symbol: {
          type: "simple-fill",
          color: [255, 100, 100, 0.4], // semi-transparent red fill
          outline: {
            color: [0, 0, 0, 1],
            width: 1
          }
        }
      },
      popupTemplate: popupTemplate,
      outFields: ["*"]
    });

    map.add(this.geojsonLayer);

    const legend = new Legend({
      view: this.view,
      layerInfos: [{
        layer: this.geojsonLayer,
        title: "Fire Perimeters"
      }]
    });
    this.view.ui.add(legend, "bottom-right");

    this.geojsonLayer.load().then(() => {
      this.loadUniqueValues().then(uniqueValues => {
        this.filters = uniqueValues;
        this.filterFields = ['FIREYEAR', 'STATCAUSE', 'SIZECLASS', 'OWNERAGENCY']; // keys you want as filters
      });
    });
  }

  onFilterChange(field: string, value: string): void {
    this.activeFilterValues[field] = value;

    const expressions = [];
    for (const [key, val] of Object.entries(this.activeFilterValues)) {
      if (val) {
        // Use double quotes if value is numeric, single quotes for string
        const isNumeric = !isNaN(Number(val));
        const expression = isNumeric
          ? `${key} = ${val}`
          : `${key} = '${val}'`;
        expressions.push(expression);
      }
    }

    const filterExpression = expressions.join(' AND ');
    this.geojsonLayer!.definitionExpression = filterExpression || '';
  }

  async loadUniqueValues() {
    if (!this.geojsonLayer) return;

    const query = this.geojsonLayer.createQuery();
    query.where = "1=1"; // all features
    query.outFields = ["*"];
    const results = await this.geojsonLayer.queryFeatures(query);
    const uniqueValues: Record<string, Set<any>> = {};

    results.features.forEach(feature => {
      const attrs = feature.attributes;
      Object.keys(attrs).forEach(key => {
        if (!uniqueValues[key]) {
          uniqueValues[key] = new Set();
        }
        uniqueValues[key].add(attrs[key]);
      });
    });

    // Convert Sets to arrays for use in dropdowns
    const uniqueValuesArray = Object.entries(uniqueValues).reduce((acc, [key, valSet]) => {
      acc[key] = Array.from(valSet).filter(v => v != null);
      return acc;
    }, {} as Record<string, any[]>);

    return uniqueValuesArray;
  }

}
