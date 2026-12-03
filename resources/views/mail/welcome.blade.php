<x-mail::message>
# Welcome to EstateSync

Hi {{ $user->first_name ?: 'there' }},

Your EstateSync workspace is ready. Here is how to get up and running in a few minutes:

1. **Create your first estate** with its city and state.
2. **Add blocks and lettable units** to mirror your property layout.
3. **Invite managers, staff, and tenants** to streamline rent, maintenance, and gate passes.

<x-mail::button :url="$dashboardUrl">
Go to Your Dashboard
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
