import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiRating } from './ui-rating';

describe('UiRating', () => {
  let component: UiRating;
  let fixture: ComponentFixture<UiRating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiRating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiRating);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
