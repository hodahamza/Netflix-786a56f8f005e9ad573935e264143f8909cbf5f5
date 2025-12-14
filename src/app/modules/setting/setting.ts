import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { ProfileLock } from "./profiles/setting/profile-lock/profile-lock";


@Component({
  selector: 'app-setting',
  imports: [RouterModule, RouterLink, RouterLinkActive, Navbar, ProfileLock],
  templateUrl: './setting.html',
  styleUrl: './setting.css',
})
export class Setting {}
