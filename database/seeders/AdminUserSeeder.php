<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Support\PermissionRegistry;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminRole = Role::updateOrCreate(
            ['name' => 'admin'],
            [
                'description' => 'Administrator with full access',
                'status' => 'active',
                'permissions' => PermissionRegistry::ids(),
            ]
        );

        $admin = User::updateOrCreate(
            ['email' => 'admin@cjcmission.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'role_id' => $adminRole->id,
                'status' => 'active',
            ]
        );

        $this->command->info('Admin user created successfully!');
        $this->command->info('Email: admin@cjcmission.com');
        $this->command->info('Password: password');
    }
}
