import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Apitest } from './apitest';

describe('Apitest', () => {
  let component: Apitest;
  let fixture: ComponentFixture<Apitest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apitest],
    }).compileComponents();

    fixture = TestBed.createComponent(Apitest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
