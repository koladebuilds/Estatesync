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
        Schema::table('unit_statuses', function (Blueprint $table) {
            Schema::rename('property_statuses', 'unit_statuses');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('unit_statuses', function (Blueprint $table) {
            Schema::rename('unit_statuses', 'property_statuses');
        });
    }
};
