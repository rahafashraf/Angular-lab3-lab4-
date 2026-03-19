import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockStatus',
  standalone: true
})
export class StockStatusPipe implements PipeTransform {

  transform(quantity: number): string {
    if (quantity === 0) {
      return 'Out of Stock';
    } else if (quantity === 1) {
      return 'Last Item!';
    } else {
      return 'In Stock';
    }
  }

}
