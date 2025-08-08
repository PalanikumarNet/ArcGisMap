import { Injectable } from '@angular/core';
import MapView from '@arcgis/core/views/MapView';
import GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import UniqueValueRenderer from '@arcgis/core/renderers/UniqueValueRenderer';

@Injectable({
  providedIn: 'root'
})
export class PrivateSchoolLayerService {
  private schoolLayer: GeoJSONLayer | null = null;

  activate(view: MapView): void {
    if (this.schoolLayer) {
      console.log('School layer already added.');
      return;
    }

    // Replace the URL as required – must be a valid accessible GeoJSON
    this.schoolLayer = new GeoJSONLayer({
      url: 'private-schools.json',
      title: 'Private Schools',
      renderer: new UniqueValueRenderer({
        field: 'Type',
        uniqueValueInfos: [
          {
            value: 'Primary',
            symbol: {
              type: 'simple-marker',
              style: 'circle',
              color: [255, 0, 0, 0.8],
              size: 12,
              outline: { color: [0, 0, 0, 1], width: 1 }
            },
            label: 'Primary School'
          },
          {
            value: 'Secondary',
            symbol: {
              type: 'simple-marker',
              style: 'square',
              color: [0, 255, 0, 0.8],
              size: 12,
              outline: { color: [0, 0, 0, 1], width: 1 }
            },
            label: 'Secondary School'
          },
          {
            value: 'Special',
            symbol: {
              type: 'simple-marker',
              style: 'triangle',
              color: [0, 0, 255, 0.8],
              size: 12,
              outline: { color: [0, 0, 0, 1], width: 1 }
            },
            label: 'Special School'
          }
        ],
        defaultSymbol: {
          type: 'simple-marker',
          style: 'circle',
          color: [200, 200, 200, 0.5],
          size: 10,
          outline: { color: [0, 0, 0, 0.8], width: 1 }
        },
        defaultLabel: 'Other'
      }),
      popupTemplate: {
        title: '{Name}',
        content: `
          <b>Type:</b> {Type}<br>
          <b>Status:</b> {Status}
        `
      }
    });

    view.map?.add(this.schoolLayer);
    console.log('School layer added.');
  }

  filterByTypeStatus(types: string[], statuses: string[]) {
    if (!this.schoolLayer) return;
    const typeClause =
      types && types.length > 0 ? `Type IN ('${types.join("','")}')` : '';
    const statusClause =
      statuses && statuses.length > 0 ? `Status IN ('${statuses.join("','")}')` : '';
    let where = '';

    if (typeClause && statusClause) {
      where = `${typeClause} AND ${statusClause}`;
    } else if (typeClause) {
      where = typeClause;
    } else if (statusClause) {
      where = statusClause;
    } else {
      where = '1=1'; // Show all if nothing is filtered
    }

    this.schoolLayer.definitionExpression = where;
  }
}
