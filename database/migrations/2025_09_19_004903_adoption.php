<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('adoptions', function (Blueprint $table) {
            $table->id();
            $table->string('pname', 255)->index();
            $table->enum('gender', ['male', 'female'])->index();
            $table->unsignedTinyInteger('age')->index(); // More efficient for age storage
            $table->string('color', 100);
            $table->text('description');
            $table->string('image', 500)->nullable();
            $table->enum('status', ['available', 'pending', 'adopted'])->default('available')->index();
            $table->string('location', 255)->nullable();
            $table->decimal('adoption_fee', 8, 2)->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->timestamps();
            $table->softDeletes(); // For soft deletion

            // Add indexes for better query performance
            $table->index(['status', 'created_at']);
            $table->index(['is_featured', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('adoptions');
    }
};
