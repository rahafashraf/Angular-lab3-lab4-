import { Routes } from '@angular/router';
import { ProductsComponent } from './components/products/products';
import { ProductDetail } from './components/product-detail/product-detail';
import { AddProduct } from './components/add-product/add-product';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent},
  { path: 'products/new', component: AddProduct  ,canActivate: [authGuard]},
  { path: 'products/:id', component: ProductDetail },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'error Page not found' }
];
