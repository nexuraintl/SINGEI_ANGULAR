import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarGfileComponent } from './navbar-gfile.component';

describe('NavbarGfileComponent', () => {
  let component: NavbarGfileComponent;
  let fixture: ComponentFixture<NavbarGfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarGfileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarGfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
