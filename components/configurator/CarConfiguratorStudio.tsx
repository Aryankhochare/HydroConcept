"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import gsap from 'gsap';
import {
  RotateCcw,
  Camera,
  Palette,
  Disc,
  Maximize2,
  Minimize2,
  Sparkles,
  Layers,
  Check,
  Compass,
  ChevronDown,
  ChevronRight,
  Sliders,
  Car,
  X,
  Info
} from 'lucide-react';
import { VEHICLE_CATALOG, VehicleDefinition } from './vehiclesConfig';
import { useSiteSettings } from '@/components/SanitySiteProvider';

export interface ColorOption {
  name: string;
  value: string;
}

export interface WheelDesign {
  id: string;
  name: string;
  targetObject: string;
  vehicleId: string;
}

const BODY_COLORS: ColorOption[] = [
  { name: 'Rosso Mars', value: '#BF0012' },
  { name: 'Acid Hydro', value: '#C8FF2E' },
  { name: 'Blu Cepheus', value: '#4393E6' },
  { name: 'Arancio Atlas', value: '#F77F21' },
  { name: 'Arancio Argos', value: '#FC4705' },
  { name: 'Bianco Monocerus', value: '#F2F3F5' },
  { name: 'Stealth Black', value: '#121212' },
  { name: 'Nardo Grey', value: '#5B6265' },
  { name: 'Liquid Silver', value: '#A8B0B4' },
];

const MIRROR_COLORS: ColorOption[] = [
  { name: 'Gloss Black', value: '#121212' },
  { name: 'Match Body', value: 'MATCH_BODY' },
  { name: 'Acid Accent', value: '#C8FF2E' },
  { name: 'Carbon Grey', value: '#2A2C2E' },
  { name: 'Monocerus White', value: '#F2F3F5' },
];

const ALL_WHEEL_DESIGNS: WheelDesign[] = [
  {
    id: 'aventador_t0a',
    name: 'Type A - Forged Sport',
    targetObject: 'Obj_Rim_T0A',
    vehicleId: 'aventador',
  },
  {
    id: 'aventador_t0b',
    name: 'Type B - Diamond Cut',
    targetObject: 'Obj_Rim_T0B',
    vehicleId: 'aventador',
  },
];

const WHEEL_COLORS: ColorOption[] = [
  { name: 'Gloss Black', value: '#0A0A0A' },
  { name: 'Gunmetal Grey', value: '#4C5457' },
  { name: 'Metallic Silver', value: '#D8DCE0' },
  { name: 'Satin Gold', value: '#C6A15B' },
  { name: 'Acid Accent', value: '#C8FF2E' },
];

const CALIPER_COLORS: ColorOption[] = [
  { name: 'Performance Red', value: '#990000' },
  { name: 'Acid Neon', value: '#C8FF2E' },
  { name: 'Racing Yellow', value: '#E9A435' },
  { name: 'Stealth Black', value: '#0A0A0A' },
  { name: 'Pure White', value: '#F1F7F7' },
  { name: 'Electric Cyan', value: '#00A3FF' },
];

type FinishType = 'gloss' | 'satin' | 'matte';

interface CameraPreset {
  name: string;
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  { name: '3/4 Studio', pos: [-27, 5, 10], target: [0, 3, 0] },
  { name: 'Front Detail', pos: [-24, 3.2, 0.5], target: [0, 2.5, 0] },
  { name: 'Side Profile', pos: [0, 3.6, 23], target: [0, 2.6, 0] },
  { name: 'Wheel Detail', pos: [-13, 2.2, 9.5], target: [-8.8, 1.8, 4.2] },
  { name: 'Rear Diffuser', pos: [24, 4.2, 0.5], target: [0, 2.8, 0] },
  { name: 'Aero Top', pos: [-2, 27, 4], target: [0, 2, 0] },
];

// Scale camera position back cleanly on portrait viewports so the full vehicle fits horizontally
function getResponsiveCameraPosition(
  preset: CameraPreset,
  width: number,
  height: number
): [number, number, number] {
  const aspect = Math.max(0.35, width / Math.max(1, height));
  if (aspect >= 1) {
    return preset.pos;
  }

  // Portrait factor: pulls camera back inversely with aspect ratio so hFOV frames the whole car
  const baseFactor = Math.min(2.35, Math.max(1.25, 1.08 / aspect));
  // Detail views (front/rear/wheel) need a gentler pull-back; side profile needs slightly more
  const isDetail =
    preset.name === 'Front Detail' ||
    preset.name === 'Rear Diffuser' ||
    preset.name === 'Wheel Detail';
  const factor = isDetail
    ? Math.min(1.65, baseFactor * 0.72)
    : preset.name === 'Side Profile'
    ? Math.min(2.75, baseFactor * 1.18)
    : baseFactor;

  const [tx, ty, tz] = preset.target;
  const dx = preset.pos[0] - tx;
  const dy = preset.pos[1] - ty;
  const dz = preset.pos[2] - tz;

  return [tx + dx * factor, ty + dy * Math.min(factor, 1.6), tz + dz * factor];
}

interface CarConfiguratorStudioProps {
  onBookSpec?: (specDetails: string) => void;
}

