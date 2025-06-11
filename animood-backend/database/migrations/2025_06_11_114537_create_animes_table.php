<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('animes', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('shikimori_id')->unique();

            $table->string('title');
            $table->string('title_en')->nullable();
            $table->string('title_jp')->nullable();
            $table->string('title_ru')->nullable();

            $table->text('description')->nullable();

            $table->string('image')->nullable();

            $table->integer('episodes')->nullable();
            $table->date('aired_on')->nullable();

            $table->string('status')->nullable(); // released / ongoing и т.п.
            $table->string('rating')->nullable(); // pg_13 и т.п.
            $table->string('score')->nullable();  // 8.01 и т.п.

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('animes');
    }
};
