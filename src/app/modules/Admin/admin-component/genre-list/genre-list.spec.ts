import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { GenreList } from './genre-list';
import { GenreService } from '../../Services/genre.service';

describe('GenreList', () => {
  let component: GenreList;
  let fixture: ComponentFixture<GenreList>;

  const mockGenres = [{ Name: 'Action', id: '1' }];

  beforeEach(async () => {
    const genreSpy = {
      getAllGenres: jasmine
        .createSpy('getAllGenres')
        .and.returnValue(of({ Success: true, Data: mockGenres })),
      createGenre: jasmine
        .createSpy('createGenre')
        .and.returnValue(of({ Success: true, Data: { Name: 'Drama', id: '2' } })),
      updateGenre: jasmine
        .createSpy('updateGenre')
        .and.returnValue(of({ Success: true, Data: { Name: 'X', id: '1' } })),
      deleteGenre: jasmine
        .createSpy('deleteGenre')
        .and.returnValue(of({ Success: true, Data: true })),
    } as any;

    await TestBed.configureTestingModule({
      imports: [GenreList],
      providers: [{ provide: GenreService, useValue: genreSpy }],
    }).compileComponents();
    fixture = TestBed.createComponent(GenreList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add genre and update list', () => {
    component.addGenreFromText('Drama');
    expect(component.genres.length).toBeGreaterThan(0);
    expect(component.newName).toBe('');
  });

  it('should enter edit mode and save edit', () => {
    // populate genres
    component.genres = mockGenres as any;
    const id = component.getId(component.genres[0] as any);
    component.startEdit(component.genres[0] as any);
    component.editName = 'Updated';
    component.saveEdit(id);
    expect(component.editModeId).toBeNull();
  });

  it('should delete genre', () => {
    component.genres = mockGenres as any;
    const id = component.getId(component.genres[0] as any);
    component.deleteGenre(id);
    // deletion is asynchronous; but the mock immediately resolves and updates the array
    expect(component.genres.length).toBe(0);
  });
});
