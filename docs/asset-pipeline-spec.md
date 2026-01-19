## 3D Asset Pipeline Specification

### Format & Standards
- Primary format: glTF/GLB.
- Coordinate system: Y-up, meters.
- Naming: `propertyId_roomName_variant.glb`.

### Modeling Guidelines
- Keep mesh counts low for mobile:
  - Target 50k–150k triangles per room.
  - Target 1–3 draw calls per major object (merge where possible).
- Use LODs for large objects and full apartment views.
- Keep pivots clean and aligned to room floors.

### Textures & Materials
- Prefer PBR workflows.
- Use KTX2/Basis for texture compression.
- Max texture sizes:
  - Mobile: 1K–2K.
  - Desktop: 2K–4K.

### Lighting
- Bake lighting into lightmaps when feasible.
- Limit real-time lights to 1–2 per scene.

### Optimization Steps
1. Mesh decimation and cleanup in DCC tool.
2. Export to glTF/GLB with embedded textures or external textures.
3. Run glTF transform pipeline:
   - Mesh compression (Draco or Meshopt).
   - Texture compression (KTX2).
4. Validate with a viewer (Babylon Sandbox or Three.js editor).

### QA Checklist
- Scene loads without errors in target browsers.
- Texture sizes within budget.
- Stable FPS on mid-range phones.
- No z-fighting or clipping in main areas.

### Storage Layout (Example)
- `cdn/models/{propertyId}/rooms/{room}.glb`
- `cdn/textures/{propertyId}/...`
- `cdn/manifest/{propertyId}.json`

