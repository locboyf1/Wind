<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (!Schema::hasColumn('courses', 'embedding')) {
            Schema::table('courses', function (Blueprint $table) {
                $table->vector('embedding', 768)->nullable();
            });
        }

        if (!Schema::hasColumn('news', 'embedding')) {
            Schema::table('news', function (Blueprint $table) {
                $table->vector('embedding', 768)->nullable();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('courses', 'embedding')) {
            Schema::table('courses', function (Blueprint $table) {
                $table->dropColumn('embedding');
            });
        }

        if (Schema::hasColumn('news', 'embedding')) {
            Schema::table('news', function (Blueprint $table) {
                $table->dropColumn('embedding');
            });
        }
    }
};
