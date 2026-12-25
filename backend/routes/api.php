<?php

use App\Http\Controllers\AuthController;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ღია route-ები
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// დაცული route-ები (საჭიროა token)
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout']);

    // ყველა პროდუქტის წამოღება
    Route::get('/products', function () {
        return response()->json(Product::orderBy('id', 'desc')->get());
    });

    // ერთი პროდუქტის წამოღება
    Route::get('/products/{id}', function ($id) {
        $product = Product::find($id);

        if (!$product) {
            return response()->json(['message' => 'პროდუქტი ვერ მოიძებნა'], 404);
        }

        return response()->json($product);
    });

    // ახალი პროდუქტის დამატება ვალიდაციით
    Route::post('/products', function (Request $request) {
        $validated = $request->validate([
            'name'   => ['required', 'string', 'max:255'],
            'brand'  => ['nullable', 'string', 'max:255'],
            'price'  => ['required', 'integer', 'min:1'],
            'rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
            'image'  => ['required', 'string', 'max:500'],
        ]);

        if (!isset($validated['rating'])) {
            $validated['rating'] = 4.7;
        }

        $product = Product::create($validated);

        return response()->json($product, 201);
    });

    // პროდუქტის წაშლა ID-ით
    Route::delete('/products/{id}', function ($id) {
        $product = Product::find($id);

        if (!$product) {
            return response()->json(['message' => 'პროდუქტი ვერ მოიძებნა'], 404);
        }

        $product->delete();

        return response()->json(['message' => 'პროდუქტი წაიშალა']);
    });
});