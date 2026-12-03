<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\WelcomeMail;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Laravel\Socialite\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse as SymfonyRedirectResponse;
use Throwable;

class GoogleAuthController extends Controller
{
    /**
     * Redirect the user to Google's OAuth consent screen.
     */
    public function redirect(): SymfonyRedirectResponse
    {
        return Socialite::driver('google')->redirect();
    }

    /**
     * Handle the OAuth callback from Google.
     */
    public function callback(Request $request): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (Throwable $e) {
            Log::warning('Google OAuth callback failed.', [
                'exception' => $e::class,
                'message' => $e->getMessage(),
            ]);

            return to_route('login')->withErrors([
                'google' => 'Unable to sign in with Google. Please try again.',
            ]);
        }

        $googleId = trim((string) $googleUser->getId());
        $email = Str::lower(trim((string) $googleUser->getEmail()));
        $rawUser = is_array($googleUser->user ?? null) ? $googleUser->user : [];
        $isEmailVerified = filter_var($rawUser['email_verified'] ?? false, FILTER_VALIDATE_BOOLEAN);

        if ($googleId === '' || $email === '' || ! $isEmailVerified) {
            return to_route('login')->withErrors([
                'google' => 'Unable to sign in with Google. Please verify your Google email and try again.',
            ]);
        }

        $avatar = $googleUser->getAvatar() ? mb_substr((string) $googleUser->getAvatar(), 0, 500) : null;

        $isNewUser = false;
        $user = User::where('google_id', $googleId)->first();

        if (! $user) {
            $user = User::where('email', $email)->first();

            if ($user) {
                if ($user->google_id !== null && $user->google_id !== $googleId) {
                    return to_route('login')->withErrors([
                        'google' => 'Unable to sign in with Google. Please try again.',
                    ]);
                }

                $user->google_id = $googleId;

                if ($user->avatar === null && $avatar !== null) {
                    $user->avatar = $avatar;
                }

                if ($user->email_verified_at === null) {
                    $user->email_verified_at = now();
                }

                $user->save();
            } else {
                $fullName = trim((string) $googleUser->getName());
                $nameParts = $fullName !== '' ? preg_split('/\s+/', $fullName, 2) : [];

                $givenName = trim((string) ($rawUser['given_name'] ?? ''));
                $familyName = trim((string) ($rawUser['family_name'] ?? ''));

                $firstName = $givenName !== '' ? $givenName : ($nameParts[0] ?? '');
                $lastName = $familyName !== '' ? $familyName : ($nameParts[1] ?? '');

                if ($firstName === '') {
                    $firstName = trim(Str::before($email, '@')) ?: 'User';
                }

                $adminRole = Role::where('name', 'Admin')->first();

                $user = new User([
                    'first_name' => mb_substr($firstName, 0, 100),
                    'last_name' => mb_substr($lastName, 0, 100),
                    'email' => $email,
                    'google_id' => $googleId,
                    'avatar' => $avatar,
                    'password' => null,
                    'account_type' => 'individual',
                    'role_id' => $adminRole?->id ?? 1,
                ]);
                $user->email_verified_at = now();
                $user->save();
                $isNewUser = true;
            }
        }

        if ($isNewUser) {
            try {
                Mail::to($user->email)->send(new WelcomeMail($user));
            } catch (Throwable $e) {
                Log::error('Failed to send welcome email after Google sign-up.', [
                    'user_id' => $user->id,
                    'exception' => $e::class,
                    'message' => $e->getMessage(),
                ]);
            }
        }

        Auth::login($user, true);

        $request->session()->regenerate();

        return redirect()->intended(route('dashboard', absolute: false));
    }
}
