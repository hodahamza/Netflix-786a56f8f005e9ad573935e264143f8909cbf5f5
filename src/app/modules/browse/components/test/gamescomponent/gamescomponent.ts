// seasons-wrapper {
//   width: 100%;
//   height: 100%;
// }

// .seasons-list-modal {
//   display: flex;
//   flex-direction: column;
//   height: 100%;
//   padding: 0;
// }

// /* Media Title */
// .seasons-modal-title {
//   padding: 20px 24px;
//   border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//   background: rgba(30, 30, 30, 0.6);
// }

// .seasons-modal-title h2 {
//   font-size: 22px;
//   font-weight: 600;
//   color: white;
//   margin: 0;
//   letter-spacing: 0.5px;
// }

// /* Seasons Items List */
// .seasons-items-list {
//   overflow-y: auto;
//   padding: 8px 0;
//   flex: 1;
// }

// .seasons-items-list::-webkit-scrollbar {
//   width: 6px;
// }

// .seasons-items-list::-webkit-scrollbar-track {
//   background: rgba(255, 255, 255, 0.05);
//   border-radius: 3px;
// }

// .seasons-items-list::-webkit-scrollbar-thumb {
//   background: rgba(255, 255, 255, 0.2);
//   border-radius: 3px;
// }

// .seasons-items-list::-webkit-scrollbar-thumb:hover {
//   background: rgba(255, 255, 255, 0.3);
// }

// /* Season Item */
// .season-item {
//   padding: 0;
//   margin: 0;
//   cursor: pointer;
//   transition: all 0.2s ease;
//   border-bottom: 1px solid rgba(255, 255, 255, 0.05);
// }

// .season-item:hover {
//   background: rgba(255, 255, 255, 0.08);
// }

// .season-item.season-active {
//   background: rgba(255, 255, 255, 0.12);
//   border-left: 3px solid white;
// }

// .season-item-content {
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   padding: 16px 24px;
//   position: relative;
// }

// /* Checkmark */
// .season-checkmark {
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 24px;
//   height: 24px;
//   flex-shrink: 0;
// }

// .season-checkmark svg {
//   stroke: white;
// }

// /* Season Title */
// .season-title {
//   flex: 1;
//   font-size: 16px;
//   font-weight: 500;
//   color: white;
//   letter-spacing: 0.3px;
// }

// /* Arrow */
// .season-arrow {
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 24px;
//   height: 24px;
//   flex-shrink: 0;
//   opacity: 0;
//   transition: opacity 0.2s ease;
// }

// .season-arrow svg {
//   stroke: rgba(255, 255, 255, 0.7);
// }

// .season-item:hover .season-arrow,
// .season-item.season-active .season-arrow {
//   opacity: 1;
// }

// /* Responsive */
// @media (max-width: 768px) {
//   .seasons-modal-title {
//     padding: 16px 20px;
//   }

//   .seasons-modal-title h2 {
//     font-size: 18px;
//   }

//   .season-item-content {
//     padding: 14px 20px;
//   }

//   .season-title {
//     font-size: 15px;
//   }
// }