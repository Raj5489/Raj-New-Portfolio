import {
  credCameraKf,
  credGlobeKf,
  credGradKf,
  credTrophyKf,
} from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { CameraModel } from '../models/CameraModel'
import { GlobeModel } from '../models/GlobeModel'
import { GradCapModel } from '../models/GradCapModel'
import { TrophyModel } from '../models/TrophyModel'

export function CredentialsScene() {
  return (
    <group>
      <LivingModel keyframes={credTrophyKf} depth={0.3}>
        <TrophyModel />
      </LivingModel>
      <LivingModel keyframes={credGradKf} depth={0.25}>
        <GradCapModel />
      </LivingModel>
      <LivingModel keyframes={credGlobeKf} depth={0.2}>
        <GlobeModel />
      </LivingModel>
      <LivingModel keyframes={credCameraKf} depth={0.25}>
        <CameraModel />
      </LivingModel>
    </group>
  )
}
