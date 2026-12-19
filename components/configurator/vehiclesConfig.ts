export interface VehicleDefinition {
  id: string;
  name: string;
  subtitle: string;
  category: 'Sports & Supercars' | 'SUVs & Crossovers' | 'Sedans & Coupes';
  modelPath: string;
  targetScale: number;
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
  {
    id: 'camry',
    name: 'Toyota Camry XV80',
    subtitle: 'Executive Hybrid Sedan',
    category: 'Sedans & Coupes',
    modelPath: '/configurator/vehicles/camry.glb',
    targetScale: 34.0,
    supportsMirrors: false, // Mirror housing uses body CarPaint; false protects the reflective mirror glass
    supportsWheels: true,
    supportsCalipers: true,
    bodyMaterialNames: ['CarPaint'],
    wheelMaterialNames: ['Wheel_Alloy', 'Wheel_Chrome'],
    caliperMaterialNames: ['Caliper'],
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner Sigma 4',
    subtitle: '4x4 Full-Size Luxury SUV',
    category: 'SUVs & Crossovers',
    modelPath: '/configurator/vehicles/fortuner.glb',
    targetScale: 34.5,
    supportsMirrors: false, // Mirror housing uses Ext_CarPaint; false protects the reflective mirror glass
    supportsWheels: true,
    supportsCalipers: true, // Calipers are Ext_Silver (polySurface21-24)
    bodyMaterialNames: ['Ext_CarPaint'],
    wheelMaterialNames: ['Ext_MetG'], // Rims are Ext_MetG (polySurface25-36)
    caliperMaterialNames: ['Ext_Silver'], // Calipers are Ext_Silver
  },
];
