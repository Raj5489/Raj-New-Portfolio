import type { Group } from 'three'
import {
  qaBugKf,
  qaChecklistKf,
  qaMagnifierKf,
  qaShieldKf,
} from '../../../data/sections.config'
import { input } from '../../../lib/input'
import { LivingModel, type LivingModelExtras } from '../LivingModel'
import { BugModel } from '../models/BugModel'
import { ChecklistModel } from '../models/ChecklistModel'
import { MagnifierModel } from '../models/MagnifierModel'
import { ShieldModel } from '../models/ShieldModel'

/** Bug scuttles away from the cursor. */
const bugExtras: LivingModelExtras = (g: Group, elapsed: number) => {
  g.position.x -= input.smooth.x * 0.35
  g.position.y -= input.smooth.y * 0.2
  g.rotation.z = Math.sin(elapsed * 8) * 0.12
  g.rotation.x = Math.sin(elapsed * 11) * 0.08
}

/** Magnifier follows the cursor. */
const magnifierExtras: LivingModelExtras = (g: Group) => {
  g.position.x += input.smooth.x * 0.6
  g.position.y -= input.smooth.y * 0.5
  g.rotation.z = input.smooth.x * 0.15
}

export function QAScene() {
  return (
    <group>
      <LivingModel
        keyframes={qaBugKf}
        depth={0.3}
        parallax={0.15}
        extras={bugExtras}
      >
        <BugModel />
      </LivingModel>
      <LivingModel
        keyframes={qaMagnifierKf}
        depth={0.3}
        parallax={0.15}
        extras={magnifierExtras}
      >
        <MagnifierModel />
      </LivingModel>
      <LivingModel keyframes={qaChecklistKf} depth={0.2}>
        <ChecklistModel />
      </LivingModel>
      <LivingModel keyframes={qaShieldKf} depth={0.25}>
        <ShieldModel />
      </LivingModel>
    </group>
  )
}
