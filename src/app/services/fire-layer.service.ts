import { Injectable } from '@angular/core';
import MapView from '@arcgis/core/views/MapView';
import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';

@Injectable({
  providedIn: 'root'
})
export class FireLayerService {
  private fireLayer: GeoJSONLayer | null = null;

  activate(view: MapView) {
    if (this.fireLayer) {
      console.log('Fire layer already added.');
      return;
    }

    this.fireLayer = new GeoJSONLayer({
      url: 'fires.json',
      title: 'Active Fires',
      renderer: new UniqueValueRenderer({
        field: 'fire_type',
        uniqueValueInfos: [
          {
            value: 'Prescribed',
            symbol: {
              type: 'simple-fill',
              color: '#4daf4a',
              outline: { color: '#000000', width: 1 }
            },
            label: 'Prescribed Fire'
          },
          {
            value: 'Wildfire',
            symbol: {
              type: 'simple-fill',
              color: '#e41a1c',
              outline: { color: '#000000', width: 1 }
            },
            label: 'Wildfire'
          },
          {
            value: 'Unknown',
            symbol: {
              type: 'simple-fill',
              color: '#377eb8',
              outline: { color: '#000000', width: 1 }
            },
            label: 'Unknown'
          }
        ],
        defaultSymbol: {
          type: 'simple-fill',
          color: '#999999',
          outline: { color: '#000000', width: 1 }
        },
        defaultLabel: 'Other'
      }),
      popupTemplate: {
        title: '{fire_name}',
        content: `
          <b>Type:</b> {fire_type}<br>
          <b>Status:</b> {status}<br>
          <b>Acres:</b> {acres}
        `
      }
    });

    view.map?.add(this.fireLayer);
    console.log('Fire layer added.');
  }

  filterByTypes(types: string[]) {
    if (!this.fireLayer) return;
    if (types.length === 0) {
      // Show nothing
      this.fireLayer.definitionExpression = '1=0';
    } else {
      this.fireLayer.definitionExpression = `fire_type IN ('${types.join("','")}')`;
    }
  }
}
