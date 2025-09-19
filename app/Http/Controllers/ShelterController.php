<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ShelterController extends Controller
{
    public function Index() {
        return Inertia::render('Shelter/Index', []);
    }
}
