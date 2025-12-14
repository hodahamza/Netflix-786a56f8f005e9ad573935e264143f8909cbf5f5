import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { EpisodeList } from './episode-list';
import { EpisodeService } from '../../Services/episode.service';

describe('EpisodeList', () => {
  let component: EpisodeList;
  let fixture: ComponentFixture<EpisodeList>;

  const mockEpisodes = [
    {
      Id: 'e1',
      Title: 'Pilot',
      EpisodeNumber: 1,
      Duration: 45,
      VideoUrl: '',
      CurrentState: 0,
      TrailerUrl: '',
      SeasonId: 's1',
    },
  ];

  beforeEach(async () => {
    const episodeSpy = {
      getEpisodesBySeason: jasmine
        .createSpy('getEpisodesBySeason')
        .and.returnValue(of({ Success: true, Data: mockEpisodes })),
      createEpisode: jasmine.createSpy('createEpisode').and.returnValue(
        of({
          Success: true,
          Data: {
            Id: 'e2',
            Title: 'New',
            EpisodeNumber: 2,
            Duration: 40,
            VideoUrl: '',
            CurrentState: 0,
            TrailerUrl: '',
            SeasonId: 's1',
          },
        })
      ),
      updateEpisode: jasmine.createSpy('updateEpisode').and.returnValue(
        of({
          Success: true,
          Data: {
            Id: 'e1',
            Title: 'Updated',
            EpisodeNumber: 1,
            Duration: 46,
            VideoUrl: '',
            CurrentState: 0,
            TrailerUrl: '',
            SeasonId: 's1',
          },
        })
      ),
      deleteEpisode: jasmine
        .createSpy('deleteEpisode')
        .and.returnValue(of({ Success: true, Data: true })),
    } as any;

    await TestBed.configureTestingModule({
      imports: [EpisodeList],
      providers: [{ provide: EpisodeService, useValue: episodeSpy }],
    }).compileComponents();
    fixture = TestBed.createComponent(EpisodeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add episode', () => {
    component.tvShowId = 'tv1';
    component.seasonId = 's1';
    component.addEpisodeFromData({ title: 'New' });
    expect(component.episodes.length).toBeGreaterThan(0);
  });

  it('should edit episode', () => {
    component.episodes = mockEpisodes as any;
    component.startEdit(component.episodes[0] as any);
    component.editTitle = 'Updated';
    component.saveEdit('e1');
    expect(component.editEpisodeId).toBeNull();
  });

  it('should delete episode', () => {
    component.tvShowId = 'tv1';
    component.seasonId = 's1';
    component.episodes = mockEpisodes as any;
    component.deleteEpisodeConfirmed('e1');
    expect(component.episodes.length).toBe(0);
  });
});
