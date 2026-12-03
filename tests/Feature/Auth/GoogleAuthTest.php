<?php

namespace Tests\Feature\Auth;

use App\Mail\WelcomeMail;
use App\Models\Role;
use App\Models\State;
use App\Models\UnitType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Socialite\Socialite;
use Laravel\Socialite\Two\InvalidStateException;
use Laravel\Socialite\Two\User as SocialiteUser;
use Tests\TestCase;

class GoogleAuthTest extends TestCase
{
    use RefreshDatabase;

    private Role $adminRole;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminRole = Role::create([
            'name' => 'Admin',
            'description' => 'System-wide access',
        ]);
    }

    public function test_guests_are_redirected_to_google_oauth(): void
    {
        Socialite::fake('google');

        $response = $this->get(route('auth.google'));

        $response->assertRedirect();
    }

    public function test_authenticated_users_cannot_access_google_auth_redirect(): void
    {
        $user = User::create([
            'first_name' => 'Ada',
            'last_name' => 'Obi',
            'email' => 'ada@estate.ng',
            'password' => Hash::make('password'),
            'account_type' => 'individual',
            'role_id' => $this->adminRole->id,
        ]);

        $response = $this->actingAs($user)->get(route('auth.google'));

        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_new_user_is_created_authenticated_and_queued_welcome_mail_via_google_callback(): void
    {
        Mail::fake();

        $fakeUser = (new SocialiteUser)->setRaw([
            'sub' => 'google-1001',
            'email' => 'Chinedu@Estate.ng',
            'email_verified' => true,
            'given_name' => 'Chinedu',
            'family_name' => 'Okafor',
            'name' => 'Chinedu Okafor',
            'picture' => 'https://lh3.googleusercontent.com/a/avatar-1001',
        ])->map([
            'id' => 'google-1001',
            'name' => 'Chinedu Okafor',
            'email' => 'Chinedu@Estate.ng',
            'avatar' => 'https://lh3.googleusercontent.com/a/avatar-1001',
        ]);

        Socialite::fake('google', $fakeUser);

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticated();

        $user = User::where('email', 'chinedu@estate.ng')->first();

        $this->assertNotNull($user);
        $this->assertSame('Chinedu', $user->first_name);
        $this->assertSame('Okafor', $user->last_name);
        $this->assertSame('google-1001', $user->google_id);
        $this->assertSame('https://lh3.googleusercontent.com/a/avatar-1001', $user->avatar);
        $this->assertSame('individual', $user->account_type);
        $this->assertSame($this->adminRole->id, $user->role_id);
        $this->assertNull($user->password);
        $this->assertNotNull($user->email_verified_at);

        Mail::assertQueued(WelcomeMail::class, function (WelcomeMail $mail) use ($user): bool {
            return $mail->hasTo('chinedu@estate.ng') && $mail->user->is($user);
        });
        Mail::assertQueuedCount(1);
    }

    public function test_new_user_falls_back_safely_when_google_name_fields_are_missing(): void
    {
        Mail::fake();

        $fakeUser = (new SocialiteUser)->setRaw([
            'sub' => 'google-1002',
            'email' => 'manager@estate.ng',
            'email_verified' => true,
        ])->map([
            'id' => 'google-1002',
            'name' => '',
            'email' => 'manager@estate.ng',
            'avatar' => null,
        ]);

        Socialite::fake('google', $fakeUser);

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticated();

        $user = User::where('google_id', 'google-1002')->first();

        $this->assertNotNull($user);
        $this->assertSame('manager', $user->first_name);
        $this->assertSame('', $user->last_name);
        $this->assertNotNull($user->email_verified_at);

        Mail::assertQueued(WelcomeMail::class, 'manager@estate.ng');
    }

    public function test_existing_email_user_is_linked_without_overwriting_name_password_or_sending_welcome_mail(): void
    {
        Mail::fake();

        $existingPasswordHash = Hash::make('original-secret-password');

        $existingUser = User::create([
            'first_name' => 'Ngozi',
            'last_name' => 'Eze',
            'email' => 'ngozi@estate.ng',
            'password' => $existingPasswordHash,
            'account_type' => 'company',
            'role_id' => $this->adminRole->id,
        ]);

        $this->assertNull($existingUser->google_id);
        $this->assertNull($existingUser->email_verified_at);

        $fakeUser = (new SocialiteUser)->setRaw([
            'sub' => 'google-2001',
            'email' => 'ngozi@estate.ng',
            'email_verified' => true,
            'given_name' => 'Different',
            'family_name' => 'Name',
        ])->map([
            'id' => 'google-2001',
            'name' => 'Different Name',
            'email' => 'ngozi@estate.ng',
            'avatar' => 'https://lh3.googleusercontent.com/a/avatar-2001',
        ]);

        Socialite::fake('google', $fakeUser);

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticatedAs($existingUser);

        $existingUser->refresh();

        $this->assertSame('google-2001', $existingUser->google_id);
        $this->assertSame('Ngozi', $existingUser->first_name);
        $this->assertSame('Eze', $existingUser->last_name);
        $this->assertSame($existingPasswordHash, $existingUser->password);
        $this->assertSame('company', $existingUser->account_type);
        $this->assertNotNull($existingUser->email_verified_at);
        $this->assertDatabaseCount('users', 1);

        Mail::assertNothingOutgoing();
    }

    public function test_returning_google_user_is_authenticated_without_sending_welcome_mail(): void
    {
        Mail::fake();

        $existingUser = new User([
            'first_name' => 'Tunde',
            'last_name' => 'Balogun',
            'email' => 'tunde@estate.ng',
            'google_id' => 'google-3001',
            'password' => null,
            'account_type' => 'individual',
            'role_id' => $this->adminRole->id,
        ]);
        $existingUser->email_verified_at = now();
        $existingUser->save();

        $fakeUser = (new SocialiteUser)->setRaw([
            'sub' => 'google-3001',
            'email' => 'tunde@estate.ng',
            'email_verified' => true,
        ])->map([
            'id' => 'google-3001',
            'name' => 'Tunde Balogun',
            'email' => 'tunde@estate.ng',
        ]);

        Socialite::fake('google', $fakeUser);

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticatedAs($existingUser);
        $this->assertDatabaseCount('users', 1);

        Mail::assertNothingOutgoing();
    }

    public function test_unverified_google_email_is_rejected(): void
    {
        Mail::fake();

        $fakeUser = (new SocialiteUser)->setRaw([
            'sub' => 'google-4001',
            'email' => 'unverified@estate.ng',
            'email_verified' => false,
            'given_name' => 'Unverified',
            'family_name' => 'User',
        ])->map([
            'id' => 'google-4001',
            'name' => 'Unverified User',
            'email' => 'unverified@estate.ng',
        ]);

        Socialite::fake('google', $fakeUser);

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('login'));
        $response->assertSessionHasErrors('google');
        $this->assertGuest();
        $this->assertDatabaseCount('users', 0);

        Mail::assertNothingOutgoing();
    }

    public function test_oauth_exception_redirects_back_to_login_with_error(): void
    {
        Mail::fake();

        Socialite::fake('google', function (): never {
            throw new InvalidStateException('Invalid OAuth state');
        });

        $response = $this->get(route('auth.google.callback'));

        $response->assertRedirect(route('login'));
        $response->assertSessionHasErrors([
            'google' => 'Unable to sign in with Google. Please try again.',
        ]);
        $this->assertGuest();

        Mail::assertNothingOutgoing();
    }

    public function test_new_google_user_receives_onboarding_lookups_on_dashboard(): void
    {
        $state = new State;
        $state->name = 'Lagos';
        $state->save();

        UnitType::create(['name' => 'Apartment']);

        $user = new User([
            'first_name' => 'Chinedu',
            'last_name' => 'Okafor',
            'email' => 'chinedu@estate.ng',
            'google_id' => 'google-5001',
            'password' => null,
            'account_type' => 'individual',
            'role_id' => $this->adminRole->id,
        ]);
        $user->email_verified_at = now();
        $user->save();

        $response = $this->actingAs($user)->get(route('dashboard'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Dashboard')
            ->has('lookups.states', 1)
            ->where('lookups.states.0.name', 'Lagos')
            ->has('lookups.unit_types', 1)
            ->where('lookups.unit_types.0.name', 'Apartment')
        );
    }

    public function test_welcome_mail_renders_fallback_greeting_when_first_name_is_empty(): void
    {
        $user = new User([
            'first_name' => '',
            'last_name' => '',
            'email' => 'owner@estate.ng',
        ]);

        $rendered = (new WelcomeMail($user))->render();

        $this->assertStringContainsString('Hi there,', $rendered);
        $this->assertStringContainsString(route('dashboard'), $rendered);
    }
}
