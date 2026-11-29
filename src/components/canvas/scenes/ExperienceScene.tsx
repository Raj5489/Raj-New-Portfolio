import { expPillarKf, expRocketKf } from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { MilestonePillars } from '../models/MilestonePillars'
import { RocketModel } from '../models/RocketModel'

export function ExperienceScene() {
  return (
    <group>
      <LivingModel keyframes={expRocketKf} depth={0.35}>
        <RocketModel scale={1.1} />
      </LivingModel>
      <LivingModel keyframes={expPillarKf} depth={0.3}>
        <MilestonePillars />
      </LivingModel>
    </group>
  )
}
