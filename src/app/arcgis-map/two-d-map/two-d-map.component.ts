import {
  Component,
  OnInit,
  ElementRef,
  ViewChild,
  AfterViewInit,
  NgModule 
} from '@angular/core';

import { CommonModule } from '@angular/common';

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

// Services
import { PinToolService } from '../../services/pin-tool.service';
import { MapService } from '../../services/map.service';
import { PrintMapService } from '../../services/print-map.service';
import { DrawToolService  } from '../../services/draw-tool.service'
import { FireLayerService } from '../../services/fire-layer.service';
import { PrivateSchoolLayerService } from '../../services/private-school-layer.service';


@Component({
  selector: 'app-two-d-map',
  templateUrl: './two-d-map.component.html',
  styleUrls: ['./two-d-map.component.scss'],
  imports: [CommonModule],
  providers: [MapService, PinToolService, DrawToolService, PrintMapService, FireLayerService],
})
export class TwoDMapComponent implements AfterViewInit {
  @ViewChild('mapViewNode') private mapViewEl!: ElementRef;

  private view!: MapView;
  // Control visibility of the school layer filter UI
  schoolsLayerActive = false;

  // Filter options for the school layer
  types: string[] = ['Primary', 'Secondary', 'Special'];
  statuses: string[] = ['Active', 'Inactive'];

  // Currently selected filter values (start with all selected)
  selectedTypes: string[] = [...this.types];
  selectedStatuses: string[] = [...this.statuses];
  constructor(
    private mapService: MapService,
    private pinTool: PinToolService,
    private printTool: PrintMapService,
    private drawTool: DrawToolService,
    private fireLayer: FireLayerService,
    private privateSchoolService: PrivateSchoolLayerService
  ) {}

  ngAfterViewInit(): void {
    this.view = this.mapService.createMap(this.mapViewEl.nativeElement);
  }

  setMode(mode: string) {
    if (!this.view) return;

    switch (mode) {
      case 'pin':
        this.pinTool.activate(this.view);
        break;
        case 'export':
        this.printTool.activate(this.view);
        break;
        case 'draw':
        this.drawTool.activate(this.view);
        break;
        case 'fire':
        this.fireLayer.activate(this.view);
        break;
        case 'school':                 // <--- NEW SCHOOL MODE
        this.privateSchoolService.activate(this.view);
        // Optionally show filter controls for schools:
        this.schoolsLayerActive = true; // For filter UI
        break;
        default:
        console.warn(`Unknown mode: ${mode}`);
        break;
    }
  }
// Handle changes in school type checkbox
  onTypeChecked(type: string, checked: boolean): void {
    if (checked) {
      if (!this.selectedTypes.includes(type)) this.selectedTypes.push(type);
    } else {
      this.selectedTypes = this.selectedTypes.filter(t => t !== type);
    }
    this.applySchoolFilter();
  }

  // Handle changes in status checkbox
  onStatusChecked(status: string, checked: boolean): void {
    if (checked) {
      if (!this.selectedStatuses.includes(status)) this.selectedStatuses.push(status);
    } else {
      this.selectedStatuses = this.selectedStatuses.filter(s => s !== status);
    }
    this.applySchoolFilter();
  }

  // Apply the current filter selections to the private school layer
  applySchoolFilter(): void {
    if (this.schoolsLayerActive) {
      this.privateSchoolService.filterByTypeStatus(this.selectedTypes, this.selectedStatuses);
    }
  }
}
