import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CastService } from './cast.service';
import { environment } from '../../../../environments/enviroment';

describe('CastService', () => {
  let service: CastService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CastService],
    });
    service = TestBed.inject(CastService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch cast', () => {
    const mock = {
      Success: true,
      Data: [{ Name: 'John', PhotoUrl: '', Id: '1' }],
      Message: '',
      Errors: [],
    } as any;
    service.getAllCast().subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Cast`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('should create cast', () => {
    const payload = { Name: 'Jane', PhotoUrl: '' };
    const mock = {
      Success: true,
      Data: { Name: 'Jane', PhotoUrl: '', Id: '2' },
      Message: '',
      Errors: [],
    } as any;
    service.createCast(payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Cast`);
    expect(req.request.method).toBe('POST');
    req.flush(mock);
  });

  it('should update cast', () => {
    const payload = { Name: 'Jane Doe', PhotoUrl: 'http://x.jpg' };
    const mock = {
      Success: true,
      Data: { Name: 'Jane Doe', PhotoUrl: 'http://x.jpg', Id: '2' },
      Message: '',
      Errors: [],
    } as any;
    service.updateCast('2', payload).subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Cast/2`);
    expect(req.request.method).toBe('PUT');
    req.flush(mock);
  });

  it('should delete cast', () => {
    const mock = { Success: true, Data: true, Message: '', Errors: [] } as any;
    service.deleteCast('2').subscribe((res) => expect(res).toEqual(mock));
    const req = httpMock.expectOne(`${environment.apiUrl}api/Cast/2`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mock);
  });
});
