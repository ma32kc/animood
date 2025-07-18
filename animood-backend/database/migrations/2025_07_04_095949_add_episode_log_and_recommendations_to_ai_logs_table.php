<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class () extends Migration
{
    public function up(): void
    {
        Schema::table('ai_logs', function (Blueprint $table) {
            // Удаляем старое поле anime_id, если оно есть
            if (Schema::hasColumn('ai_logs', 'anime_id')) {
                $table->dropForeign(['anime_id']);
                $table->dropColumn('anime_id');
            }

            // Добавляем ссылку на исходный EpisodeLog
            $table->foreignId('episode_log_id')->nullable()->after('user_id')->constrained()->nullOnDelete();

            // Три рекомендованных аниме
            $table->foreignId('recommended_anime_1_id')->nullable()->after('ai_response')->constrained('anime')->nullOnDelete();
            $table->string('recommended_anime_1_title')->nullable()->after('recommended_anime_1_id');

            $table->foreignId('recommended_anime_2_id')->nullable()->after('recommended_anime_1_title')->constrained('anime')->nullOnDelete();
            $table->string('recommended_anime_2_title')->nullable()->after('recommended_anime_2_id');

            $table->foreignId('recommended_anime_3_id')->nullable()->after('recommended_anime_2_title')->constrained('anime')->nullOnDelete();
            $table->string('recommended_anime_3_title')->nullable()->after('recommended_anime_3_id');
        });
    }

    public function down(): void
    {
        Schema::table('ai_logs', function (Blueprint $table) {
            $table->dropForeign(['episode_log_id']);
            $table->dropColumn('episode_log_id');

            $table->dropForeign(['recommended_anime_1_id']);
            $table->dropColumn(['recommended_anime_1_id', 'recommended_anime_1_title']);

            $table->dropForeign(['recommended_anime_2_id']);
            $table->dropColumn(['recommended_anime_2_id', 'recommended_anime_2_title']);

            $table->dropForeign(['recommended_anime_3_id']);
            $table->dropColumn(['recommended_anime_3_id', 'recommended_anime_3_title']);

            // Не добавляем anime_id обратно, т.к. в down часто нет смысла восстанавливать устаревшую колонку
        });
    }
};
