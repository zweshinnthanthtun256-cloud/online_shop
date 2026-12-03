<?php

return [
    'cities' => [
        'Yangon', 'Mandalay', 'Naypyidaw', 'Bago', 'Mawlamyine', 'Taunggyi', 'Pathein', 'Monywa',
        'Meiktila', 'Pyay', 'Myitkyina', 'Sittwe', 'Lashio', 'Dawei', 'Hpa-An', 'Myeik', 'Magway',
        'Pakokku', 'Thandwe', 'Kyaing Tong', 'Tachileik', 'Muse', 'Kalaw', 'Loikaw', 'Hakha',
        'Falam', 'Tamu', 'Sagaing', 'Shwebo', 'Kyaukse', 'Yamethin', 'Minbu', 'Thayet', 'Thaton',
        'Kyaikto', 'Kawkareik', 'Bogale', 'Labutta', 'Hinthada', 'Nyaung-U', 'Bagan', 'Nyaungshwe',
        'Aungban',
    ],
    'wallets' => [
        'kbzpay' => [
            'name' => 'KBZPay',
            'account_name' => env('KBZPAY_ACCOUNT_NAME', 'Guu San Demo'),
            'account_number' => env('KBZPAY_WALLET_NUMBER', '09 000 000 000'),
            'is_sample' => env('KBZPAY_WALLET_IS_SAMPLE', true),
            'qr_image' => env('KBZPAY_QR_IMAGE', '/wallets/sample-kbzpay.svg'),
            'qr_is_sample' => env('KBZPAY_QR_IS_SAMPLE', true),
        ],
        'ayapay' => [
            'name' => 'AYA Pay',
            'account_name' => env('AYAPAY_ACCOUNT_NAME', 'Guu San Demo'),
            'account_number' => env('AYAPAY_WALLET_NUMBER', '09 000 000 000'),
            'is_sample' => env('AYAPAY_WALLET_IS_SAMPLE', true),
            'qr_image' => env('AYAPAY_QR_IMAGE', '/wallets/sample-ayapay.svg'),
            'qr_is_sample' => env('AYAPAY_QR_IS_SAMPLE', true),
        ],
        'wavepay' => [
            'name' => 'WavePay',
            'account_name' => env('WAVEPAY_ACCOUNT_NAME', 'Guu San Demo'),
            'account_number' => env('WAVEPAY_WALLET_NUMBER', '09 000 000 000'),
            'is_sample' => env('WAVEPAY_WALLET_IS_SAMPLE', true),
            'qr_image' => env('WAVEPAY_QR_IMAGE', '/wallets/sample-wavepay.svg'),
            'qr_is_sample' => env('WAVEPAY_QR_IS_SAMPLE', true),
        ],
    ],
];
