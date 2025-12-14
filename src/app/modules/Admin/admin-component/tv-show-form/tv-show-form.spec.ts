import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TvShowForm } from './tv-show-form';

describe('TvShowForm', () => {
  let component: TvShowForm;
  let fixture: ComponentFixture<TvShowForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TvShowForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TvShowForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should allow adding a genre and reflect in form', () => {
    component.availableGenres = [{ id: 'g1', Name: 'Action' } as any];
    component.addGenreById('g1');
    expect(component.selectedGenres.length).toBe(1);
    expect(component.tvShowForm.value.GenreIds).toContain('g1');
  });

  it('should block submit if no selection', () => {
    component.selectedGenres = [];
    component.selectedCast = [];
    component.onSubmit();
    expect(component.selectionError).toContain('Please add at least one Genre');
  });
});
