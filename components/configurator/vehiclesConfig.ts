export interface VehicleDefinition {
  id: string;
  name: string;
  subtitle: string;
  category: 'Sports & Supercars' | 'SUVs & Crossovers' | 'Sedans & Coupes';
  modelPath: string;
  targetScale: number;
  modelRotationY?: number;
  supportsMirrors?: boolean;
  supportsWheels?: boolean;
  supportsCalipers?: boolean;
  bodyMaterialNames: string[];
  mirrorMaterialNames?: string[];
  wheelMaterialNames?: string[];
  caliperMaterialNames?: string[];
}

export const VEHICLE_CATALOG: VehicleDefinition[] = [
  {
    id: 'aventador',
    name: 'Lamborghini Aventador SV',
    subtitle: 'V12 Hypercar Studio Spec',
    category: 'Sports & Supercars',
    modelPath: '/configurator/aventador/model.glb',
    targetScale: 34.5,
    supportsMirrors: true,
    supportsWheels: true,
    supportsCalipers: true,
    bodyMaterialNames: ['Mt_Body'],
    mirrorMaterialNames: ['Mt_MirrorCover'],
    wheelMaterialNames: ['Mt_AlloyWheels'],
    caliperMaterialNames: ['Mt_BrakeCaliper'],
  },
];
