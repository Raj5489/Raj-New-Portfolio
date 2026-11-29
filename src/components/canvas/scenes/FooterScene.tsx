import { footerPlanetKf } from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { PlanetModel } from '../models/PlanetModel'

export function FooterScene() {
  return (
    <LivingModel keyframes={footerPlanetKf} depth={0.5} idleSpin={0.15}>
      <PlanetModel />
    </LivingModel>
  )
}
