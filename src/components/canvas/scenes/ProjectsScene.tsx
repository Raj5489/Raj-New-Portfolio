import {
  projMonitorKf,
  projPhoneKf,
  projTabletKf,
} from '../../../data/sections.config'
import { LivingModel } from '../LivingModel'
import { MonitorModel } from '../models/MonitorModel'
import { PhoneModel } from '../models/PhoneModel'
import { TabletModel } from '../models/TabletModel'

export function ProjectsScene() {
  return (
    <group>
      <LivingModel keyframes={projMonitorKf} depth={0.3}>
        <MonitorModel />
      </LivingModel>
      <LivingModel keyframes={projPhoneKf} depth={0.25}>
        <PhoneModel />
      </LivingModel>
      <LivingModel keyframes={projTabletKf} depth={0.2}>
        <TabletModel />
      </LivingModel>
    </group>
  )
}
