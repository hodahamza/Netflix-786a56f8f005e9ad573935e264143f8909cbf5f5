import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { GenreService } from './genre.service';
import { environment } from '../../../../environments/enviroment';

describe('GenreService', () => {
  let service: GenreService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GenreService],
    });
    service = TestBed.inject(GenreService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch all genres', () => {
    const mock = {
      Success: true,
      Data: [{ Name: 'Action', id: '1' }],
      Message: '',
      Errors: [],
    } as any;
    service.getAllGenres().subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Genre`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should create genre', () => {
    const payload = { Name: 'Drama' };
    const mock = {
      Success: true,
      Data: { Name: 'Drama', id: '2' },
      Message: '',
      Errors: [],
    } as any;
    service.createGenre(payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Genre`);
    expect(req.request.method).toBe('POST');
    req.flush(mock);
  });

  it('should update genre', () => {
    const payload = { Name: 'Sci-Fi' };
    const mock = {
      Success: true,
      Data: { Name: 'Sci-Fi', id: '3' },
      Message: '',
      Errors: [],
    } as any;
    service.updateGenre('3', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Genre/3`);
    expect(req.request.method).toBe('PUT');
    req.flush(mock);
  });

  it('should delete genre', () => {
    const mock = { Success: true, Data: true, Message: '', Errors: [] } as any;
    service.deleteGenre('3').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Genre/3`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mock);
  });
});
