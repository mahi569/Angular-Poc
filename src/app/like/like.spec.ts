import { ComponentFixture, TestBed } from '@angular/core/testing';

import { likecomponent } from './like-component';

describe('Like', () => {
  let component: likecomponent;
  let fixture: ComponentFixture<likecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [likecomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(likecomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
