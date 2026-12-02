<?php

namespace Database\Seeders;

use App\Models\UnitType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Db;

class UnitTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
      $types = [
        ['name' => 'Self-Contain'],
        ['name' => 'Mini-Flat'],
        ['name' => 'Block of Flats'],
        ['name' => 'Terrace Duplex'],
        ['name' => 'Semi-Detached Duplex'],
        ['name' => 'Fully Detached Duplex'],
        ['name' => 'Bungalow'], 
        ['name' => 'Shopping Plaza'],
        ['name' => 'Office Complex'],
        ['name' => 'Mixed-Use Building'],
      ];

      foreach ($types as $type) {
            UnitType::firstOrCreate($type);
        }
    }
}
