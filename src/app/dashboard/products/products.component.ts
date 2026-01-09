import { Component } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
 products: any[] = [];
  sortedProducts: any[] = [];
  sortOrder: string = '';
  totalProducts = 0;
  limit = 10;
  currentPage = 1;
  totalPages = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    const skip = (this.currentPage - 1) * this.limit;
    this.productService.getProducts(this.limit, skip).subscribe({
      next: (res) => {
        this.products = res.products;
        this.sortedProducts = [...this.products];
        this.totalProducts = res.total;
        this.totalPages = Math.ceil(this.totalProducts / this.limit);
      },
      error: (err) => {
        console.error('Error fetching products', err);
      }
    });
  }


  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.fetchProducts();
  }

}
