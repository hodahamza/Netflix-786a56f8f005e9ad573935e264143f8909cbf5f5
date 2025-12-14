import { Component, effect, inject, input, output } from '@angular/core';
import { BtnsService } from '../services/btns-service';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';

@Component({
  selector: 'app-info-btn',
  imports: [],
  templateUrl: './info-btn.html',
  styleUrl: './info-btn.css',
})
export class InfoBtn {
  private btnsService = inject(BtnsService);
  btnClass = input.required<string>();

  media= input<IMovie | ITvshow | null>();
  buttonclicked = output();
  onclick(event: Event){
    console.log("info btn clicked");
     event.stopPropagation();  // ✅ امنع الـ bubble للـ parent
    event.preventDefault();    // ✅ امنع أي default behavior
    this.btnsService.isOpneModal.set(true);
    this.buttonclicked.emit();
    console.log('Button clicked');
    console.log('mediaaaaaaaaaaaaa' , this.media());
     const id = this.media()?.Id!;
    const type = this.media()?.Type!;
    const genreId = this.media()?.GenresNames?.[0]?.Id!;
    console.log('from ifooooo btn', id, type, genreId);
      this.btnsService.updateModalMediaInfo(id, type, genreId, true);
    this.btnsService.isOpneModal.set(true);
  }
}