import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerSelection } from './models';
import { Inventory } from './inventory/inventory';
import { Cart } from './cart/cart';

@Component({
  selector: 'app-root',
  imports: [ Inventory, Cart ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

// export class App {
//   protected readonly title = signal('workshop-test');
// }

export class App {
  title = 'D31W';

  // This is the cart content that will constantly be updated and input into cart.component
  content:CustomerSelection[] = []

  // Receives CustomerSelection (Event) from inventory.component
  // Performs the addition of item into cart
  selected(selection:CustomerSelection) {
    console.info('>>> app.ts selected: ', selection)
    this.content.push(selection)
  }

  // Receives number (Event) from cart.component
  // Performs the deletion of item from cart
  deleteItem(i:number) {
    // At position i remove 1 item
    this.content.splice(i,1)
  }
}