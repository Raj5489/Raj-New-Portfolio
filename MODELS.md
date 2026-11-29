# Models inventory

Every 3D object in the living world, with provenance. **Currently all models are
procedural placeholders** (primitive geometry built in code) so the site runs with
zero asset downloads. They can be swapped for downloaded GLB files one-by-one without
touching the scene code — each model keeps its name and file path below.

| Model | File | Used in | Status | Source / Author | License | Polys (approx) |
|---|---|---|---|---|---|---|
| Robot | `models/RobotModel.tsx` | Hero | Procedural placeholder | — (replace with GLB) | — | ~14 |
| Laptop | `models/LaptopModel.tsx` | Hero / About | Procedural placeholder | — | — | ~6 |
| Coffee mug | `models/CoffeeMugModel.tsx` | About | Procedural placeholder | — | — | ~10 |
| Headphones | `models/HeadphonesModel.tsx` | About | Procedural placeholder | — | — | ~14 |
| Plant | `models/PlantModel.tsx` | About | Procedural placeholder | — | — | ~9 |
| Camera | `models/CameraModel.tsx` | About / Credentials | Procedural placeholder | — | — | ~10 |
| Bug | `models/BugModel.tsx` | QA | Procedural placeholder | — | — | ~14 |
| Magnifier | `models/MagnifierModel.tsx` | QA | Procedural placeholder | — | — | ~8 |
| Checklist | `models/ChecklistModel.tsx` | QA | Procedural placeholder | — | — | ~8 |
| Shield | `models/ShieldModel.tsx` | QA | Procedural placeholder | — | — | ~8 |
| Gear | `models/GearModel.tsx` | Skills | Procedural placeholder | — | — | ~26 |
| Smartphone | `models/SmartphoneModel.tsx` | Skills | Procedural placeholder | — | — | ~4 |
| Server rack | `models/ServerRackModel.tsx` | Skills | Procedural placeholder | — | — | ~8 |
| Git nodes | `models/GitNodesModel.tsx` | Skills | Procedural placeholder | — | — | ~5 |
| Rocket | `models/RocketModel.tsx` | Experience | Procedural placeholder | — | — | ~10 |
| Milestone pillars | `models/MilestonePillars.tsx` | Experience | Procedural placeholder | — | — | ~6 |
| Monitor | `models/MonitorModel.tsx` | Projects | Procedural placeholder | — | — | ~6 |
| Phone | `models/PhoneModel.tsx` | Projects | Procedural placeholder | — | — | ~3 |
| Tablet | `models/TabletModel.tsx` | Projects | Procedural placeholder | — | — | ~3 |
| Paper plane | `models/PaperPlaneModel.tsx` | Toolbox / Contact | Procedural placeholder | — | — | ~3 |
| Database cylinder | `models/DatabaseModel.tsx` | Toolbox | Procedural placeholder | — | — | ~6 |
| Trophy | `models/TrophyModel.tsx` | Credentials | Procedural placeholder | — | — | ~8 |
| Graduation cap | `models/GradCapModel.tsx` | Credentials | Procedural placeholder | — | — | ~6 |
| Globe | `models/GlobeModel.tsx` | Credentials | Procedural placeholder | — | — | ~8 |
| Mailbox | `models/MailboxModel.tsx` | Contact | Procedural placeholder | — | — | ~6 |
| Glowing orb | `models/GlowingOrb.tsx` | Contact | Procedural placeholder | — | — | ~6 |
| Chat bubble | `models/ChatBubble.tsx` | Contact | Procedural placeholder | — | — | ~8 |
| Planet | `models/PlanetModel.tsx` | Footer | Procedural placeholder | — | — | ~10 |

## How to replace a placeholder with a real model

1. Drop the GLB (Draco/meshopt compressed, ≤ ~2 MB) into `public/models/<section>/`.
2. Run `npx gltfjsx <file>` to generate a typed component; copy its mesh JSX into the
   matching `*Model.tsx` file (keep the same exported component name).
3. Update the row above (source URL, author, license, poly count).
4. No scene changes are needed — the `LivingModel` wrapper drives it.

## Rules
- Each GLB ≤ ~2 MB; initial load ≤ ~8 MB across the page.
- Prefer CC0 / CC-BY assets; record attribution in `CREDITS.md`.
- Host the Draco decoder locally at `public/draco/` (no CDN) when using Draco.
- No Git LFS (GitHub Pages won't serve it).
