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
        Schema::table('units', function (Blueprint $table) {
            $table->renameColumn('property_type_id', 'unit_type_id');
            $table->renameColumn('property_status_id', 'unit_status_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('units', function (Blueprint $table) {
            $table->renameColumn('unit_type_id', 'property_type_id');
            $table->renameColumn('unit_status_id,', 'property_status_id');
        });
    }
};
