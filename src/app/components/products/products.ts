import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProduct } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../services/product';
import { Observable } from 'rxjs';
import { ICategory } from '../../models/category.model';
@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})

export class ProductsComponent implements OnInit {
  products: IProduct[] = [];
  categories: ICategory[] = [];
  constructor(private productService: ProductService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.productService.getAll().subscribe((data: IProduct[]) => {
      this.products = [...data];
      this.cdr.detectChanges();
    });
    this.productService.getCategories().subscribe(data => this.categories = data);

  }

  onBuy(productId: number): void {
    const product = this.products.find(p => p.id === productId);
    if (product && product.quantity > 0) {
      const newQty = product.quantity - 1;
      this.productService.buy(productId, newQty).subscribe({
        next: (updatedProduct) => {
          product.quantity = updatedProduct.quantity;
        },
        error: (err) => console.error('Failed to update quantity', err)
      });
    }
  }

  onView(id: number) {
    console.log('Viewing product ID:', id);
  }
}
