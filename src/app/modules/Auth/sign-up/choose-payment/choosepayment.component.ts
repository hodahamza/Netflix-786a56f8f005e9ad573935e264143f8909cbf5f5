import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PlansServices, SubscriptionMeResponse } from '../../services/plans-services';
import { Payment, paymentRequset } from '../../services/payment';

@Component({
  selector: 'lib-choosepayment',
  imports: [],
  templateUrl: './choosepayment.component.html',
  styleUrl: './choosepayment.component.css',
})
export class Choosepayment {
  private router = inject(Router);
  private planSR = inject(PlansServices);
  private paymentSR = inject(Payment);

  userPlan!: SubscriptionMeResponse;
  ngOnInit(): void {
    this.planSR.getUserPlanDetails().subscribe({
      next: (res) => {
        this.userPlan = res;
        console.log('user plan details', res);
      },
    });
  }

  onCardPayment() {
    const paymentInitiateRequest: paymentRequset = {
      PlanId: this.userPlan.Data?.SubscriptionPlanId!,
      Amount: this.userPlan.Data?.SubscriptionPlan.PricePerMonth!,
      PaymentMethod: 'PayMob',
    };
    this.paymentSR.initiatePayment(paymentInitiateRequest).subscribe({
      next: (res) => {
        console.log('payment initiation response', res);
        if (res.Success) {
          window.location.href = res.PaymentUrl;
        }
      },
    });
  }
}
