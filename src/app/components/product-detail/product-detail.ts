import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from '../../models/product.model';
import { ProductService } from '../../services/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetail implements OnInit {
  product$: Observable<IProduct> | undefined;
  private currentProduct: IProduct | undefined;

  constructor(private route: ActivatedRoute,private router: Router,private productService: ProductService,private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
  const id = +this.route.snapshot.paramMap.get('id')!;
  this.product$ = this.productService.getById(id);
  this.product$.subscribe((data: IProduct) => {
    this.currentProduct = { ...data };
    this.cdr.detectChanges();
  });
}

  buyNow(): void {
    if (this.currentProduct && this.currentProduct.quantity > 0) {
      const newQty = this.currentProduct.quantity - 1;
      this.productService.buy(this.currentProduct.id, newQty).subscribe({
        next: (updatedProduct) => {
          this.currentProduct = updatedProduct;
          this.product$ = new Observable(obs => obs.next(updatedProduct));
        }
      });
    }
  }

  deleteProduct(): void {
      const id = this.currentProduct?.id;
      if (id) {
        this.productService.delete(id).subscribe({
          next: () => this.router.navigate(['/products']),
          error: (err) => console.error('Delete failed', err)
        });
      }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
