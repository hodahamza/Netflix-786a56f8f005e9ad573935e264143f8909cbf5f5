import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from "../../shared/navbar/navbar";
import { Router } from '@angular/router';

@Component({
  selector: 'app-trnsfer-profile',
  imports: [Navbar],
  templateUrl: './transfer-profile.html',
  styleUrl: './transfer-profile.css',
})
export class TransferProfile implements OnInit {

private router = inject(Router)
state:any
ngOnInit(): void {
  const profile  = history.state
  console.log(profile);
  this.state= profile
  console.log("sss" , this.state);
  
  // const navigation = this.router.lastSuccessfulNavigation;
  //   this.state = navigation?.extras?.state;

  //   console.log('state:', this.state);
  // const state = this.router.getCurrentNavigation()?.extras.state;
  
}

onstartProfileClicked(){
  console.log("clciked");
  
  this.router.navigateByUrl('/confirmtransfer')
}
}
