# Guu San Foot Wear

Laravel 13 + Inertia React storefront with MariaDB orders, customer accounts, private payment-slip storage, and an admin-only order workspace.

## Run locally

Requirements: PHP 8.3+, Composer, Node 20+, npm, and a local MySQL-compatible database.

```powershell
Copy-Item .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
npm install
php artisan admin:create
npm run dev
```

Open `http://127.0.0.1:8000`. Customers can register at `/register`, sign in at `/login`, and review their own orders at `/account/orders`. The administration page is `/admin/login`; create the administrator using the interactive `admin:create` command. The seeder adds the initial product catalog only—there are no sample customer orders or default admin credentials.

## Myanmar wallet account setup

Checkout offers both a wallet number and a QR image, plus payment-slip upload. The sample account values and QR images below are placeholders only and cannot receive real payments. Replace the account details and QR images in `.env` and `public/wallets/` with your merchant details before accepting payments:

```env
KBZPAY_ACCOUNT_NAME="Your KBZPay merchant name"
KBZPAY_WALLET_NUMBER="Your KBZPay wallet number"
KBZPAY_WALLET_IS_SAMPLE=false
AYAPAY_ACCOUNT_NAME="Your AYA Pay merchant name"
AYAPAY_WALLET_NUMBER="Your AYA Pay wallet number"
AYAPAY_WALLET_IS_SAMPLE=false
WAVEPAY_ACCOUNT_NAME="Your WavePay merchant name"
WAVEPAY_WALLET_NUMBER="Your WavePay wallet number"
WAVEPAY_WALLET_IS_SAMPLE=false
KBZPAY_QR_IMAGE=/wallets/kbzpay.png
KBZPAY_QR_IS_SAMPLE=false
AYAPAY_QR_IMAGE=/wallets/ayapay.png
AYAPAY_QR_IS_SAMPLE=false
WAVEPAY_QR_IMAGE=/wallets/wavepay.png
WAVEPAY_QR_IS_SAMPLE=false
```

Customers can scan the displayed QR or transfer to the displayed number, then upload their payment slip. The included sample QR placeholders are explicitly marked non-scannable. Cash on delivery remains available.

## Orders and payment slips

Checkout reads product prices from the database, validates sizes and Myanmar cities on the server, and stores orders against the signed-in customer. Uploaded slips are validated as images and stored on Laravel's private disk. Only authenticated administrators can view slips or update payment/order status; each payment review records its administrator and review time. Customer order history is scoped to the signed-in account.

The new migration removes the previous `GS-DEMO-*` orders, fake admin account, and sample receipt from an existing database. No sample customer orders or browser-side order history is used by the Laravel app.

## Database connection

Configure your installed local MySQL-compatible database by setting `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`, then create the database before running migrations. Use unique production secrets, HTTPS, and managed database/file backups for deployment.
