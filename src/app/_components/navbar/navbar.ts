import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  text: string = '';
  ngOnInit(): void {
    this.text = this.message('Hello World!');
  }

  message(m: string) {
    return `${m} This is my message!`;
  }
}
