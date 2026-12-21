import heroDatacenterHall from './images/hero_datacenter_hall_1794895612050.jpg';
import fiberOpticsHardware from './images/fiber_optics_hardware_1794895612330.jpg';
import sovereignCommandHub from './images/sovereign_command_hub_1794895613080.jpg';
import fieldEngineeringEdge from './images/field_engineering_edge_1794895613931.jpg';
import londonCommandStudio from './images/london_command_studio_1794897030026.jpg';
import opticalLabSplicing from './images/optical_lab_splicing_1794897031188.jpg';
import securityHsmVault from './images/security_hsm_vault_1794897030837.jpg';
// Systems Hub visual reuses the sovereign command hub image; the former
// location-named asset was removed with the Pakistan/Islamabad sweep.
const systemsEngineeringHub = sovereignCommandHub;

export const VISUAL_ASSETS = {
  heroDatacenterHall,
  fiberOpticsHardware,
  sovereignCommandHub,
  fieldEngineeringEdge,
  londonCommandStudio,
  opticalLabSplicing,
  securityHsmVault,
  systemsEngineeringHub,
} as const;
