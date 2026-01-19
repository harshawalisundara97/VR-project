## Hosting, CDN, and Monitoring Plan

### Hosting
- Web app: deploy on Vercel, Netlify, or a container host.
- Backend API: managed service or container on cloud VM.

### Storage and CDN
- Store 3D assets in object storage (S3 or equivalent).
- Serve assets via CDN with long cache lifetimes.
- Use cache-busting via versioned filenames or query hashes.

### Performance Monitoring
- Track 3D load time, FPS, and memory usage.
- Use Real User Monitoring (RUM) for device performance.

### Logging & Analytics
- Log view events: listing view, 3D tour start, room transitions.
- Track drop-offs and error rates for asset loading.

### Security & Access
- Protect admin upload endpoints.
- Serve assets as public read-only via CDN.

