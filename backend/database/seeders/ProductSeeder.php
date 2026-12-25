<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Atasan',
                'brand' => 'Distro Boy Store',
                'price' => 40000,
                'rating' => 4.7,
                'image' => 'assets/image1.png'
            ],
            [
                'name' => 'Celana',
                'brand' => 'Distro Boy Store',
                'price' => 30000,
                'rating' => 4.7,
                'image' => 'assets/image2.png'
            ],
            [
                'name' => 'Sepatu',
                'brand' => 'Distro Boy Store',
                'price' => 20000,
                'rating' => 4.7,
                'image' => 'assets/image3.png'
            ],
            [
                'name' => 'Lainnya',
                'brand' => 'Distro Boy Store',
                'price' => 10000,
                'rating' => 4.7,
                'image' => 'assets/image4.png'
            ],
            [
                'name' => 'T-Shirt Groot Black',
                'brand' => 'Distro Boy Store',
                'price' => 50000,
                'rating' => 4.7,
                'image' => 'assets/image5.png'
            ],
            [
                'name' => 'T-Shirt Love Kills',
                'brand' => 'Distro Boy Store',
                'price' => 80000,
                'rating' => 4.7,
                'image' => 'assets/image6.png'
            ],
            [
                'name' => 'T-shirt I dont Care - Maroon',
                'brand' => 'Distro Boy Store',
                'price' => 90000,
                'rating' => 4.7,
                'image' => 'assets/image7.png'
            ],
            [
                'name' => 'Darwin Kemeja Safari Kasual - Dark Khaki',
                'brand' => 'Distro Boy Store',
                'price' => 70000,
                'rating' => 4.7,
                'image' => 'assets/image8.png'
            ],
            [
                'name' => 'Arva Kemeja Kasual - Lengan Pendek',
                'brand' => 'Distro Boy Store',
                'price' => 70000,
                'rating' => 4.7,
                'image' => 'assets/image9.png'
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
