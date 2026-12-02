<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Role; 
use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use App\Mail\UserCreatedMail;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
   public function index()
    {
        // Fetch all users with their roles attached, newest first
        $users = User::with('role')->latest()->get();
        
        // Fetch the roles for your modal's dropdown
        $roles = Role::all();

        // Render the new Index page and pass both sets of data!
        return Inertia::render('Users/Index', [
            'users' => $users,
            'roles' => $roles
        ]);
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => ['required','string', 'max:255' ],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique(User::class, 'email')],
            'role_id' => ['required', Rule::exists(Role::class, 'id')],
        ]);
    
      $temporaryPassword = Str::random(10);

      $user = User::create([
        'first_name' => $validated['first_name'],
        'last_name' => $validated['last_name'],
        'email' => $validated['email'],
        'role_id' => $validated['role_id'],
        'password' => Hash::make($temporaryPassword),
      ]);

     try {
    // 1. Try to send the mail
    Mail::to($user->email)->send(new UserCreatedMail($user, $temporaryPassword));
    
    // 2. If it works, redirect with full success
    return redirect()->back()->with('success', 'User created and invitation email sent!');

} catch (\Exception $e) {
    // 3. If the mail line crashed, grab the error and redirect with a warning instead!
    return redirect()->back()->with('warning', 'User was created, but the invitation email failed to send. Please check your mail configurations.');
}
    }
}
