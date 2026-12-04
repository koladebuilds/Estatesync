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
        if (Schema::hasColumn('estates', 'state_id')) {
            Schema::table('estates', function (Blueprint $table) {
                $table->dropColumn('state_id');
            });
        }

        if (Schema::hasColumn('estates', 'state')) {
            Schema::table('estates', function (Blueprint $table) {
                $table->dropColumn('state');
            });
        }

        Schema::table('estates', function (Blueprint $table) {
            $table->foreignId('state_id')->constrained('states');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('estates', function (Blueprint $table) {
            $table->dropForeign('state_id');
            $table->dropColumn('state_id');
        });
    }
};
