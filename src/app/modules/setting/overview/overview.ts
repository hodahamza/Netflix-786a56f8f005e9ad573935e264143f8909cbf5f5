import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../Auth/services/profile';
import { PlansServices, SubscriptionMeResponse } from '../../Auth/services/plans-services';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-overview',
  imports: [RouterLink, DatePipe],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
  private planService = inject(PlansServices);
  currentPlan = signal< SubscriptionMeResponse |null>(null);
  // currentPlanName = signal<string>('')
  ngOnInit(): void {
   this.getCurrentPlan();
  }

  getCurrentPlan(){
    this.planService.getUserPlanDetails().subscribe({
      next:(res)=>{
        console.log('from overview',res);
         this.currentPlan .set( res);
        //  const currPlanName = res.Data?.Name
        //  this.currentPlanName.set(currPlanName!)
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
}
