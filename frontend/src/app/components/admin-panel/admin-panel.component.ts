import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  products: any[] = []; 

  newProduct = {
    name: '',
    brand: '',
    price: 0,
    rating: 4.7, 
    image: 'assets/image1.png'
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => this.products = data,
      error: (err) => console.error('ერორი ჩატვირთვისას:', err)
    });
  }

  addProduct() {
    if (this.newProduct.name && this.newProduct.price > 0) {
      this.productService.addProduct(this.newProduct).subscribe({
        next: () => {
          this.loadProducts(); 
          this.newProduct = { name: '', brand: '', price: 0, rating: 4.7, image: 'assets/image1.png' };
        },
        error: (err) => alert('დამატება ვერ მოხერხდა')
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('ნამდვილად გსურთ წაშლა?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p.id !== id);
        },
        error: (err) => alert('წაშლა ვერ მოხერხდა')
      });
    }
  }
}