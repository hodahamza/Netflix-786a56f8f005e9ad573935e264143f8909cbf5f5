import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SeasonService } from './season.service';
import { environment } from '../../../../environments/enviroment';

describe('SeasonService', () => {
  let service: SeasonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SeasonService],
    });
    service = TestBed.inject(SeasonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch seasons by tv show', () => {
    const mock = {
      Success: true,
      Data: [{ Id: 's1', SeasonNumber: 1, TvShowId: 'tv1', Episodes: [] }],
      Message: '',
      Errors: [],
    } as any;
    service.getSeasonsByTvShow('tv1').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should create season', () => {
    const payload = { SeasonNumber: 2 };
    const mock = {
      Success: true,
      Data: { Id: 's2', SeasonNumber: 2, TvShowId: 'tv1', Episodes: [] },
      Message: '',
      Errors: [],
    } as any;
    service.createSeason('tv1', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons`);
    expect(req.request.method).toBe('POST');
    req.flush(mock);
  });

  it('should update season', () => {
    const payload = { SeasonNumber: 3 };
    const mock = {
      Success: true,
      Data: { Id: 's2', SeasonNumber: 3, TvShowId: 'tv1', Episodes: [] },
      Message: '',
      Errors: [],
    } as any;
    service.updateSeason('tv1', 's2', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons/s2`);
    expect(req.request.method).toBe('PUT');
    req.flush(mock);
  });

  it('should delete season', () => {
    const mock = { Success: true, Data: true, Message: '', Errors: [] } as any;
    service.deleteSeason('tv1', 's2').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/AdminTvShow/tv1/seasons/s2`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mock);
  });
});
