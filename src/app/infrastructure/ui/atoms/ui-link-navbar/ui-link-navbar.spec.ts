import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiLinkNavbar } from './ui-link-navbar';

describe('UiLinkNavbar', () => {
  let component: UiLinkNavbar;
  let fixture: ComponentFixture<UiLinkNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiLinkNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiLinkNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
