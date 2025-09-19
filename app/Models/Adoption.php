<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Adoption extends Model
{
    protected $fillable = ['pname', 'gender', 'age', 'color', 'description', 'image'];
}
