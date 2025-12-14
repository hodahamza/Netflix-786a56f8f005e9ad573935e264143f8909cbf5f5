import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EpisodeService } from './episode.service';
import { environment } from '../../../../environments/enviroment';

describe('EpisodeService', () => {
  let service: EpisodeService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EpisodeService],
    });
    service = TestBed.inject(EpisodeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch episodes by season', () => {
    const mock = {
      Success: true,
      Data: [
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
      ],
      Message: '',
      Errors: [],
    } as any;
    service.getEpisodesBySeason('s1').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons/s1/episodes`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should create episode', () => {
    const payload = { Title: 'Episode 2', EpisodeNumber: 2, Duration: 40, VideoUrl: 'http://v' };
    const mock = {
      Success: true,
      Data: { Id: 'e2', ...payload, CurrentState: 0, TrailerUrl: '', SeasonId: 's1' },
      Message: '',
      Errors: [],
    } as any;
    service.createEpisode( 's1', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons/s1/episodes`);
    expect(req.request.method).toBe('POST');
    req.flush(mock);
  });

  it('should update episode', () => {
    const payload = {
      Title: 'Episode 2 - updated',
      EpisodeNumber: 2,
      Duration: 42,
      VideoUrl: 'http://v2',
    };
    const mock = {
      Success: true,
      Data: { Id: 'e2', ...payload, CurrentState: 0, TrailerUrl: '', SeasonId: 's1' },
      Message: '',
      Errors: [],
    } as any;
    service.updateEpisode('tv1', 's1', 'e2', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(
      `${environment.apiUrl}api/AdminTvShow/tv1/seasons/s1/episodes/e2`
    );
    expect(req.request.method).toBe('PUT');
    req.flush(mock);
  });

  it('should delete episode', () => {
    const mock = { Success: true, Data: true, Message: '', Errors: [] } as any;
    service.deleteEpisode('tv1', 's1', 'e2').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(
      `${environment.apiUrl}api/AdminTvShow/tv1/seasons/s1/episodes/e2`
    );
    expect(req.request.method).toBe('DELETE');
    req.flush(mock);
  });
});
