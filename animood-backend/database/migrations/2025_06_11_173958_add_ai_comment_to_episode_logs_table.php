<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('episode_logs', function (Blueprint $table) {
            $table->text('ai_comment')->nullable()->after('text');
        });
    }

    public function down(): void
    {
        Schema::table('episode_logs', function (Blueprint $table) {
            $table->dropColumn('ai_comment');
        });
    }
};
