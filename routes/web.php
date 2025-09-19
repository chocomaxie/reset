
<?php

use App\Http\Controllers\AdoptionController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ShelterController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/about', function() {
    return Inertia::render('about');
})->name('about');

// Public routes for viewing pets (no authentication required)
Route::get('/adoption', [AdoptionController::class, 'index'])->name('adoption.index');
Route::get('/adoption/{adoption}', [AdoptionController::class, 'show'])->name('adoption.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index');

    // Protected adoption routes (only authenticated users can add/edit/delete)
    Route::post('/adoption', [AdoptionController::class, 'store'])->name('adoption.store');
    Route::patch('/adoption/{adoption}', [AdoptionController::class, 'update'])->name('adoption.update');
    Route::delete('/adoption/{adoption}', [AdoptionController::class, 'destroy'])->name('adoption.destroy');

    Route::get('/shelter', [ShelterController::class, 'index'])->name('shelter.index');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
