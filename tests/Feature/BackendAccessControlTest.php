<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BackendAccessControlTest extends TestCase
{
    use RefreshDatabase;

    public function test_backend_routes_require_authentication(): void
    {
        $response = $this->getJson('/backend/users');

        $response->assertUnauthorized()
            ->assertJson([
                'message' => 'Unauthenticated.',
            ]);
    }

    public function test_non_admin_user_cannot_access_admin_backend_routes(): void
    {
        $memberRole = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
        ]);

        $user = User::factory()->create([
            'role_id' => $memberRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($user)->getJson('/backend/roles');

        $response->assertForbidden()
            ->assertJson([
                'message' => 'Forbidden.',
            ]);
    }

    public function test_admin_can_create_a_user_from_backend(): void
    {
        $adminRole = Role::create([
            'name' => 'Admin',
            'description' => 'System administrator',
            'status' => 'active',
        ]);

        $memberRole = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
        ]);

        $admin = User::factory()->create([
            'role_id' => $adminRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($admin)->postJson('/backend/users', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'role_id' => $memberRole->id,
            'status' => 'active',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.email', 'jane@example.com')
            ->assertJsonPath('data.role.id', $memberRole->id);

        $this->assertDatabaseHas('users', [
            'email' => 'jane@example.com',
            'role_id' => $memberRole->id,
            'created_by' => $admin->id,
        ]);
    }
}
