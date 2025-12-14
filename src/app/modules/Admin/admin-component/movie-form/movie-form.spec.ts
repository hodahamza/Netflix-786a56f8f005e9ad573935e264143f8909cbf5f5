import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieForm } from './movie-form';

describe('MovieForm', () => {
  let component: MovieForm;
  let fixture: ComponentFixture<MovieForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieForm],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add genre by id and update form value', () => {
    component.availableGenres = [{ id: 'g1', Name: 'Action' } as any];
    component.addGenreById('g1');
    expect(component.selectedGenres.length).toBe(1);
    expect(component.movieForm.value.GenreIds).toContain('g1');
  });

  it('should prevent submit when no selection', () => {
    // Ensure nothing selected
    component.selectedGenres = [];
    component.selectedCast = [];
    component.movieForm.markAllAsTouched();
    component.onSubmit();
    expect(component.selectionError).toContain('Please add at least one Genre');
  });
});
