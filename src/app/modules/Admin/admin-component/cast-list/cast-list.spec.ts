import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CastList } from './cast-list';
import { CastService } from '../../Services/cast.service';

describe('CastList', () => {
  let component: CastList;
  let fixture: ComponentFixture<CastList>;

  const mockCast = [{ Name: 'John', PhotoUrl: '', Id: '1' }];

  beforeEach(async () => {
    const castSpy = {
      getAllCast: jasmine
        .createSpy('getAllCast')
        .and.returnValue(of({ Success: true, Data: mockCast })),
      createCast: jasmine
        .createSpy('createCast')
        .and.returnValue(of({ Success: true, Data: { Name: 'Jane', PhotoUrl: '', Id: '2' } })),
      updateCast: jasmine
        .createSpy('updateCast')
        .and.returnValue(
          of({ Success: true, Data: { Name: 'John Updated', PhotoUrl: '', Id: '1' } })
        ),
      deleteCast: jasmine
        .createSpy('deleteCast')
        .and.returnValue(of({ Success: true, Data: true })),
    } as any;

    await TestBed.configureTestingModule({
      imports: [CastList],
      providers: [{ provide: CastService, useValue: castSpy }],
    }).compileComponents();
    fixture = TestBed.createComponent(CastList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add cast member and reset inputs', () => {
    component.addCastFromData('Jane', '');
    expect(component.cast.length).toBeGreaterThan(0);
    expect(component.newName).toBe('');
  });

  it('should edit cast member', () => {
    component.cast = mockCast as any;
    const id = component.getId(component.cast[0] as any);
    component.startEdit(component.cast[0] as any);
    component.editName = 'Updated';
    component.saveEdit(id);
    expect(component.editModeId).toBeNull();
  });

  it('should delete cast member', () => {
    component.cast = mockCast as any;
    const id = component.getId(component.cast[0] as any);
    component.deleteCastConfirmed(id);
    expect(component.cast.length).toBe(0);
  });
});
