<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateAdmin extends Command
{
    protected $signature = 'admin:create';

    protected $description = 'Create or promote an administrator account';

    public function handle(): int
    {
        $name = $this->ask('Administrator name');
        $email = strtolower((string) $this->ask('Administrator email'));
        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Enter a valid email address.');

            return self::FAILURE;
        }
        $password = $this->secret('Password (minimum 12 characters)');
        if (strlen((string) $password) < 12) {
            $this->error('Choose a password with at least 12 characters.');

            return self::FAILURE;
        }
        $user = User::updateOrCreate(['email' => $email], ['name' => $name, 'password' => Hash::make($password), 'is_admin' => true]);
        $this->info("Administrator account {$user->email} is ready.");

        return self::SUCCESS;
    }
}