export default function CarConfiguratorStudio({ onBookSpec }: CarConfiguratorStudioProps) {
  const { settings } = useSiteSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Engine refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const vehicleContainerRef = useRef<THREE.Group | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Material cache refs
  const bodyMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const mirrorMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const wheelMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const caliperMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  // State
  const [currentVehicle, setCurrentVehicle] = useState<VehicleDefinition>(VEHICLE_CATALOG[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'body' | 'mirrors' | 'wheels' | 'calipers'>('body');
  const [bodyColor, setBodyColor] = useState<string>('#BF0012');
  const [mirrorColor, setMirrorColor] = useState<string>('#121212');
  const [mirrorMatchBody, setMirrorMatchBody] = useState<boolean>(false);
  const [selectedWheelDesign, setSelectedWheelDesign] = useState<string>('Obj_Rim_T0A');
  const [wheelColor, setWheelColor] = useState<string>('#0A0A0A');
  const [caliperColor, setCaliperColor] = useState<string>('#990000');
  const [paintFinish, setPaintFinish] = useState<FinishType>('gloss');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState<boolean>(false);

  // Close dropdown on click/tap outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Safely load vehicle model and replace previous model
  const loadVehicleModel = useCallback((vehicle: VehicleDefinition) => {
    if (!vehicleContainerRef.current) return;

    setIsLoaded(false);
    setLoadingProgress(15);
    setLoadError(null);

    // 1. COMPLETELY CLEAR vehicleContainerRef to prevent any overlapping
    while (vehicleContainerRef.current.children.length > 0) {
      const child = vehicleContainerRef.current.children[0];
      vehicleContainerRef.current.remove(child);
      child.traverse((c: any) => {
        if (c.geometry) c.geometry.dispose();
        if (c.material) {
          if (Array.isArray(c.material)) c.material.forEach((m: any) => m.dispose());
          else c.material.dispose();
        }
      });
    }

    bodyMaterialsRef.current = [];
    mirrorMaterialsRef.current = [];
    wheelMaterialsRef.current = [];
    caliperMaterialsRef.current = [];

    // 2. Load the GLB file (with Draco decoder support)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.load(
      vehicle.modelPath,
      (gltf) => {
        dracoLoader.dispose();
        const model = gltf.scene;

        // Auto-scale and orient model to match studio camera presets (front facing -X)
        model.rotation.y = vehicle.modelRotationY ?? 0;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());

        // Target length in studio world units
        const targetDim = vehicle.targetScale || 34.0;
        const maxDim = Math.max(size.x, size.z, 0.001);
        const scale = targetDim / maxDim;
        model.scale.setScalar(scale);

        // Recompute bounding box after scaling & rotation
        model.updateMatrixWorld(true);
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());

        // Center on X and Z, align bottom of wheels flush with stage floor (Y = 0)
        model.position.x = -scaledCenter.x;
        model.position.z = -scaledCenter.z;
        model.position.y = -scaledBox.min.y;

        // Traverse model meshes and bind materials with STRICT protection
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material as THREE.MeshStandardMaterial;

            if (mat && mat.name) {
              const matName = mat.name.toLowerCase();

              // 1. MIRROR GLASS PROTECTION
              // Never tint or overwrite mirror glass (Mt_Mirror, Mirror) with body or mirror paint
              const isMirrorGlass =
                matName === 'mt_mirror' ||
                matName === 'mirror' ||
                (mesh.name && mesh.name.toLowerCase().includes('mirror') && matName.includes('glass'));

              if (isMirrorGlass) {
                mat.color.set(0xffffff);
                mat.roughness = 0.03;
                mat.metalness = 0.98;
                mat.needsUpdate = true;
                return;
              }

              // 2. WINDOWS & LIGHT GLASS PROTECTION
              const isWindowGlass =
                [
                  'mt_windscreens',
                  'mt_glass_translucent',
                  'mt_turnlights',
                  'mt_light_emissive',
                  'windows',
                  'frost_glass',
                  'glass_light',
                  'light_frost',
                  'red_glass',
                  'color_glass',
                  'int_glass',
                  'd_glass',
                  'light_glass',
                ].includes(matName) || matName.includes('glass');

              if (isWindowGlass) {
                return;
              }

              // 3. TYRES PROTECTION
              // Never tint tyres when rim or caliper color changes
              const isTyre = ['mt_tyres', 'tire', 'tire_side', 'tire_thread'].includes(matName);
              if (isTyre) {
                mat.roughness = 0.82;
                mat.metalness = 0.05;
                mat.needsUpdate = true;
                return;
              }

              // 4. BRAKE ROTORS / DISCS PROTECTION
              // Never tint steel brake discs when caliper or rim color changes
              const isRotor = ['mt_metal_brushed', 'rotor', 'disk'].includes(matName);
              if (isRotor) {
                mat.color.set(0x8a9296);
                mat.roughness = 0.3;
                mat.metalness = 0.88;
                mat.needsUpdate = true;
                return;
              }

              // 5. CHECK BODY PAINT (Exact name matching)
              const isBodyMat = vehicle.bodyMaterialNames.some(
                (b) => matName === b.toLowerCase()
              );

              if (isBodyMat) {
                mat.color.set(bodyColor);
                if (paintFinish === 'gloss') {
                  mat.roughness = 0.15;
                  mat.metalness = 0.6;
                } else if (paintFinish === 'satin') {
                  mat.roughness = 0.38;
                  mat.metalness = 0.8;
                } else if (paintFinish === 'matte') {
                  mat.roughness = 0.68;
                  mat.metalness = 0.2;
                }
                mat.needsUpdate = true;
                if (!bodyMaterialsRef.current.includes(mat)) {
                  bodyMaterialsRef.current.push(mat);
                }
              }

              // 6. CHECK MIRRORS (Only if independently supported, e.g. Aventador's Mt_MirrorCover)
              if (
                vehicle.supportsMirrors &&
                vehicle.mirrorMaterialNames &&
                vehicle.mirrorMaterialNames.some((m) => matName === m.toLowerCase())
              ) {
                mat.color.set(mirrorMatchBody ? bodyColor : mirrorColor);
                if (paintFinish === 'gloss') {
                  mat.roughness = 0.15;
                  mat.metalness = 0.6;
                } else if (paintFinish === 'satin') {
                  mat.roughness = 0.38;
                  mat.metalness = 0.8;
                } else if (paintFinish === 'matte') {
                  mat.roughness = 0.68;
                  mat.metalness = 0.2;
                }
                mat.needsUpdate = true;
                if (!mirrorMaterialsRef.current.includes(mat)) {
                  mirrorMaterialsRef.current.push(mat);
                }
              }

              // 7. CHECK WHEELS / RIMS (Exact name matching)
              if (
                vehicle.supportsWheels &&
                vehicle.wheelMaterialNames &&
                vehicle.wheelMaterialNames.some((w) => matName === w.toLowerCase())
              ) {
                mat.color.set(wheelColor);
                mat.roughness = 0.2;
                mat.metalness = 0.85;
                mat.needsUpdate = true;
                if (!wheelMaterialsRef.current.includes(mat)) {
                  wheelMaterialsRef.current.push(mat);
                }
              }

              // 8. CHECK CALIPERS (Exact name matching)
              if (
                vehicle.supportsCalipers &&
                vehicle.caliperMaterialNames &&
                vehicle.caliperMaterialNames.some((c) => matName === c.toLowerCase())
              ) {
                mat.color.set(caliperColor);
                mat.roughness = 0.18;
                mat.metalness = 0.55;
                mat.needsUpdate = true;
                if (!caliperMaterialsRef.current.includes(mat)) {
                  caliperMaterialsRef.current.push(mat);
                }
              }

              // Ground shadow override
              if (mat.name === 'Mt_Shadow_Plane') {
                mesh.material = new THREE.MeshBasicMaterial({
                  color: 0xffffff,
                  map: mat.map,
                  transparent: true,
                });
              }
            }
          }

          // Initial wheel rim visibility for Aventador
          if (child.name.includes('Obj_Rim') && !child.name.includes('Obj_Rim_T0A')) {
            child.visible = false;
          }
        });

        // Add model to our dedicated vehicleContainer
        vehicleContainerRef.current?.add(model);
        setLoadingProgress(100);
        setTimeout(() => setIsLoaded(true), 300);
      },
      (xhr) => {
        if (xhr.total > 0) {
          const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
          setLoadingProgress(pct);
        }
      },
      (err) => {
        console.error('Error loading vehicle:', err);
        setLoadError(`Failed to load 3D vehicle model: ${vehicle.name}`);
        setIsLoaded(true);
      }
    );
  }, [bodyColor, paintFinish, mirrorMatchBody, mirrorColor, wheelColor, caliperColor]);

  // Initial Scene Setup
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let isDisposed = false;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || window.innerHeight;

    RectAreaLightUniformsLib.init();

    // 1. Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050505, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // 2. Scene (extended fog so portrait mobile distance never washes out the vehicle)
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, 90, 240);
    sceneRef.current = scene;

    // 3. Dedicated vehicleContainer to eliminate any possibility of duplicate cars
    const vehicleContainer = new THREE.Group();
    scene.add(vehicleContainer);
    vehicleContainerRef.current = vehicleContainer;

    // 4. Camera with responsive portrait FOV/distance & desktop View Offset
    const aspect = width / Math.max(1, height);
    const isPortrait = aspect < 1;
    const camera = new THREE.PerspectiveCamera(isPortrait ? 52 : 45, aspect, 0.1, 300);
    const initialPos = getResponsiveCameraPosition(CAMERA_PRESETS[0], width, height);
    camera.position.set(initialPos[0], initialPos[1], initialPos[2]);
    if (width >= 1024) {
      camera.setViewOffset(width, height, 180, 0, width, height);
    }
    camera.updateProjectionMatrix();
    cameraRef.current = camera;

    // 5. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 3, 0);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.65;
    controls.minDistance = 14;
    controls.maxDistance = isPortrait ? 90 : 48;
    controls.minPolarAngle = 0.75;
    controls.maxPolarAngle = 1.58;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;
    controlsRef.current = controls;

    // 6. Procedural Studio Environment Reflections (no external EXR download / 404)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 7. Studio Showroom Stage Model
    const stageDracoLoader = new DRACOLoader();
    stageDracoLoader.setDecoderPath('/draco/');
    const stageLoader = new GLTFLoader();
    stageLoader.setDRACOLoader(stageDracoLoader);
    stageLoader.load(
      '/configurator/stage/model.glb',
      (gltf) => {
        stageDracoLoader.dispose();
        if (isDisposed) return;
        const stage = gltf.scene;
        stage.scale.set(3, 3, 3);
        stage.position.set(0, 0, 0);

        stage.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat && mat.name === 'Mt_Ground_Plane') {
              mat.roughness = 0.22;
              mat.metalness = 0.05;
              mat.color.set(0xffffff); // Restores the clean white illuminated showroom base
              mat.needsUpdate = true;
            }
          }
        });
        scene.add(stage);
      },
      undefined,
      (err) => console.warn('Stage GLB failed to load', err)
    );

    // 8. Studio Automotive Studio Lighting Rig (Dual Softbox Area Lights + Spotlights)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    // Left Studio Softbox Area Light
    const leftLight = new THREE.RectAreaLight(0xffffff, 8, 14, 8);
    leftLight.position.set(0, 16, -18);
    leftLight.rotation.set(-135 * (Math.PI / 180), 0, -180 * (Math.PI / 180));
    scene.add(leftLight);

    // Right Studio Softbox Area Light
    const rightLight = new THREE.RectAreaLight(0xffffff, 8, 14, 8);
    rightLight.position.set(0, 16, 18);
    rightLight.rotation.set(-45 * (Math.PI / 180), 0, 0);
    scene.add(rightLight);

    const mainSpot = new THREE.SpotLight(0xffffff, 3.5);
    mainSpot.position.set(-15, 22, 15);
    mainSpot.angle = Math.PI / 3.5;
    mainSpot.penumbra = 0.7;
    scene.add(mainSpot);

    const rimSpot = new THREE.SpotLight(0xc8ff2e, 1.8);
    rimSpot.position.set(22, 14, -18);
    rimSpot.angle = Math.PI / 3;
    rimSpot.penumbra = 0.9;
    scene.add(rimSpot);

    const fillSpot = new THREE.SpotLight(0xd4e4f7, 2.5);
    fillSpot.position.set(18, 18, 18);
    fillSpot.angle = Math.PI / 3.5;
    fillSpot.penumbra = 0.7;
    scene.add(fillSpot);

    const softTopLight = new THREE.DirectionalLight(0xffffff, 1.6);
    softTopLight.position.set(0, 25, 0);
    scene.add(softTopLight);

    // 9. Load the initial car
    loadVehicleModel(VEHICLE_CATALOG[0]);

    // 10. Animation Loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 11. Responsive Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || window.innerHeight;
      const nextAspect = w / Math.max(1, h);
      const nextPortrait = nextAspect < 1;
      camera.aspect = nextAspect;
      camera.fov = nextPortrait ? 52 : 45;
      controls.maxDistance = nextPortrait ? 90 : 48;
      if (w >= 1024) {
        camera.setViewOffset(w, h, 180, 0, w, h);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      envRT.dispose();
      renderer.dispose();
      scene.clear();
    };
  }, []);

  // Handle vehicle switch
  const handleSelectVehicle = (vehicle: VehicleDefinition) => {
    setCurrentVehicle(vehicle);

    // Set default wheel design per car
    const defaultDesigns: Record<string, string> = {
      aventador: 'Obj_Rim_T0A',
    };
    setSelectedWheelDesign(defaultDesigns[vehicle.id] || 'default');

    // Reset active tab if selected tab isn't supported by this car
    if (activeTab === 'mirrors' && !vehicle.supportsMirrors) {
      setActiveTab('body');
    }
    if (activeTab === 'calipers' && !vehicle.supportsCalipers) {
      setActiveTab('body');
    }

    loadVehicleModel(vehicle);

    if (cameraRef.current && controlsRef.current) {
      applyCameraPreset(CAMERA_PRESETS[0]);
    }
  };

  // Update Body Color & Finish
  useEffect(() => {
    bodyMaterialsRef.current.forEach((mat) => {
      mat.color.set(bodyColor);
      if (paintFinish === 'gloss') {
        mat.roughness = 0.15;
        mat.metalness = 0.6;
      } else if (paintFinish === 'satin') {
        mat.roughness = 0.38;
        mat.metalness = 0.8;
      } else if (paintFinish === 'matte') {
        mat.roughness = 0.68;
        mat.metalness = 0.2;
      }
      mat.needsUpdate = true;
    });

    if (mirrorMatchBody && currentVehicle.supportsMirrors) {
      mirrorMaterialsRef.current.forEach((mat) => {
        mat.color.set(bodyColor);
        mat.needsUpdate = true;
      });
    }
  }, [bodyColor, paintFinish, mirrorMatchBody, currentVehicle]);

  // Update Mirror Color
  useEffect(() => {
    if (!currentVehicle.supportsMirrors) return;

    if (mirrorMatchBody) {
      mirrorMaterialsRef.current.forEach((mat) => {
        mat.color.set(bodyColor);
        mat.needsUpdate = true;
      });
    } else {
      mirrorMaterialsRef.current.forEach((mat) => {
        mat.color.set(mirrorColor);
        mat.needsUpdate = true;
      });
    }
  }, [mirrorColor, mirrorMatchBody, bodyColor, currentVehicle]);

  // Update Wheel Style & Color
  useEffect(() => {
    if (!currentVehicle.supportsWheels) return;

    if (currentVehicle.id === 'aventador') {
      if (vehicleContainerRef.current) {
        vehicleContainerRef.current.traverse((child) => {
          if (child.name.includes('Obj_Rim_T0A')) {
            child.visible = selectedWheelDesign === 'Obj_Rim_T0A';
          } else if (child.name.includes('Obj_Rim_T0B')) {
            child.visible = selectedWheelDesign === 'Obj_Rim_T0B';
          }
        });
      }
      wheelMaterialsRef.current.forEach((mat) => {
        mat.color.set(wheelColor);
        mat.roughness = 0.2;
        mat.metalness = 0.85;
        mat.needsUpdate = true;
      });
    }
  }, [wheelColor, selectedWheelDesign, currentVehicle]);

  // Update Caliper Color
  useEffect(() => {
    if (!currentVehicle.supportsCalipers) return;
    caliperMaterialsRef.current.forEach((mat) => {
      mat.color.set(caliperColor);
      mat.roughness = 0.18;
      mat.metalness = 0.55;
      mat.needsUpdate = true;
    });
  }, [caliperColor, currentVehicle]);

  // Update Auto-Rotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Smooth Camera Preset Transition (responsive distance on portrait mobile)
  const applyCameraPreset = useCallback((preset: CameraPreset) => {
    if (!cameraRef.current || !controlsRef.current) return;

    setAutoRotate(false);

    const w = containerRef.current?.clientWidth || window.innerWidth;
    const h = containerRef.current?.clientHeight || window.innerHeight;
    const [px, py, pz] = getResponsiveCameraPosition(preset, w, h);

    gsap.killTweensOf(cameraRef.current.position);
    gsap.killTweensOf(controlsRef.current.target);

    gsap.to(cameraRef.current.position, {
      x: px,
      y: py,
      z: pz,
      duration: 1.0,
      ease: 'power2.inOut',
      onUpdate: () => {
        cameraRef.current?.updateProjectionMatrix();
      },
    });

    gsap.to(controlsRef.current.target, {
      x: preset.target[0],
      y: preset.target[1],
      z: preset.target[2],
      duration: 1.0,
      ease: 'power2.inOut',
    });
  }, []);

  // Reset to Default Spec
  const handleReset = () => {
    setBodyColor('#BF0012');
    setMirrorColor('#121212');
    setMirrorMatchBody(false);
    setSelectedWheelDesign('Obj_Rim_T0A');
    setWheelColor('#0A0A0A');
    setCaliperColor('#990000');
    setPaintFinish('gloss');
    applyCameraPreset(CAMERA_PRESETS[0]);
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err.message);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Get current color display name
  const getBodyColorName = () => {
    const match = BODY_COLORS.find((c) => c.value.toLowerCase() === bodyColor.toLowerCase());
    return match ? match.name : 'Custom Hydro Spec';
  };

  const getMirrorColorName = () => {
    if (mirrorMatchBody) return 'Body Match';
    const match = MIRROR_COLORS.find((c) => c.value.toLowerCase() === mirrorColor.toLowerCase());
    return match ? match.name : 'Custom Accent';
  };

  const getWheelColorName = () => {
    const match = WHEEL_COLORS.find((c) => c.value.toLowerCase() === wheelColor.toLowerCase());
    return match ? match.name : 'Custom Finish';
  };

  const getCaliperColorName = () => {
    const match = CALIPER_COLORS.find((c) => c.value.toLowerCase() === caliperColor.toLowerCase());
    return match ? match.name : 'Custom Caliper';
  };

  const availableWheelDesigns = ALL_WHEEL_DESIGNS.filter(
    (d) => d.vehicleId === currentVehicle.id
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-void overflow-hidden flex flex-col select-none"
    >
      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing outline-none touch-none"
      />

      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-void/90 backdrop-blur-md">
          <div className="w-56 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm" />
              <span className="font-tech text-xs tracking-[0.2em] text-clinical uppercase font-semibold">
                Hydro Studio Detailing
              </span>
            </div>

            <p className="font-display text-sm font-bold text-clinical mb-3 text-center">
              {currentVehicle.name}
            </p>

            <div className="w-full h-1 bg-tech rounded-full overflow-hidden border border-clinical/10">
              <div
                className="h-full bg-acid transition-all duration-300 shadow-neon-sm"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <p className="font-tech text-xs tracking-[0.15em] text-acid mt-3 font-semibold">
              {loadingProgress}%
            </p>

            {loadError && (
              <p className="font-tech text-xs text-red-400 mt-4 px-3 py-1 bg-red-950/40 rounded border border-red-500/30">
                {loadError}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Top Studio HUD */}
      <div className="relative z-20 w-full px-3 sm:px-4 md:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 pointer-events-none shrink-0">
        {/* Left Side: Car Badge Dropdown + Studio Controls Bar */}
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto min-w-0 flex-1 lg:flex-initial">
          {/* Car Badge (Switcher dropdown only renders if more than 1 vehicle exists) */}
          <div className="relative min-w-0 flex-1 sm:flex-initial" ref={dropdownRef}>
            {VEHICLE_CATALOG.length > 1 ? (
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`group w-full sm:w-auto bg-void/85 hover:bg-void/95 backdrop-blur-xl border px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl flex items-center gap-2 sm:gap-3 shadow-2xl transition-all duration-300 text-left cursor-pointer min-w-0 ${
                  isDropdownOpen ? 'border-acid/80 shadow-neon-sm' : 'border-clinical/15 hover:border-acid/50'
                }`}
                title="Click to Switch Vehicle Model"
                aria-expanded={isDropdownOpen}
              >
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.15em] text-clinical group-hover:text-acid transition-colors truncate">
                      {currentVehicle.name.toUpperCase()}
                    </span>
                    <span className="hidden sm:inline-block text-[10px] font-tech text-acid uppercase px-1.5 py-0.5 rounded bg-acid/10 border border-acid/20 shrink-0">
                      {currentVehicle.category}
                    </span>
                  </div>
                  <p className="font-tech text-[10px] text-clinical/50 tracking-wider mt-0.5 truncate">
                    {currentVehicle.subtitle}
                  </p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-acid shrink-0 ml-1 transition-transform duration-300 ${
                    isDropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
                  }`}
                />
              </button>
            ) : (
              <div className="w-full sm:w-auto bg-void/85 backdrop-blur-xl border border-clinical/15 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl flex items-center gap-2 sm:gap-3 shadow-2xl min-w-0">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-acid animate-pulse shadow-neon-sm shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.15em] text-clinical truncate">
                      {currentVehicle.name.toUpperCase()}
                    </span>
                    <span className="hidden sm:inline-block text-[10px] font-tech text-acid uppercase px-1.5 py-0.5 rounded bg-acid/10 border border-acid/20 shrink-0">
                      {currentVehicle.category}
                    </span>
                  </div>
                  <p className="font-tech text-[10px] text-clinical/50 tracking-wider mt-0.5 truncate">
                    {currentVehicle.subtitle}
                  </p>
                </div>
              </div>
            )}

            {/* DROPDOWN MENU - only when multiple vehicles exist */}
            {VEHICLE_CATALOG.length > 1 && isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 z-50 flex flex-col gap-2 w-[min(340px,calc(100vw-1.5rem))] p-2 bg-void/95 backdrop-blur-2xl border border-clinical/20 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-3 py-1 text-[10px] font-tech tracking-wider text-clinical/40 uppercase">
                  Select Vehicle ({VEHICLE_CATALOG.length} Models)
                </div>
                {VEHICLE_CATALOG.map((vehicle) => {
                  const isCurrent = currentVehicle.id === vehicle.id;
                  return (
                    <button
                      key={vehicle.id}
                      onClick={() => {
                        handleSelectVehicle(vehicle);
                        setIsDropdownOpen(false);
                      }}
                      className={`group w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'border-acid/80 bg-acid/10 shadow-neon-sm'
                          : 'border-clinical/10 bg-tech/30 hover:border-acid/50 hover:bg-tech/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            isCurrent
                              ? 'bg-acid shadow-neon-sm animate-pulse'
                              : 'bg-clinical/30 group-hover:bg-acid/60'
                          }`}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-display text-xs font-bold tracking-[0.15em] transition-colors ${
                                isCurrent ? 'text-acid' : 'text-clinical group-hover:text-acid'
                              }`}
                            >
                              {vehicle.name.toUpperCase()}
                            </span>
                            <span className="text-[9px] font-tech text-acid uppercase px-1.5 py-0.5 rounded bg-acid/10 border border-acid/20">
                              {vehicle.category}
                            </span>
                          </div>
                          <p className="font-tech text-[10px] text-clinical/50 tracking-wider mt-0.5">
                            {vehicle.subtitle}
                          </p>
                        </div>
                      </div>
                      {isCurrent ? (
                        <Check className="w-4 h-4 text-acid shrink-0 ml-2" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-clinical/30 group-hover:text-acid group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Studio Utilities Bar (Docked beside Car Badge so it NEVER hides behind panel) */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-void/85 backdrop-blur-xl border border-clinical/15 rounded-xl shadow-lg">
            {/* Auto Rotate Toggle */}
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-tech tracking-wider uppercase flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
                autoRotate
                  ? 'border-acid/60 bg-acid/15 text-acid shadow-neon-sm'
                  : 'border-transparent text-clinical/60 hover:text-clinical hover:bg-clinical/5'
              }`}
              title="Toggle Auto Rotation"
            >
              <Compass className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              <span className="hidden lg:inline">Orbit</span>
            </button>

            {/* Reset View & Spec */}
            <button
              onClick={handleReset}
              className="px-2.5 py-1.5 rounded-lg border border-transparent text-clinical/60 hover:text-clinical hover:bg-clinical/5 text-xs font-tech tracking-wider uppercase flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
              title="Reset to Factory Spec"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Reset</span>
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg border border-transparent text-clinical/60 hover:text-clinical hover:bg-clinical/5 text-xs transition-all duration-300 cursor-pointer"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Customize Toggle */}
        <div className="lg:hidden pointer-events-auto flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsMobilePanelOpen(!isMobilePanelOpen)}
            aria-expanded={isMobilePanelOpen}
            aria-label={isMobilePanelOpen ? 'Close customization panel' : 'Open customization panel'}
            className="px-2.5 sm:px-3 py-2 rounded-xl border border-acid/50 bg-void/90 text-acid text-[11px] sm:text-xs font-tech tracking-wider uppercase flex items-center gap-1.5 backdrop-blur-xl shadow-neon-sm cursor-pointer whitespace-nowrap"
          >
            <Sliders className="w-3.5 h-3.5 shrink-0" />
            <span>Customize</span>
          </button>
        </div>
      </div>

      {/* Main Studio Viewport (Center) */}
      <div className="flex-1 relative pointer-events-none">
        {/* Mobile-Only Quick Studio Utilities (Orbit / Reset / Fullscreen) */}
        {!isMobilePanelOpen && (
          <div className="sm:hidden absolute top-2 right-3 z-10 pointer-events-auto flex flex-col gap-1.5 p-1 bg-void/85 backdrop-blur-xl border border-clinical/15 rounded-xl shadow-lg">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              aria-label="Toggle auto rotation"
              className={`p-2 rounded-lg border transition-all duration-300 cursor-pointer ${
                autoRotate
                  ? 'border-acid/60 bg-acid/15 text-acid'
                  : 'border-transparent text-clinical/60 hover:text-clinical'
              }`}
            >
              <Compass className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleReset}
              aria-label="Reset view and specification"
              className="p-2 rounded-lg border border-transparent text-clinical/60 hover:text-clinical transition-all duration-300 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 rounded-lg border border-transparent text-clinical/60 hover:text-clinical transition-all duration-300 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        )}

        {/* Camera Angles Bar (Bottom-Left; hidden on mobile while customization sheet is open) */}
        <div
          className={`absolute bottom-4 sm:bottom-6 left-3 right-3 sm:left-6 sm:right-auto md:left-12 z-10 pointer-events-auto flex items-center gap-1.5 p-1.5 bg-void/85 backdrop-blur-xl border border-clinical/15 rounded-xl shadow-2xl overflow-x-auto scrollbar-none sm:max-w-[calc(100vw-3rem)] transition-opacity duration-200 ${
            isMobilePanelOpen ? 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto' : 'opacity-100'
          }`}
        >
          <div className="px-2 py-1 flex items-center gap-1.5 text-clinical/40 border-r border-clinical/10 mr-1 shrink-0">
            <Camera className="w-3 h-3 text-acid" />
            <span className="font-tech text-[10px] uppercase tracking-wider hidden sm:inline">Angles</span>
          </div>
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyCameraPreset(preset)}
              className="px-2.5 py-1.5 rounded-lg font-tech text-[11px] sm:text-xs tracking-wider text-clinical/70 hover:text-acid hover:bg-tech/60 transition-all duration-300 whitespace-nowrap shrink-0"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Studio Specs Pill (Bottom Center-Left) */}
        <div className="hidden lg:flex absolute bottom-20 left-12 z-10 items-center gap-3 px-4 py-2 bg-void/60 backdrop-blur-md border border-clinical/10 rounded-lg pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: bodyColor }} />
            <span className="font-tech text-xs text-clinical/70 uppercase">
              {paintFinish} / {getBodyColorName()}
            </span>
          </div>
          <span className="text-clinical/20">|</span>
          <span className="font-tech text-xs text-clinical/50 uppercase">
            Rims: {getWheelColorName()}
          </span>
          {currentVehicle.supportsCalipers && (
            <>
              <span className="text-clinical/20">|</span>
              <span className="font-tech text-xs text-clinical/50 uppercase">
                Calipers: {getCaliperColorName()}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Customization Panel: Bottom sheet inside <main> on mobile/tablet; floating right panel on desktop */}
      <div
        className={`absolute inset-x-2 bottom-2 lg:inset-x-auto lg:bottom-auto lg:top-3 lg:right-6 z-30 w-auto lg:w-[23rem] max-h-[58dvh] sm:max-h-[55dvh] lg:max-h-[calc(100%-1.5rem)] bg-void/95 lg:bg-void/85 backdrop-blur-2xl border border-clinical/15 rounded-2xl shadow-2xl p-3.5 sm:p-4 transition-all duration-300 flex flex-col ${
          isMobilePanelOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-[calc(100%+1rem)] lg:translate-y-0 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto'
        }`}
      >
        {/* Mobile grab handle */}
        <div className="lg:hidden w-10 h-1 rounded-full bg-clinical/20 mx-auto mb-2 shrink-0" aria-hidden="true" />
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-2 border-b border-clinical/10 shrink-0">
          <div className="min-w-0 pr-2">
            <h3 className="font-display text-xs sm:text-sm font-bold text-clinical tracking-wider uppercase truncate">
              Hydro Specification Studio
            </h3>
            <p className="font-tech text-[10px] text-clinical/50 tracking-wider truncate">
              Bespoke Ceramic Coating &amp; Paint Detailing
            </p>
          </div>
          <button
            onClick={() => setIsMobilePanelOpen(false)}
            aria-label="Close customization panel"
            className="lg:hidden p-2 rounded-lg text-clinical/70 hover:text-acid hover:bg-clinical/10 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-tech/40 rounded-xl my-2 border border-clinical/10 shrink-0">
          <button
            onClick={() => setActiveTab('body')}
            className={`py-1.5 px-1 rounded-lg font-tech text-[10px] sm:text-[11px] tracking-wider uppercase flex flex-col sm:flex-row items-center justify-center gap-1 transition-all duration-300 ${
              activeTab === 'body'
                ? 'bg-acid text-void font-bold shadow-neon-sm'
                : 'text-clinical/60 hover:text-clinical hover:bg-clinical/5'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="truncate">Body</span>
          </button>

          <button
            onClick={() => setActiveTab('mirrors')}
            disabled={!currentVehicle.supportsMirrors}
            className={`py-1.5 px-1 rounded-lg font-tech text-[10px] sm:text-[11px] tracking-wider uppercase flex flex-col sm:flex-row items-center justify-center gap-1 transition-all duration-300 ${
              activeTab === 'mirrors'
                ? 'bg-acid text-void font-bold shadow-neon-sm'
                : currentVehicle.supportsMirrors
                ? 'text-clinical/60 hover:text-clinical hover:bg-clinical/5'
                : 'text-clinical/20 cursor-not-allowed opacity-50'
            }`}
            title={!currentVehicle.supportsMirrors ? 'Mirrors styled with body paint' : ''}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="truncate">Mirrors</span>
          </button>

          <button
            onClick={() => setActiveTab('wheels')}
            disabled={!currentVehicle.supportsWheels}
            className={`py-1.5 px-1 rounded-lg font-tech text-[10px] sm:text-[11px] tracking-wider uppercase flex flex-col sm:flex-row items-center justify-center gap-1 transition-all duration-300 ${
              activeTab === 'wheels'
                ? 'bg-acid text-void font-bold shadow-neon-sm'
                : currentVehicle.supportsWheels
                ? 'text-clinical/60 hover:text-clinical hover:bg-clinical/5'
                : 'text-clinical/20 cursor-not-allowed opacity-50'
            }`}
          >
            <Disc className="w-3.5 h-3.5" />
            <span className="truncate">Wheels</span>
          </button>

          <button
            onClick={() => setActiveTab('calipers')}
            disabled={!currentVehicle.supportsCalipers}
            className={`py-1.5 px-1 rounded-lg font-tech text-[10px] sm:text-[11px] tracking-wider uppercase flex flex-col sm:flex-row items-center justify-center gap-1 transition-all duration-300 ${
              activeTab === 'calipers'
                ? 'bg-acid text-void font-bold shadow-neon-sm'
                : currentVehicle.supportsCalipers
                ? 'text-clinical/60 hover:text-clinical hover:bg-clinical/5'
                : 'text-clinical/20 cursor-not-allowed opacity-50'
            }`}
            title={!currentVehicle.supportsCalipers ? 'Calipers not separated in this model' : ''}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="truncate">Calipers</span>
          </button>
        </div>

        {/* Active Tab Configuration Panel (Scrollable inside, pinned footer) */}
        <div className="flex-1 overflow-y-auto min-h-0 pr-1 space-y-2.5 custom-scrollbar">
          {/* TAB 1: BODY PAINT */}
          {activeTab === 'body' && (
            <div className="space-y-2">
              {/* Finish Treatment */}
              <div className="space-y-1">
                <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase block">
                  Paint Finish Treatment:
                </span>
                <div className="grid grid-cols-3 gap-1 p-0.5 bg-tech/50 rounded-lg border border-clinical/10">
                  {(['gloss', 'satin', 'matte'] as FinishType[]).map((finish) => (
                    <button
                      key={finish}
                      onClick={() => setPaintFinish(finish)}
                      className={`py-1 rounded text-[11px] font-tech tracking-wider uppercase transition-all duration-300 ${
                        paintFinish === finish
                          ? 'bg-acid/20 text-acid border border-acid/40 font-semibold shadow-neon-sm'
                          : 'text-clinical/60 hover:text-clinical'
                      }`}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>

              {/* Palette Grid */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase">
                    Ceramic Color Palette:
                  </span>
                  <span className="font-tech text-[11px] text-acid font-semibold">
                    {getBodyColorName()}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {BODY_COLORS.map((color) => {
                    const isSelected = bodyColor.toLowerCase() === color.value.toLowerCase();
                    return (
                      <button
                        key={color.name}
                        onClick={() => setBodyColor(color.value)}
                        className={`group p-1.5 rounded-lg border text-left transition-all duration-300 ${
                          isSelected
                            ? 'border-acid bg-tech/90 shadow-neon-sm'
                            : 'border-clinical/10 bg-tech/30 hover:border-clinical/30'
                        }`}
                      >
                        <div
                          className="w-full h-6 rounded mb-1 border border-white/10 shadow-inner group-hover:scale-105 transition-transform"
                          style={{ backgroundColor: color.value }}
                        />
                        <span
                          className={`font-tech text-[10px] tracking-wide block truncate ${
                            isSelected ? 'text-acid font-semibold' : 'text-clinical/70'
                          }`}
                        >
                          {color.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Hex Picker */}
              <div className="pt-1 border-t border-clinical/10">
                <label className="flex items-center justify-between p-1.5 rounded-lg bg-tech/30 border border-clinical/10 hover:border-clinical/20 cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={bodyColor}
                      onChange={(e) => setBodyColor(e.target.value)}
                      className="w-5 h-5 rounded-full cursor-pointer bg-transparent border-0 p-0"
                    />
                    <span className="font-tech text-[10px] text-clinical/80 tracking-wide uppercase">
                      Custom Color Palette
                    </span>
                  </div>
                  <span className="font-tech text-[10px] text-acid font-mono">{bodyColor.toUpperCase()}</span>
                </label>
              </div>
            </div>
          )}

          {/* TAB 2: MIRRORS */}
          {activeTab === 'mirrors' && currentVehicle.supportsMirrors && (
            <div className="space-y-2">
              {/* Match Body Toggle */}
              <label className="flex items-center justify-between p-2 rounded-lg bg-tech/40 border border-clinical/10 cursor-pointer hover:border-acid/40 transition-colors">
                <div>
                  <span className="font-tech text-xs text-clinical font-semibold block">
                    Match Body Finish
                  </span>
                  <span className="font-tech text-[10px] text-clinical/50 block">
                    Paint side mirror caps in matching body ceramic
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={mirrorMatchBody}
                  onChange={(e) => setMirrorMatchBody(e.target.checked)}
                  className="w-4 h-4 accent-acid cursor-pointer"
                />
              </label>

              {/* Mirror Colors */}
              {!mirrorMatchBody && (
                <div className="space-y-1.5">
                  <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase block">
                    Mirror Accent Palette:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {MIRROR_COLORS.filter((c) => c.value !== 'MATCH_BODY').map((color) => {
                      const isSelected = mirrorColor.toLowerCase() === color.value.toLowerCase();
                      return (
                        <button
                          key={color.name}
                          onClick={() => setMirrorColor(color.value)}
                          className={`flex items-center gap-2 p-1.5 rounded-lg border text-left transition-all duration-300 ${
                            isSelected
                              ? 'border-acid bg-tech/90 shadow-neon-sm'
                              : 'border-clinical/10 bg-tech/30 hover:border-clinical/30'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0 shadow-inner"
                            style={{ backgroundColor: color.value }}
                          />
                          <span
                            className={`font-tech text-[11px] tracking-wide truncate ${
                              isSelected ? 'text-acid font-semibold' : 'text-clinical/70'
                            }`}
                          >
                            {color.name}
                          </span>
                          {isSelected && <Check className="w-3 h-3 text-acid ml-auto shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <label className="flex items-center justify-between p-1.5 rounded-lg bg-tech/30 border border-clinical/10 cursor-pointer mt-1.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={mirrorColor}
                        onChange={(e) => setMirrorColor(e.target.value)}
                        className="w-5 h-5 rounded-full cursor-pointer bg-transparent border-0 p-0"
                      />
                      <span className="font-tech text-[10px] text-clinical/80 tracking-wide uppercase">
                        Custom Hex
                      </span>
                    </div>
                    <span className="font-tech text-[10px] text-acid font-mono">{mirrorColor.toUpperCase()}</span>
                  </label>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WHEELS */}
          {activeTab === 'wheels' && currentVehicle.supportsWheels && (
            <div className="space-y-2">
              {/* Wheel Rim Style for current vehicle */}
              {availableWheelDesigns.length > 0 && (
                <div className="space-y-1">
                  <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase block">
                    Wheel Rim Style:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {availableWheelDesigns.map((design) => {
                      const isSelected = selectedWheelDesign === design.targetObject;
                      const thumbUrl = settings?.wheelThumbnails?.find(
                        (w) => w.targetObject === design.targetObject
                      )?.thumbUrl;
                      return (
                        <button
                          key={design.id}
                          onClick={() => {
                            setSelectedWheelDesign(design.targetObject);
                            applyCameraPreset(CAMERA_PRESETS[3]);
                          }}
                          className={`flex flex-col items-center p-1.5 rounded-lg border text-center transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? 'border-acid bg-tech/90 shadow-neon-sm'
                              : 'border-clinical/10 bg-tech/30 hover:border-clinical/30'
                          }`}
                        >
                          {thumbUrl ? (
                            <img
                              src={thumbUrl}
                              alt={design.name}
                              className="w-11 h-11 object-contain rounded-md bg-black/40 p-1 mb-1 border border-clinical/10"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-md bg-black/40 p-1 mb-1 border border-clinical/10 flex items-center justify-center">
                              <Disc className="w-5 h-5 text-acid/60" />
                            </div>
                          )}
                          <span
                            className={`font-tech text-[10px] tracking-wide block truncate w-full ${
                              isSelected ? 'text-acid font-semibold' : 'text-clinical/80'
                            }`}
                          >
                            {design.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Wheel Color */}
              <div className="space-y-1 pt-1.5 border-t border-clinical/10">
                <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase block">
                  Alloy / Rim Finish:
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {WHEEL_COLORS.map((color) => {
                    const isSelected = wheelColor.toLowerCase() === color.value.toLowerCase();
                    return (
                      <button
                        key={color.name}
                        onClick={() => setWheelColor(color.value)}
                        className={`flex items-center gap-2 p-1.5 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'border-acid bg-tech/90 shadow-neon-sm'
                            : 'border-clinical/10 bg-tech/30 hover:border-clinical/30'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0 shadow-inner"
                          style={{ backgroundColor: color.value }}
                        />
                        <span
                          className={`font-tech text-[11px] tracking-wide truncate ${
                            isSelected ? 'text-acid font-semibold' : 'text-clinical/70'
                          }`}
                        >
                          {color.name}
                        </span>
                        {isSelected && <Check className="w-3 h-3 text-acid ml-auto shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CALIPERS */}
          {activeTab === 'calipers' && currentVehicle.supportsCalipers && (
            <div className="space-y-1.5">
              <span className="font-tech text-[10px] tracking-wider text-clinical/50 uppercase block">
                Brake Caliper Paint:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {CALIPER_COLORS.map((color) => {
                  const isSelected = caliperColor.toLowerCase() === color.value.toLowerCase();
                  return (
                    <button
                      key={color.name}
                      onClick={() => {
                        setCaliperColor(color.value);
                        applyCameraPreset(CAMERA_PRESETS[3]);
                      }}
                      className={`flex items-center gap-2 p-1.5 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'border-acid bg-tech/90 shadow-neon-sm'
                          : 'border-clinical/10 bg-tech/30 hover:border-clinical/30'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0 shadow-inner"
                        style={{ backgroundColor: color.value }}
                      />
                      <span
                        className={`font-tech text-[11px] tracking-wide truncate ${
                          isSelected ? 'text-acid font-semibold' : 'text-clinical/70'
                        }`}
                      >
                        {color.name}
                      </span>
                      {isSelected && <Check className="w-3 h-3 text-acid ml-auto shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Panel Footer: Book This Build CTA (Always visible & pinned) */}
        <div className="pt-2.5 mt-2 border-t border-clinical/10 space-y-1.5 shrink-0">
          <button
            onClick={() => {
              const spec = `${currentVehicle.name} | Body: ${paintFinish} ${getBodyColorName()} | Wheels: ${getWheelColorName()} ${
                currentVehicle.supportsCalipers ? `| Calipers: ${getCaliperColorName()}` : ''
              } ${currentVehicle.supportsMirrors ? `| Mirrors: ${getMirrorColorName()}` : ''}`;
              if (onBookSpec) {
                onBookSpec(spec);
              } else {
                alert(`Selected Specification:\n\n${spec}\n\nOur team will prep this studio build.`);
              }
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-acid text-void font-display text-xs font-bold tracking-[0.15em] uppercase hover:bg-acid/90 transition-all shadow-neon flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Book Detailing Spec</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
