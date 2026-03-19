import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProduct } from '../../models/product.model';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: IProduct;
  @Output() bought = new EventEmitter<number>();
  @Output() viewed = new EventEmitter<number>();

  onBuy() {
    this.bought.emit(this.product.id);
  }

  onView() {
    this.viewed.emit(this.product.id);
  }
}
