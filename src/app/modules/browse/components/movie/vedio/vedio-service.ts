import { Injectable, signal } from '@angular/core';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';

@Injectable({
  providedIn: 'root',
})
export class VedioService {
  vedioData = signal<IMovie|ITvshow|null>(null);
}
