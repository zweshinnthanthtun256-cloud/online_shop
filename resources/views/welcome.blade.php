<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#faf8f5">
    <title>{{ config('app.name', 'Guu San Foot Wear') }}</title>
    <style>
        #page-boot-loader{position:fixed;z-index:9999;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#faf8f5;color:#181615;transition:opacity .4s ease,visibility .4s ease}
        #page-boot-loader.is-hidden{opacity:0;visibility:hidden}
        #page-boot-loader .boot-mark{display:grid;place-items:center;width:58px;height:58px;border:1px solid #a67c52;border-radius:50%;color:#a67c52;font:400 23px Georgia,serif;letter-spacing:-2px}
        #page-boot-loader .boot-brand{margin:17px 0 0;font:400 34px Georgia,serif;letter-spacing:-1px}
        #page-boot-loader .boot-tagline{margin:8px 0 23px;color:#6e6760;font:600 8px Arial,sans-serif;letter-spacing:2px}
        #page-boot-loader .boot-track{width:110px;height:2px;overflow:hidden;background:#e7e0d8}
        #page-boot-loader .boot-track span{display:block;width:40%;height:100%;background:#a67c52;animation:boot-sweep 1s ease-in-out infinite}
        @keyframes boot-sweep{from{transform:translateX(-110%)}to{transform:translateX(280%)}}
        @media(prefers-reduced-motion:reduce){#page-boot-loader .boot-track span{animation:none;transform:translateX(75%)}#page-boot-loader{transition:none}}
    </style>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body>
    <div id="page-boot-loader" role="status" aria-label="Loading Guu San Foot Wear">
        <span class="boot-mark" aria-hidden="true">GS</span>
        <p class="boot-brand">Guu San</p>
        <p class="boot-tagline">FOOT WEAR · STEP INTO ELEGANCE</p>
        <span class="boot-track" aria-hidden="true"><span></span></span>
    </div>
    @inertia
</body>
</html>
