<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class AdminPanelAccessTest extends TestCase
{
    use RefreshDatabase;

    private function userWithRole(string $role): User
    {
        Role::firstOrCreate(['name' => $role, 'guard_name' => 'web']);

        return User::factory()->create()->assignRole($role);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
    }

    public function test_customer_without_role_is_forbidden(): void
    {
        $customer = User::factory()->create();

        $this->actingAs($customer)->get('/admin')->assertForbidden();
    }

    public function test_admin_role_can_access_panel(): void
    {
        $admin = $this->userWithRole('admin');

        $this->actingAs($admin)->get('/admin')->assertOk();
    }

    public function test_manager_role_can_access_panel(): void
    {
        $manager = $this->userWithRole('manager');

        $this->actingAs($manager)->get('/admin')->assertOk();
    }
}
