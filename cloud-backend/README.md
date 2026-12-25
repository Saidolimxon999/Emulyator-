# FivePlay Cloud backend (starter)

This is a safe API scaffold, not a working Android emulator host.

## Current endpoints
- `GET /health`: backend health and Android host configuration.
- `POST /api/sessions`: returns an explicit 503 until an Android host is configured.
- `GET /api/sessions/:id`: currently returns 404 because session storage/host adapter is not implemented.

## Environment
- `PORT`: supplied by the hosting platform.
- `ALLOWED_ORIGINS`: comma-separated trusted FivePlay site origins.
- `ANDROID_HOST_URL`: private Android-host gateway URL; leave unset until a real provider is selected.

## Important
A normal web service cannot itself provide Android app execution and low-latency screen streaming. A separate Android VM/emulator host and WebRTC signaling/streaming adapter are required. Do not put provider credentials in the browser or GitHub Pages frontend.

Temporary APK/file storage is planned for a maximum of 24 hours. The upload/storage and scheduled cleanup worker are intentionally not enabled until the storage provider and Android host are selected. This avoids silently storing user files without an operational deletion mechanism.
