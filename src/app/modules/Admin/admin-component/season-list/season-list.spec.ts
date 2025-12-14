import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { SeasonList } from './season-list';
import { SeasonService } from '../../Services/season.service';

describe('SeasonList', () => {
  let component: SeasonList;
  let fixture: ComponentFixture<SeasonList>;

  const mockSeasons = [{ Id: 's1', SeasonNumber: 1, TvShowId: 'tv1', Episodes: [] }];

  beforeEach(async () => {
    const seasonSpy = {
      getSeasonsByTvShow: jasmine
        .createSpy('getSeasonsByTvShow')
        .and.returnValue(of({ Success: true, Data: mockSeasons })),
      createSeason: jasmine
        .createSpy('createSeason')
        .and.returnValue(
          of({ Success: true, Data: { Id: 's2', SeasonNumber: 2, TvShowId: 'tv1', Episodes: [] } })
        ),
      updateSeason: jasmine
        .createSpy('updateSeason')
        .and.returnValue(
          of({ Success: true, Data: { Id: 's1', SeasonNumber: 5, TvShowId: 'tv1', Episodes: [] } })
        ),
      deleteSeason: jasmine
        .createSpy('deleteSeason')
        .and.returnValue(of({ Success: true, Data: true })),
    } as any;

    await TestBed.configureTestingModule({
      imports: [SeasonList],
      providers: [{ provide: SeasonService, useValue: seasonSpy }],
    }).compileComponents();
    fixture = TestBed.createComponent(SeasonList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add season', () => {
    component.newSeasonNumber = 2;
    component.tvShowId = 'tv1';
    component.addSeason();
    expect(component.seasons.length).toBeGreaterThan(0);
  });

  it('should edit season', () => {
    component.seasons = mockSeasons as any;
    component.startEdit(component.seasons[0] as any);
    component.editSeasonNumber = 5;
    component.saveEdit('s1');
    expect(component.editModeSeasonId).toBeNull();
  });

  it('should delete season', () => {
    component.seasons = mockSeasons as any;
    component.tvShowId = 'tv1';
    component.deleteSeasonConfirmed('s1');
    expect(component.seasons.length).toBe(0);
  });
});
