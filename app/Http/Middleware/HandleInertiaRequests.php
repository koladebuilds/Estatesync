<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\Estate;
use App\Models\State;
Use App\Models\UnitType;

class HandleInertiaRequests extends Middleware
{
   
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
       $user = $request->user() ? $request->user()->load('role') : null;

       $activeEstateId = $request->session()->get('active_estate_id');

       $availableEstates = $user ? $user->estates()->get(['estates.id', 'estates.name']) : collect();

       $activeEstate = $activeEstateId ? $availableEstates ->firstWhere('id', $activeEstateId) : $availableEstates -> first();

       if(!$activeEstateId && $activeEstate){
         $request->session()->put('active_estate_id' , $activeEstate->id);
       }

       if ($activeEstate) {
            $activeEstate->load('blocks')->loadCount(['blocks', 'units']); 
        }



        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'first_name' => $user->first_name,
                    'last_name' => $user->last_name,
                    'email' => $user->email,
                    'account_type' => $user->account_type,
                    'role' => $user->role ? [
                        'id' => $user->role->id,
                        'name' => $user->role->name,
                    ] : null,
                ] : null,
                
                'allowed_menus' => $this->getAllowedMenus($user),
            ],

            'workspace' => [
                'active_estate' => $activeEstate,
                'available_estates' => $availableEstates,
            ],

           

            'flash' => [
                'success' => $request->session()->get('success'),
                'warning' => $request->session()->get('warning'),
                'error' => $request->session()->get('error'),
            ],
        ];
    }

    private function getAllowedMenus($user): array
    {
        if(!$user || !isset($user->role->name)){
            return [];
        }
        $role = $user->role->name;
        
        $menus = ['Dashboard', 'Maintenance', 'Gate Passes', 'Settings'];

        if(in_array($role, ['Admin', 'Manager'])){
            $menus = array_merge($menus, ['Users', 'Tenants', 'Tenancies']);
        }

        if(in_array($role, ['Admin', 'Manager', 'Tenant'])){
            $menus[] = 'Properties';
        }

        if(in_array($role, ['Admin', 'Manager', 'Tenant'])){
            $menus[] = 'Payments';
        }

        return $menus;
    }
}
