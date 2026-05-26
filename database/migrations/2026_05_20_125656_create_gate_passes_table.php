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
        Schema::create('gate_passes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tenancy_id')->constrained('tenancies');
            $table->foreignId('gate_pass_status_id')->constrained('gate_pass_statuses');
            $table->foreignId('verified_by')->constrained('users')->nullable();
            $table->string('visitor_name', 150);
            $table->string('visitor_phone', 20)->nullable();
            $table->string('access_code', 20)->unique();
            $table->string('vehicle_plate', 50)->nullable();
            $table->dateTime('expected_arrival');
            $table->dateTime('expires_at');
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('gate_passes');
    }
};
