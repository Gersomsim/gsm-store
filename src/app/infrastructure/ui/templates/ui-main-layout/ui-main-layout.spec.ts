import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiMainLayout } from './ui-main-layout';

describe('UiMainLayout', () => {
  let component: UiMainLayout;
  let fixture: ComponentFixture<UiMainLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiMainLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiMainLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
