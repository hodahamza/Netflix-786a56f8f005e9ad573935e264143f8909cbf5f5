import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureTesting } from './feature-testing';

describe('FeatureTesting', () => {
  let component: FeatureTesting;
  let fixture: ComponentFixture<FeatureTesting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureTesting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeatureTesting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
