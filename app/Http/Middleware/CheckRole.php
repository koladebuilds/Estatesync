<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    // /**
    //  * Handle an incoming request.
    //  *
    //  * @param  Closure(Request): (Response)  $next
    //  */
    // public function handle(Request $request, Closure $next, ...$roles): Response
    // {
    //     if(!$request->user()){
    //         abort(403, 'You must be logged in.');
    //     }

    //     $userRole = $request->user()->load('role')->role->name;

    //     if(!in_array($userRole, $roles)){
    //         abort(403, 'Unauthorized Access. You do not have permission to view this page');
    //     }
    //     return $next($request);
    // }

    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        // 1. Initial Authentication Check
        if (!$user) {
            abort(403, 'You must be logged in.');
        }

        // 2. Null Safety Check: Does this user actually have a role assigned?
        if (!$user->role) {
            abort(403, 'Unauthorized Access. No role assigned to your account.');
        }

        // 3. Authorization Check
        if (!in_array($user->role->name, $roles)) {
            abort(403, 'Unauthorized Access. You do not have permission to view this page.');
        }

        return $next($request);
    }
}
