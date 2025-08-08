import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayeredMapComponent } from './layered-map.component';

describe('LayeredMapComponent', () => {
  let component: LayeredMapComponent;
  let fixture: ComponentFixture<LayeredMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayeredMapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayeredMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
