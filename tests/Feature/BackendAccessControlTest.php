<?php

namespace Tests\Feature;

use App\Models\BibleVerse;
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

    public function test_user_without_required_permission_cannot_access_backend_routes(): void
    {
        $memberRole = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
            'permissions' => [],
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

    public function test_user_with_required_permissions_can_create_a_user_from_backend(): void
    {
        $managerRole = Role::create([
            'name' => 'User Manager',
            'description' => 'Can manage users',
            'status' => 'active',
            'permissions' => [
                'users.create',
                'roles.assign',
            ],
        ]);

        $memberRole = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
            'permissions' => [],
        ]);

        $manager = User::factory()->create([
            'role_id' => $managerRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($manager)->postJson('/backend/users', [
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
            'created_by' => $manager->id,
        ]);
    }

    public function test_user_with_required_permission_can_create_a_bible_verse_from_backend(): void
    {
        $editorRole = Role::create([
            'name' => 'Bible Verse Editor',
            'description' => 'Can create bible verses',
            'status' => 'active',
            'permissions' => [
                'bible_verses.create',
            ],
        ]);

        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($editor)->postJson('/backend/bible-verses', [
            'book' => 'John',
            'chapter' => 3,
            'verse' => 16,
            'verse_text' => 'For God so loved the world...',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.book', 'John')
            ->assertJsonPath('data.chapter', 3)
            ->assertJsonPath('data.verse', 16)
            ->assertJsonPath('data.reference', 'John 3:16');

        $this->assertDatabaseHas('bible_verses', [
            'book' => 'John',
            'chapter' => 3,
            'verse' => 16,
        ]);
    }

    public function test_user_with_required_permission_can_feature_a_bible_verse_from_backend(): void
    {
        $editorRole = Role::create([
            'name' => 'Bible Verse Editor',
            'description' => 'Can edit bible verses',
            'status' => 'active',
            'permissions' => [
                'bible_verses.edit',
            ],
        ]);

        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'status' => 'active',
        ]);

        $firstVerse = BibleVerse::create([
            'book' => 'Proverbs',
            'chapter' => 3,
            'verse' => 5,
            'verse_text' => 'Trust in the Lord with all your heart.',
            'is_featured' => false,
        ]);

        $featuredVerse = BibleVerse::create([
            'book' => 'Psalm',
            'chapter' => 46,
            'verse' => 10,
            'verse_text' => 'Be still, and know that I am God.',
            'is_featured' => true,
        ]);

        $response = $this->actingAs($editor)->putJson("/backend/bible-verses/{$firstVerse->uuid}/feature", [
            'is_featured' => true,
        ]);

        $response->assertOk()
            ->assertJsonPath('data.uuid', $firstVerse->uuid)
            ->assertJsonPath('data.is_featured', true);

        $this->assertDatabaseHas('bible_verses', [
            'id' => $firstVerse->id,
            'is_featured' => true,
        ]);

        $this->assertDatabaseHas('bible_verses', [
            'id' => $featuredVerse->id,
            'is_featured' => false,
        ]);
    }
}
