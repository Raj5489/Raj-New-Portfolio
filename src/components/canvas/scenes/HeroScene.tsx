import {
  heroLaptopKeyframes,
  heroRobotKeyframes,
} from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { LaptopModel } from '../models/LaptopModel'
import { RobotModel } from '../models/RobotModel'

/**
 * Hero companion scene: the robot + laptop live here for the whole page,
 * drifting/traveling along their keyframes as the user scrolls.
 */
export function HeroScene() {
  return (
    <group>
      <LivingModel keyframes={heroRobotKeyframes} depth={0.55} parallax={0.6}>
        <RobotModel scale={1.5} />
      </LivingModel>

      <LivingModel keyframes={heroLaptopKeyframes} depth={0.2} parallax={0.35}>
        <LaptopModel scale={1.1} />
      </LivingModel>
    </group>
  )
}
