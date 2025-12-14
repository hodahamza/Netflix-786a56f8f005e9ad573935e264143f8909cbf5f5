import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";

import { Home } from "../home/home";
import { RouterModule } from "@angular/router";
import { Shows } from "../shows/shows";
import { Movies } from "../movies/movies";
import { MyList } from "../my-list/my-list";



@Component({
  selector: 'app-browse',
  imports: [Navbar, RouterModule, Shows, Movies, Home, MyList],
  templateUrl: './browse.html',
  styleUrl: './browse.css',
})
export class Browse {

}
