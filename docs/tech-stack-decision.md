## Tech Stack Decision: Three.js vs Babylon.js

### Summary Recommendation
Use **Three.js** for the MVP due to its large ecosystem, flexible controls,
and broad community support. Consider Babylon.js if the team prefers a more
integrated engine-like experience with built-in tooling.

### Comparison
| Criteria | Three.js | Babylon.js |
| --- | --- | --- |
| Learning curve | Moderate | Easier for engine-style workflows |
| Community & examples | Very large | Large |
| Built-in features | More DIY | More built-in (GUI, physics, inspector) |
| Mobile performance | Strong | Strong |
| Ecosystem | Vast libraries, plugins | Strong, cohesive tooling |
| Flexibility | High | High |

### Rationale for Three.js
- Lightweight core with minimal assumptions.
- Many examples for glTF/GLB loading and mobile optimization.
- Easy integration with React (e.g., react-three-fiber if desired).

### Suggested App Stack
- Web app: React + Next.js (SSR for listings, client-side for 3D view).
- 3D runtime: Three.js with glTF loader, KTX2/Basis for textures.
- Backend: REST or GraphQL for listings and metadata.
- Storage/CDN: S3 + CloudFront (or similar).

### Risks & Mitigations
- Risk: Fragmented tooling in Three.js.
  - Mitigation: Define a strict asset pipeline and shared helpers.
- Risk: Mobile performance drops on complex scenes.
  - Mitigation: LODs, texture compression, lazy loading.

