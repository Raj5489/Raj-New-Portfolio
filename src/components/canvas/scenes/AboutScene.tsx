import {
  aboutCameraKf,
  aboutHeadphonesKf,
  aboutMugKf,
  aboutPlantKf,
} from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { CameraModel } from '../models/CameraModel'
import { CoffeeMugModel } from '../models/CoffeeMugModel'
import { HeadphonesModel } from '../models/HeadphonesModel'
import { PlantModel } from '../models/PlantModel'

export function AboutScene() {
  return (
    <group>
      <LivingModel keyframes={aboutMugKf} depth={0.15}>
        <CoffeeMugModel />
      </LivingModel>
      <LivingModel keyframes={aboutHeadphonesKf} depth={0.2}>
        <HeadphonesModel />
      </LivingModel>
      <LivingModel keyframes={aboutPlantKf} depth={0.1}>
        <PlantModel />
      </LivingModel>
      <LivingModel keyframes={aboutCameraKf} depth={0.25}>
        <CameraModel scale={0.9} />
      </LivingModel>
    </group>
  )
}
