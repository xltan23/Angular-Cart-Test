import { Component, Input, Output } from '@angular/core';
import { Subject } from 'rxjs';
import { CustomerSelection } from '../models';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  // Receives input from app.ts
  @Input()
  cart:CustomerSelection[] = []

  // Fires event to app.ts
  @Output()
  onDelete = new Subject<number>()

  deleteItem(i:number) {
    console.info('To delete: ', i)
    this.onDelete.next(i)
  }
}
