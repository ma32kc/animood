<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customization_items', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('name');
            $table->enum('type', [
                'avatar', 'frame', 'cover', 'sticker', 'status', 'skin'
            ]);
            $table->unsignedBigInteger('price')->default(0);
            $table->string('preview_url')->nullable(); // иконка
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customization_items');
    }
};
