import { AuthService } from './../../services/auth';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IPlansData, Iuserplanresponse } from '../../interfaces/iplan';
import { CurrencyPipe } from '@angular/common';
import { PreviousRouteService } from '../../../shared/services/previousRoute/previous-route-service';
import { ActivatedRoute, Router } from '@angular/router';
import { PlansServices } from '../../services/plans-services';
import { StorageService } from '../../../shared/services/storageService/storage-service';

@Component({
  selector: 'lib-confirmplan.component',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './confirmplan.component.html',
  styleUrl: './confirmplan.component.css',
})
export class ConfirmplanComponent implements OnInit {
  selectedPlanId = signal<string | null>(null);
  selectedPlanName = signal<string | null>(null);
  plansData = signal<IPlansData[]>([]);
  previousRoute = signal('');
  updatePlan: boolean = false;
  userplan?: Iuserplanresponse;
  constructor(private previousRouteService: PreviousRouteService) {}
  private _authService = inject(AuthService);
  private plansService = inject(PlansServices);
  private _router = inject(Router);
  private route = inject(ActivatedRoute);
  private StorageService = inject(StorageService);

  ngOnInit(): void {
    //check if it is for update
    this.route.queryParams.subscribe((params) => {
      this.updatePlan = params['updateplan'] == 'true';
    });
    
    // this._authService.
    this.previousRoute.set(this.previousRouteService.getPreviousUrl());
    this._authService.getAllPlans().subscribe({
      next: (res) => {
        const ordered = res.Data.sort((a: any, b: any) => {
          const order = ['Basic', 'Standared', 'Premium'];
          return order.indexOf(a.Name) - order.indexOf(b.Name);
        });

        this.plansData.set(ordered);
         
          const defaultPlanId =
            this.plansData().find((plan) => plan.Name.toLowerCase() === 'premium')?.Id ?? '1';
          this.selectedPlanId.set(defaultPlanId);
          const defaultPlanName =
            this.plansData().find((plan) => plan.Name.toLowerCase() === 'premium')?.Name ?? '';
          this.selectedPlanName.set(defaultPlanName);
        

        // console.log('defult selected plan id', this.selectedPlanId);
      },
      error: (err) => {
        console.log('err', err);
      },
      complete: () => {
        console.log('get plans completed');
      },
    });
    if (this.updatePlan) {
      this._authService.getUserPlan().subscribe({
        next: (res: Iuserplanresponse) => {
          this.userplan = res;
          console.log(this.userplan);
          if (this.updatePlan) {
          const defaultPlanId = this.userplan?.Data.SubscriptionPlanId;
          console.log(defaultPlanId);
          
          this.selectedPlanId.set(defaultPlanId ?? '');
          const defaultPlanName = this.userplan?.Data.SubscriptionPlan.Name;
          this.selectedPlanName.set(defaultPlanName ?? '');
          console.log('selected plan id for update', this.selectedPlanId());
        }
        
        },
      });
    }
    if (this.previousRoute() == '/signup/card-payment') {
      console.log(this.previousRoute());

      this._router.navigateByUrl('/signup/card-payment');
      return;
    } else if (this.previousRoute() === '/signup/cash-payment') {
      this._router.navigateByUrl('/signup/cash-payment');
      return;
    }
  }

  onPlanClicked(div: HTMLDivElement) {
    console.log(div.getAttribute('planId'));
    this.selectedPlanId.set(div.getAttribute('planId'));

    this.selectedPlanName.set(
      this.plansData().find((plan) => plan.Id.toLowerCase() === this.selectedPlanId())?.Name ?? ''
    );
  }
  onSubmit() {
    const userToken = this.StorageService.accessToken;
    console.log('user token in confirm plan', userToken);
    const planObj = {
      SubscriptionPlanId: this.selectedPlanId() as string,
      Token: userToken as string,
    };
    console.log('selected plan id on submit', planObj);

    this.plansService.subscripePlan(planObj).subscribe({
      next: (res) => {
        console.log('subscribed plan response', res);
        if (this.updatePlan) {
          this._router.navigateByUrl('/settings');
        } else {
          this._router.navigateByUrl('/signup/choose-payment');
        }
      },
      error: (err) => {
        console.error('error', err);
      },
    });
  }
}
