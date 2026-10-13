<?php

namespace App\Http\Controllers;

use App\Models\Phone;
use Inertia\Inertia;

class PhoneController extends Controller
{
    public function index()
    {
        $phones = Phone::all();

        return Inertia::render('phones', [
            'phones' => $phones,
        ]);

    }
}
