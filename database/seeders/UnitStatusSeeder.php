<?php

namespace Database\Seeders;

use App\Models\UnitStatus;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UnitStatusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $statuses = [
            ['name' => 'Vacant'], 
            ['name' => 'Occupied'],
            ['name' => 'Under Maintenance'],
            ['name' => 'Reserved'],
        ];

        foreach($statuses as $status){
            UnitStatus::firstOrCreate($status);
        }
    }
}
