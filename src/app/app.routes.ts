import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { TwoDMapComponent } from './arcgis-map/two-d-map/two-d-map.component';
import { ThreeDMapComponent } from './arcgis-map/three-d-map/three-d-map.component';
import { LayeredMapComponent } from './arcgis-map/layered-map/layered-map.component';

export const routes: Routes = [

    {
        path:'2d',component:TwoDMapComponent, pathMatch:'full' 
    },
    {
        path:'2d',component:TwoDMapComponent
    },
    {
        path:'3d', component:ThreeDMapComponent
    },
    {
        path:'layered', component:LayeredMapComponent
    }
];
