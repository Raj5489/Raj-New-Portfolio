import { toolDbKf, toolPaperKf } from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { DatabaseModel } from '../models/DatabaseModel'
import { PaperPlaneModel } from '../models/PaperPlaneModel'

export function ToolboxScene() {
  return (
    <group>
      <LivingModel keyframes={toolPaperKf} depth={0.25}>
        <PaperPlaneModel />
      </LivingModel>
      <LivingModel keyframes={toolDbKf} depth={0.3}>
        <DatabaseModel />
      </LivingModel>
    </group>
  )
}
