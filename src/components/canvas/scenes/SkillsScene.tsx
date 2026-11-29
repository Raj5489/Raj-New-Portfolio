import {
  skillsGearKf,
  skillsGitKf,
  skillsPhoneKf,
  skillsServerKf,
} from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { GearModel } from '../models/GearModel'
import { GitNodesModel } from '../models/GitNodesModel'
import { ServerRackModel } from '../models/ServerRackModel'
import { SmartphoneModel } from '../models/SmartphoneModel'

export function SkillsScene() {
  return (
    <group>
      <LivingModel keyframes={skillsGearKf} depth={0.25}>
        <GearModel />
      </LivingModel>
      <LivingModel keyframes={skillsPhoneKf} depth={0.2}>
        <SmartphoneModel />
      </LivingModel>
      <LivingModel keyframes={skillsServerKf} depth={0.3}>
        <ServerRackModel />
      </LivingModel>
      <LivingModel keyframes={skillsGitKf} depth={0.15}>
        <GitNodesModel />
      </LivingModel>
    </group>
  )
}
