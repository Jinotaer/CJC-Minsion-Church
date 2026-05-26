<?php

namespace Tests\Feature;

use App\Models\BibleVerse;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WebRbacAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_without_roles_view_permission_cannot_access_roles_page(): void
    {
        $role = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
            'permissions' => [],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/users/roles')
            ->assertForbidden();
    }

    public function test_user_without_dashboard_view_permission_cannot_access_dashboard(): void
    {
        $role = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
            'permissions' => [],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertForbidden();
    }

    public function test_user_with_roles_view_permission_can_access_roles_page(): void
    {
        $role = Role::create([
            'name' => 'Role Viewer',
            'description' => 'Can view roles',
            'status' => 'active',
            'permissions' => ['roles.view'],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/users/roles')
            ->assertOk();
    }

    public function test_user_with_dashboard_view_permission_can_access_dashboard(): void
    {
        $role = Role::create([
            'name' => 'Dashboard Viewer',
            'description' => 'Can view dashboard',
            'status' => 'active',
            'permissions' => ['dashboard.view'],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertOk();
    }

    public function test_user_without_bible_verses_view_permission_cannot_access_bible_verses_page(): void
    {
        $role = Role::create([
            'name' => 'Member',
            'description' => 'Regular member',
            'status' => 'active',
            'permissions' => [],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/users/bible-verses')
            ->assertForbidden();
    }

    public function test_user_with_bible_verses_view_permission_can_access_bible_verses_page(): void
    {
        $role = Role::create([
            'name' => 'Bible Verse Viewer',
            'description' => 'Can view bible verses',
            'status' => 'active',
            'permissions' => ['bible_verses.view'],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $this->actingAs($user)
            ->get('/users/bible-verses')
            ->assertOk();
    }

    public function test_user_with_bible_verses_edit_permission_can_mark_a_bible_verse_as_featured(): void
    {
        $role = Role::create([
            'name' => 'Bible Verse Editor',
            'description' => 'Can edit bible verses',
            'status' => 'active',
            'permissions' => ['bible_verses.edit'],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $firstVerse = BibleVerse::create([
            'book' => 'John',
            'chapter' => 3,
            'verse' => 16,
            'verse_text' => 'For God so loved the world.',
            'is_featured' => false,
        ]);

        $featuredVerse = BibleVerse::create([
            'book' => 'Psalm',
            'chapter' => 23,
            'verse' => 1,
            'verse_text' => 'The Lord is my shepherd.',
            'is_featured' => true,
        ]);

        $this->actingAs($user)
            ->put(route('admin.bible-verses.feature', $firstVerse->uuid), [
                'is_featured' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('bible_verses', [
            'id' => $firstVerse->id,
            'is_featured' => true,
        ]);

        $this->assertDatabaseHas('bible_verses', [
            'id' => $featuredVerse->id,
            'is_featured' => false,
        ]);
    }

    public function test_user_with_bible_verses_edit_permission_can_unfeature_a_bible_verse(): void
    {
        $role = Role::create([
            'name' => 'Bible Verse Editor',
            'description' => 'Can edit bible verses',
            'status' => 'active',
            'permissions' => ['bible_verses.edit'],
        ]);

        $user = User::factory()->create([
            'role_id' => $role->id,
            'status' => 'active',
        ]);

        $featuredVerse = BibleVerse::create([
            'book' => 'Philippians',
            'chapter' => 4,
            'verse' => 13,
            'verse_text' => 'I can do all things through him.',
            'is_featured' => true,
        ]);

        $this->actingAs($user)
            ->put(route('admin.bible-verses.feature', $featuredVerse->uuid), [
                'is_featured' => false,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('bible_verses', [
            'id' => $featuredVerse->id,
            'is_featured' => false,
        ]);
    }
}
