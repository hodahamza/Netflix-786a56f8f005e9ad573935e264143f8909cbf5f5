import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaSliderComponent } from '../media-slider/media-slider';
import { MockMediaService } from '../mock-media.service';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MediaSliderComponent],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Movies</h1>
      </div>
      <div class="page-content">
        <app-media-slider title="Popular Movies" [items]="(popular$ | async) || []"></app-media-slider>
        <app-media-slider title="Top Rated" [items]="(topMovies$ | async) || []"></app-media-slider>
        <app-media-slider title="Action & Adventure" [items]="(action$ | async) || []"></app-media-slider>
      </div>
    </div>
  `,
  styles: [`
    .page { background: #0a0a0a; min-height: 100vh; }
    .page-header {
      background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
      padding: 4rem 2rem;
      color: white;
    }
    .page-header h1 {
      font-size: 2.5rem;
      margin: 0;
    }
    .page-content { padding: 3rem 0; }
    @media (max-width: 768px) {
      .page-header { padding: 2rem 1rem; }
      .page-header h1 { font-size: 1.8rem; }
    }
  `],
})
export class MoviesComponent {
  private media = inject(MockMediaService)
  popular$ = this.media.getPopularMovies();
  topMovies$ = this.media.getTopMovies();
  action$ = this.media.getActionMovies();

  constructor() {}
}




// @import 'swiper/swiper-bundle.css';


// .swapper {
//   padding: 40px;
//   margin-top: 180px;
//   position: relative;
//   background-color: rgb(41, 20, 73);
  
// }

// /* IMPORTANT — allow enlarged cards to overflow */
// swiper-container {
//   overflow: visible !important;
//   width: 100%;
//   height: 150px;
//   background-color: chartreuse !important;
// }

// swiper-container::part(container) {
//   overflow: visible !important;
// }

// swiper-slide {
  
  
//   transition: transform 0.3s ease;
//   overflow: visible !important;
//   position: relative;
//   z-index: 1;
//   background-color: aqua !important;
//   width: 200px;
//   margin-inline: 10px;
// }

// .media-card {
//     background-color: brown !important;
//   width: 100% !important;
//   height: 100%;
//   /* max-width: 200px; */
// }

// .card-body {
//   width: 100%;
//   height: 100%;
// }

// .card-body img {
//   width: 100%;
//   height: 100%;
//   border-radius: 10px;
//   transition: transform 0.3s ease;
//   object-fit: cover;
//   display: block;
// }

// /* Netflix Hover Effect */
// swiper-slide:hover {
//   transform: scale(1.4);
//   z-index: 9999 !important;
// }

// /* swiper-slide:hover .card-body img {
//   transform: scale(1.1);
// } */

// /* Navigation buttons */
// .swiper-button-prev,
// .swiper-button-next {
//   color: white;
// }

// .next-wrapper {
//   position: absolute;
//   right: 0px;
//   top: 50%;
//   transform: translateY(-50%);
//   z-index: 10;
//   padding: 70px 20px;
//   background-color: rgb(0, 0, 0, 0.5);
// }

// .prev-wrapper {
//   position: absolute;
//   left: 0px;
//   z-index: 10;
//   padding: 70px 20px;
//   background-color: rgb(0, 0, 0, 0.5);
//   top: 50%;
//   transform: translateY(-50%);
// }

// .swiper-button-next::after {
//   font-size: 25px;
// }

// .swiper-button-prev::after {
//   font-size: 25px;
// }

// .card-footer > * {
//   text-align: center;
//   color: white;
// }

// .card-footer {
//   display: none;
//   background-color: rgba(0, 0, 0, 0.8);
//   padding: 10px;
//   border-radius: 0 0 10px 10px;
//   margin-top: -4px; /* عشان يلزق بالصورة */
// }

// .card-footer .title {
//   margin: 5px 0;
//   font-size: 14px;
//   font-weight: bold;
// }

// .card-footer .desc {
//   margin: 5px 0;
//   font-size: 11px;
//   color: #ccc;
// }

// swiper-slide:hover .card-footer {
//   display: block;
// }

// /* Responsive */
// @media (max-width: 1024px) {
//   swiper-slide {
//     height: 180px;
//   }
// }

// @media (max-width: 640px) {
//   swiper-slide {
//     height: 140px;
//   }
  
//   .swapper {
//     padding: 20px;
//     margin-top: 100px;
//   }
// }

// .swiper-button-prev,
// .swiper-button-next {
//   display: block;
//   color: white;
//   position: absolute;
//   top: 50%;
//   width: 40px;
//   height: 40px;
//   margin-top: -20px;
//   z-index: 999;
//   cursor: pointer;
// }

// .swiper-button-prev { left: 10px; }
// .swiper-button-next { right: 10px; }


// .swapper swiper-container {
//   --swiper-navigation-color: #fff;           /* لون السهم */
//   --swiper-navigation-size: 35px;            /* حجم السهم */
//   --swiper-navigation-sides-offset: 10px;    /* بعدهم عن الحواف */
  
//   /* عشان الزراير تبقى واضحة */
//   --swiper-theme-color: #fff;
// }


// swiper-container::part(button-prev),
// swiper-container::part(button-next) {
//   display: flex !important;
//   align-items: center;
//   justify-content: center;
//   background-color: rgba(0, 0, 0, 0.7) !important;
//   width: 50px !important;
//   height: 50px !important;
//   border-radius: 50% !important;
//   color: white !important;
//   opacity: 1 !important;
//   pointer-events: auto !important;
// }

// /* حتى لو locked */
// .swiper-button-lock {
//   display: flex !important;
//   opacity: 1 !important;
// }


// /*****
// 


// <div class="swapper">
//   <swiper-container
//     class="mySwiper"
//     slides-per-view="5"
//     space-between="20"
//     navigation="true"
//     loop="true"
//     breakpoints='{
//       "320": { "slidesPerView": 2, "spaceBetween": 10 },
//       "640": { "slidesPerView": 3, "spaceBetween": 15 },
//       "1024": { "slidesPerView": 6, "spaceBetween": 20 }
//     }'
//   >
//     @for (movie of movies; track $index) {
//       <swiper-slide>
//         <div class="media-card">
//           <div class="card-body">
//             <img [src]="movie.poster" [alt]="" />
//           </div>

//           <div class="card-footer">
//             <h3 class="title">{{ movie.title }}</h3>
//             <p class="desc">{{ movie.desc }}</p>
//           </div>
//         </div>
//       </swiper-slide>
//     }
//   </swiper-container>
// </div>

/********************************************** */

// @import 'swiper/swiper-bundle.css';

// .swapper {
//   padding: 40px 16px;
//   position: relative;
//   isolation: auto !important;
// }

// /* IMPORTANT — allow enlarged cards to overflow */
// swiper-container {
//   overflow: visible !important;
//   width: 100%;
//   height: 150px;
//   position: relative;
//   isolation: auto !important;
// }

// swiper-container::part(container) {
//   overflow: visible !important;
// }

// swiper-slide {
//   transition: transform 0.3s ease;
//   overflow: visible !important;
//   position: relative;
//   /* z-index عادي في الحالة العادية */
//   z-index: 1;
//   width: 200px;
//   margin-inline: 10px;
// }

// .media-card {
//   width: 100% !important;
//   height: 100%;
//   position: relative;
// }

// /* المفتاح: لما تعمل hover على الـ slide */
// swiper-slide:hover {
//   transform: scale(1.4);
//   /* رقم كبير جداً عشان يطلع فوق كل حاجة في الصفحة - حتى الأزرار */
//   z-index: 99999 !important;
//   /* دي مهمة: عشان يطلع من الـ stacking context بتاع الـ parent */
//   position: relative;
// }

// .card-body {
//   width: 100%;
//   height: 100%;
//   position: relative;
// }

// .card-body img {
//   width: 100%;
//   height: 100%;
//   border-radius: 10px;
//   transition: transform 0.3s ease;
//   object-fit: cover;
//   display: block;
// }

// .media-card:hover img {
//   border-radius: 0;
//   border-top-left-radius: 10px;
//   border-top-right-radius: 10px;
// }

// .swiper-button-prev,
// .swiper-button-next {
//   color: white;
// }

// .card-footer {
//   display: none;
//   background-color: #181818;
//   padding: 16px;
//   border-radius: 0 0 10px 10px;
//   margin-top: -4px;
//   position: relative;
// }

// swiper-slide:hover .card-footer {
//   display: block;
// }

// .leftBtns .playBtn {
//   width: 30px;
//   height: 30px;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background-color: #fff;
// }

// .movie-meta {
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   margin-block: 8px;
// }

// .rating-badge {
//   border: 1px solid rgba(255, 255, 255, 0.4);
//   padding: 0px 10px;
//   font-size: 0.7rem;
//   color: #bcbcbc;
//   font-weight: bold;
// }

// .quality-badge {
//   font-size: 10px;
//   border: 1px solid #bcbcbc;
//   border-radius: 3px;
//   font-weight: 700;
//   padding: 0 10px;
//   color: #bcbcbc;
//   background-color: transparent;
// }

// /* Responsive */
// @media (max-width: 1024px) {
//   swiper-slide {
//     height: 180px;
//   }
// }

// @media (max-width: 640px) {
//   swiper-slide {
//     height: 140px;
//   }
  
//   .swapper {
//     padding: 20px;
//     margin-top: 100px;
//   }
// }

// .swiper-button-prev,
// .swiper-button-next {
//   display: block;
//   color: white;
//   position: absolute;
//   top: 50%;
//   width: 40px;
//   height: 40px;
//   margin-top: -20px;
//   z-index: 10;
//   cursor: pointer;
// }

// .swiper-button-prev { left: 10px; }
// .swiper-button-next { right: 10px; }

// .swapper swiper-container {
//   --swiper-navigation-color: #fff;
//   --swiper-navigation-size: 15px;
//   --swiper-navigation-sides-offset: 10px;
//   --swiper-theme-color: #fff;
// }

// swiper-container::part(button-prev),
// swiper-container::part(button-next) {
//   display: flex !important;
//   align-items: center;
//   justify-content: center;
//   background-color: rgba(0, 0, 0, 0.7) !important;
//   color: white !important;
//   opacity: 0 !important;
//   pointer-events: auto !important;
//   padding: 0px 15px;
//   height: 100%;
//   z-index: 10 !important;
//   transition: opacity 0.3s ease !important;
// }

// /* اظهر زرار اليمين لما تعمل hover */
// .swapper:hover swiper-container::part(button-next) {
//   opacity: 1 !important;
// }

// /* اظهر زرار الشمال بس لما تدوس على اليمين */
// .swapper.show-prev-btn:hover swiper-container::part(button-prev) {
//   opacity: 1 !important;
// }

// swiper-container::part(button-prev) {
//   position: absolute;
//   top: 5%;
//   left: -1%;
//   z-index: 10 !important;
// }

// swiper-container::part(button-next) {
//   position: absolute;
//   top: 5%;
//   right: -1%;
//   z-index: 10 !important;
// }

// .swiper-button-lock {
//   display: flex !important;
//   opacity: 1 !important;
// }