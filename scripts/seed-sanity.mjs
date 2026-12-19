import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const rootDir = process.cwd();
loadEnvFile(path.join(rootDir, '.env.local'));
loadEnvFile(path.join(rootDir, '.env'));

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === 'your_sanity_project_id' || projectId === 'dummy-project-id') {
  console.error('Error: NEXT_PUBLIC_SANITY_PROJECT_ID is missing in .env.local');
  process.exit(1);
}

if (!token) {
  console.error('Error: SANITY_API_WRITE_TOKEN is missing in .env.local (Editor/Admin token required to upload assets)');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const uploadedCache = new Map();

const assetsBaseDir = process.env.SEED_ASSETS_DIR
  ? path.resolve(process.env.SEED_ASSETS_DIR)
  : rootDir;

function stripUndefined(obj) {
  if (Array.isArray(obj)) {
    return obj.map(stripUndefined).filter((v) => v !== undefined);
  }
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      const cleaned = stripUndefined(v);
      if (cleaned !== undefined) out[k] = cleaned;
    }
    return out;
  }
  return obj;
}

async function uploadAsset(relativePath, kind = 'image') {
  const absPath = path.join(assetsBaseDir, relativePath);
  if (!fs.existsSync(absPath)) {
    const altPath = path.join(assetsBaseDir, path.basename(relativePath));
    if (!fs.existsSync(altPath)) {
      console.log(`Skipping missing local ${kind}: ${relativePath} (upload via /studio)`);
      return undefined;
    }
    return uploadResolvedAsset(altPath, relativePath, kind);
  }
  return uploadResolvedAsset(absPath, relativePath, kind);
}

async function uploadResolvedAsset(absPath, cacheId, kind) {
  const cacheKey = `${kind}:${cacheId}`;
  if (uploadedCache.has(cacheKey)) {
    return uploadedCache.get(cacheKey);
  }
  const filename = path.basename(absPath);
  const stream = fs.createReadStream(absPath);
  console.log(`Uploading ${kind}: ${cacheId}...`);
  const asset = await client.assets.upload(kind, stream, { filename });
  const ref = {
    _type: kind === 'image' ? 'image' : 'file',
    asset: {
      _type: 'reference',
      _ref: asset._id,
    },
  };
  uploadedCache.set(cacheKey, ref);
  return ref;
}

async function run() {
  console.log(`Seeding Sanity project ${projectId} (${dataset})...`);

  // 1. Upload core Site Settings & Brand assets
  const brandLogo = await uploadAsset('public/images/logo.png', 'image');
  const brandLogoSvg = await uploadAsset('public/images/logo.svg', 'file');
  const workshopPortrait = await uploadAsset('public/images/workshop-portrait.jpg', 'image');
  const workshopLandscape = await uploadAsset('public/images/workshop-landscape.jpg', 'image');
  const studioFacility = await uploadAsset('public/images/studio.jpg', 'image');
  const beforePaint = await uploadAsset('public/images/before-paint.jpg', 'image');
  const afterPaint = await uploadAsset('public/images/after-paint.jpg', 'image');
  const tyre0A = await uploadAsset('public/configurator/aventador/Render_Tyre_0A.png', 'image');
  const tyre0B = await uploadAsset('public/configurator/aventador/Render_Tyre_0B.png', 'image');

  // Optional hero video if present locally in public/videos/hero.mp4
  let heroBackgroundVideo;
  if (fs.existsSync(path.join(rootDir, 'public/videos/hero.mp4'))) {
    heroBackgroundVideo = await uploadAsset('public/videos/hero.mp4', 'file');
  }

  const wheelThumbnails = [
    ...(tyre0A ? [{ _key: 'aventador_t0a', targetObject: 'Obj_Rim_T0A', label: 'Type A - Forged Sport', thumbnail: tyre0A }] : []),
    ...(tyre0B ? [{ _key: 'aventador_t0b', targetObject: 'Obj_Rim_T0B', label: 'Type B - Diamond Cut', thumbnail: tyre0B }] : []),
    ...(tyre0B ? [{ _key: 'camry_duo', targetObject: 'camry_duo', label: 'Type A - Duo-Machined Sport', thumbnail: tyre0B }] : []),
    ...(tyre0A ? [{ _key: 'camry_stealth', targetObject: 'camry_stealth', label: 'Type B - Shadow Monoblock', thumbnail: tyre0A }] : []),
    ...(tyre0A ? [{ _key: 'fortuner_alloy', targetObject: 'fortuner_alloy', label: 'Type A - Machined Alloy', thumbnail: tyre0A }] : []),
    ...(tyre0B ? [{ _key: 'fortuner_satin', targetObject: 'fortuner_satin', label: 'Type B - Offroad Satin', thumbnail: tyre0B }] : []),
  ];

  await client.createOrReplace(stripUndefined({
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteTitle: 'HYDRO CONCEPT',
    tagline: 'WE MAKE IT SHINE',
    brandLogo,
    brandLogoSvg,
    ...(heroBackgroundVideo ? { heroBackgroundVideo } : {}),
    workshopPortraitImage: workshopPortrait,
    workshopLandscapeImage: workshopLandscape,
    studioFacilityImage: studioFacility,
    beforeAfterService: 'Paint Correction',
    beforeAfterStages: '12-Step Process',
    beforeImage: beforePaint,
    afterImage: afterPaint,
    ...(wheelThumbnails.length > 0 ? { wheelThumbnails } : {}),
  }));

  // 2. Upload service images & seed services
  const imgHydro = await uploadAsset('public/images/service-hydro.jpg', 'image');
  const imgCeramic = await uploadAsset('public/images/service-ceramic.jpg', 'image');
  const imgPaint = await uploadAsset('public/images/service-paint.jpg', 'image');
  const imgAlloy = await uploadAsset('public/images/service-alloy.jpg', 'image');
  const imgDetailing = await uploadAsset('public/images/service-detailing.jpg', 'image');
  const imgBike = await uploadAsset('public/images/service-bike.jpg', 'image');
  const imgHelmet = await uploadAsset('public/images/service-helmet.jpg', 'image');

  const services = [
    {
      _id: 'service-hydro-dipping',
      name: 'Precision Hydro Dipping',
      shortTitle: 'Hydro Dipping',
      slug: { _type: 'slug', current: 'hydro-dipping' },
      code: 'SYS.01',
      order: 1,
      category: 'Aesthetic Customization',
      tagline: 'Immersion Water Transfer Printing with Automotive Clear Shielding',
      shortDescription: 'Water transfer printing for intricate patterns on any surface',
      heroImage: imgHydro,
      specs: [
        { _key: 's1', label: 'Film Substrate', value: 'Polyvinyl Alcohol (PVA)' },
        { _key: 's2', label: 'Clearcoat Protection', value: 'High-Solid 2K Urethane' },
        { _key: 's3', label: 'Thermal Resistance', value: 'Up to 300°F (Engine Rated)' },
        { _key: 's4', label: 'Curing Time', value: '24 Hours Infrared' },
      ],
      features: [
        'Authentic Twill Weave & Forged Carbon patterns with 3D depth',
        'Flawless wrap on complex 3D contours (intakes, mirrors, spoilers, engine covers)',
        'Sealed beneath multiple layers of UV-inhibiting automotive high-gloss or satin clearcoat',
        'Resistant to gasoline, high engine bay temperatures, salt, and degreasers',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Component Prep', desc: 'Substrate scuffing, degreasing, and application of specialized adhesion promoter primer.' },
        { _key: 'p2', step: '02', title: 'Base Color Calibration', desc: 'Application of formulated basecoat color that dictates pattern depth and contrast.' },
        { _key: 'p3', step: '03', title: 'Hydraulic Immersion', desc: 'Floating PVA film activated chemically and dipped at precise angles and controlled speeds.' },
        { _key: 'p4', step: '04', title: '2K Clearcoat & Bake', desc: 'Multi-stage spray booth clearcoating followed by baking and mirror-finish wet sanding.' },
      ],
      recommendedVehicles: 'Supercars, Track Builds, Sports Sedans, Custom Motorcycles, Helmets',
      showOnHome: true,
      showOnServicesPage: true,
    },
    {
      _id: 'service-ceramic-coating',
      name: 'Graphene & 9H Ceramic Matrix',
      shortTitle: 'Ceramic Coating',
      slug: { _type: 'slug', current: 'ceramic-coating' },
      code: 'SYS.02',
      order: 2,
      category: 'Surface Shielding',
      tagline: 'Extreme Hydrophobic Barrier with Deep Glass Reflection',
      shortDescription: 'Nano-ceramic protection with 9H hardness rating',
      heroImage: imgCeramic,
      specs: [
        { _key: 's1', label: 'Hardness Rating', value: 'Certified 9H Pencil Hardness' },
        { _key: 's2', label: 'Contact Angle', value: '115° Super Hydrophobic' },
        { _key: 's3', label: 'Thickness', value: '3 - 5 Microns per layer' },
        { _key: 's4', label: 'Durability', value: '3 to 5 Years Warranty' },
      ],
      features: [
        'Chemical resistance against bird droppings, tree sap, industrial fallout, and road acid (pH 2 - pH 13)',
        'Intense candy-gloss optical clarity amplifying metallic flake and pearl depth',
        'Self-cleaning hydrophobic properties reducing wash frequency by over 70%',
        'Graphene heat dissipation preventing water-spot etching under harsh direct sun',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Decontamination', desc: 'pH-neutral snow foam wash, iron deposit chemical dissolve, and clay bar treatment.' },
        { _key: 'p2', step: '02', title: 'Paint Correction', desc: '2 to 3 stage rotary compounding removing swirls, light scratches, and oxidation.' },
        { _key: 'p3', step: '03', title: 'IPA Surface Prep', desc: 'Pure isopropanol wipe-down stripping residual polishing oils for permanent covalent bonding.' },
        { _key: 'p4', step: '04', title: 'Infrared Curing', desc: 'Hand application of nano-ceramic/graphene formula followed by short-wave IR baking.' },
      ],
      recommendedVehicles: 'All luxury, exotic, and daily driver vehicles seeking maximum gloss retention.',
      showOnHome: true,
      showOnServicesPage: true,
    },
    {
      _id: 'service-ppf',
      name: 'Self-Healing Paint Protection Film (PPF)',
      shortTitle: 'Paint Protection',
      slug: { _type: 'slug', current: 'ppf' },
      code: 'SYS.03',
      order: 3,
      category: 'Impact Armor',
      tagline: 'Optically Clear & Stealth Matte Aliphatic Polyurethane Armor',
      shortDescription: 'Self-healing PPF for ultimate paint preservation',
      heroImage: imgPaint,
      specs: [
        { _key: 's1', label: 'Film Thickness', value: '8.5 Mil (215 Microns)' },
        { _key: 's2', label: 'Tensile Strength', value: '32 MPa Impact Resistance' },
        { _key: 's3', label: 'Healing Mechanism', value: 'Heat Activated (Sun / Warm Water)' },
        { _key: 's4', label: 'UV Rejection', value: '99% Fade Prevention' },
      ],
      features: [
        'True elastomeric self-healing polymer—swirls and light wash scratches vanish under heat',
        'High-impact barrier defending against gravel chips, highway debris, and door dings',
        'Available in Ultra Gloss (invisible defense) or Stealth Satin (factory matte conversion)',
        'Precision digital plot cutting ensuring wrapped edges with no razor blades touching original paint',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Paint Perfection', desc: 'Pre-install paint correction ensuring zero defects trapped beneath the film.' },
        { _key: 'p2', step: '02', title: 'Digital Plot Cut', desc: 'Vehicle CAD templates plotted specifically to wrap around panel edges and badges.' },
        { _key: 'p3', step: '03', title: 'Cleanroom Install', desc: 'Slip solution application in our climate-controlled, dust-filtered clean bay.' },
        { _key: 'p4', step: '04', title: 'Post-Heating & QC', desc: 'Edge tucking, corner sealing with digital heat guns, and 24-hour cure inspection.' },
      ],
      recommendedVehicles: 'High-speed highway commuters, brand new exotic purchases, and trackday vehicles.',
      showOnHome: true,
      showOnServicesPage: true,
    },
    {
      _id: 'service-alloy-caliper',
      name: 'Alloy Wheel & Caliper Refinish',
      shortTitle: 'Alloy Restoration',
      slug: { _type: 'slug', current: 'alloy-caliper' },
      code: 'SYS.04',
      order: 4,
      category: 'Running Gear',
      tagline: 'Electrostatic Powder Coating, Diamond Cutting & Ceramic Bake',
      shortDescription: 'Complete wheel refurbishment and powder coating',
      heroImage: imgAlloy,
      specs: [
        { _key: 's1', label: 'Caliper Coating', value: '1200°F Thermal Ceramic' },
        { _key: 's2', label: 'Powder Cure', value: '400°F Oven Baked Polymer' },
        { _key: 's3', label: 'CNC Profiling', value: 'Diamond Turned CNC Lathe' },
        { _key: 's4', label: 'Wheel Ceramic', value: 'Stains & Brake Dust Repellent' },
      ],
      features: [
        'Curb rash reconstruction with precision TIG weld fills and CNC lathe re-machining',
        'Bespoke caliper paint in Acid Green, Brembo Red, Satin Gold, or Custom OEM logo stencil',
        'Electrostatic powder coat in Gloss Black, Satin Gunmetal, Hyper Silver, or Bronze',
        'Wheels-off ceramic coating protecting barrels and calipers from corrosive brake dust bake-on',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Media Blasting', desc: 'Chemical stripping and fine glass bead blasting down to virgin bare alloy.' },
        { _key: 'p2', step: '02', title: 'TIG & CNC Repair', desc: 'Structural weld repair of gouges followed by precision computerized face turning.' },
        { _key: 'p3', step: '03', title: 'Powder Coat Oven', desc: 'Electrostatically charged powder applied and baked at 400°F for bulletproof adhesion.' },
        { _key: 'p4', step: '04', title: 'Ceramic Shielding', desc: 'High-temp SiO2 ceramic sealant application allowing simple hose-off brake dust cleanup.' },
      ],
      recommendedVehicles: 'Track cars with heavy brake dust, luxury wheels with curb scuffs, custom caliper accents.',
      showOnHome: true,
      showOnServicesPage: true,
    },
    {
      _id: 'service-detailing',
      name: 'Concourse Studio Detailing',
      shortTitle: 'Car Detailing',
      slug: { _type: 'slug', current: 'detailing' },
      code: 'SYS.05',
      order: 5,
      category: 'Rejuvenation',
      tagline: 'Multi-Stage Paint Correction & Interior Steam Sterilization',
      shortDescription: 'Multi-stage paint correction and gloss enhancement',
      heroImage: imgDetailing,
      specs: [
        { _key: 's1', label: 'Defect Removal', value: '85% - 98% Scratch & Swirl Reduction' },
        { _key: 's2', label: 'Lux Lighting', value: 'Multi-Spectrum 5000K Inspection' },
        { _key: 's3', label: 'Interior Tech', value: 'Dry Vapor Steam & Enzyme Extraction' },
        { _key: 's4', label: 'Leather Prep', value: 'pH-Balanced Conditioning & Ceramic' },
      ],
      features: [
        'Digital paint depth gauge measurement before compounding to preserve clear coat thickness',
        'Zero-filler abrasives—what you see is true defect removal, not temporary silicone masking',
        'Leather restoration, matte non-greasy conditioning, and alcantara fabric decontamination',
        'Chassis undercarriage steam wash and engine bay dressing with non-conductive dressings',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Paint Depth Scan', desc: 'Ultrasonic inspection of clear coat thickness across all body panels.' },
        { _key: 'p2', step: '02', title: 'Rotary Heavy Cut', desc: 'Microfiber compounding pads addressing deep buffer trails and sanding marks.' },
        { _key: 'p3', step: '03', title: 'Dual-Action Polish', desc: 'Fine foam jewel polishing maximizing gloss reflection index and clarity.' },
        { _key: 'p4', step: '04', title: 'Deep Interior Clean', desc: 'Ozone air purification, leather ceramic shielding, and carpet hot water extraction.' },
      ],
      recommendedVehicles: 'Pre-sale preparation, post-track rejuvenation, seasonal maintenance, and new car prep.',
      showOnHome: true,
      showOnServicesPage: true,
    },
    {
      _id: 'service-custom-paint',
      name: 'Bespoke Custom Paint & Restoration',
      shortTitle: 'Custom Paint',
      slug: { _type: 'slug', current: 'custom-paint' },
      code: 'SYS.05B',
      order: 6,
      category: 'Artisanal Refinishing',
      tagline: 'OEM Factory Matching, Liquid Metallics & Candy Pearls',
      shortDescription: 'OEM matching, liquid metallics, and show-car mirror clearcoats',
      heroImage: afterPaint,
      specs: [
        { _key: 's1', label: 'Color Matching', value: 'Spectrophotometer Digital Scan' },
        { _key: 's2', label: 'Clear Layering', value: 'Triple High-Solid Polyurethane' },
        { _key: 's3', label: 'Booth Climate', value: 'Downdraft Heated Spray Booth' },
        { _key: 's4', label: 'Texture', value: 'Zero Orange Peel Mirror Cut' },
      ],
      features: [
        'Bespoke multi-stage liquid metallics, candy pearls, and factory spec color matching',
        'Accent design packages: contrasting roof conversions, mirror caps, and aero splitters',
        'Full body strip, anti-corrosion zinc e-coat, and multi-stage block sanding',
        'Jeweler-grade wet sanding down to 5000 grit for show-car mirror reflections',
      ],
      process: [
        { _key: 'p1', step: '01', title: 'Teardown', desc: 'Removal of trim, glass moldings, lights, and handles for complete seamless coverage.' },
        { _key: 'p2', step: '02', title: 'Substrate Leveling', desc: 'Epoxy primer sealing and guide-coat block sanding to achieve laser-straight panels.' },
        { _key: 'p3', step: '03', title: 'Pigment Laydown', desc: 'Multi-coat base application with flake orientation controls in cleanroom spray booth.' },
        { _key: 'p4', step: '04', title: 'Mirror Finish Cut', desc: 'Triple clearcoat application followed by hand cut wet-sanding and rotary refinement.' },
      ],
      recommendedVehicles: 'Classic restorations, widebody builds, custom show cars, and factory paint correction.',
      showOnHome: false,
      showOnServicesPage: true,
    },
    {
      _id: 'service-bike-painting',
      name: 'Custom Bike Painting & Fairing Dip',
      shortTitle: 'Bike Painting',
      slug: { _type: 'slug', current: 'bike-painting' },
      code: 'SYS.06',
      order: 7,
      category: 'Two-Wheeler Studio',
      tagline: 'Track-Ready Fairing Refinishing & Hydro Immersion',
      shortDescription: 'Custom motorcycle paint jobs and hydro dipping',
      heroImage: imgBike,
      showOnHome: true,
      showOnServicesPage: false,
    },
    {
      _id: 'service-helmet-custom',
      name: 'Custom Helmet Graphics & Coating',
      shortTitle: 'Helmet Custom',
      slug: { _type: 'slug', current: 'helmet-custom' },
      code: 'SYS.07',
      order: 8,
      category: 'Track Gear',
      tagline: 'Personalized Track Helmet Immersion & Clear Coat',
      shortDescription: 'Personalized helmet designs with premium finishes',
      heroImage: imgHelmet,
      showOnHome: true,
      showOnServicesPage: false,
    },
    {
      _id: 'service-interior-detail',
      name: 'Cleanroom Interior Detailing',
      shortTitle: 'Interior Detail',
      slug: { _type: 'slug', current: 'interior-detail' },
      code: 'SYS.08',
      order: 9,
      category: 'Cabin Care',
      tagline: 'Deep Interior Cleaning & Leather Conditioning',
      shortDescription: 'Deep interior cleaning and leather conditioning',
      heroImage: studioFacility,
      showOnHome: true,
      showOnServicesPage: false,
    },
  ];

  for (const service of services) {
    await client.createOrReplace(stripUndefined({ _type: 'serviceItem', ...service }));
  }

  // 3. Seed Team Members
  const imgFounder = await uploadAsset('public/images/racer-owner.png', 'image');
  const imgKabir = await uploadAsset('public/images/partner-kabir.png', 'image');
  const imgArjun = await uploadAsset('public/images/partner-arjun.png', 'image');

  const team = [
    {
      _id: 'team-rushab-gala',
      name: 'Rushab Gala',
      role: 'Founder & Pilot #77',
      badge: 'PILOT #77 // RE GT CUP RACER',
      isFounder: true,
      photo: imgFounder,
      bio: 'Hydro Concept was founded by Rushab Gala, an active competitor in the Royal Enfield Continental GT Cup. When you race custom-built machines on the track at top speeds, you learn that sub-millimeter precision makes or breaks performance. You develop an obsession with aerodynamic flow, composite materials, and high-performance surface protection.\n\nThis racing heritage runs directly through our detailing studio\'s DNA. We apply the exact same uncompromising racing standards to every project. Whether it\'s a self-healing PPF wrap on a supercar, a multi-stage paint correction, or custom hydro-dipping a performance helmet, we engineer perfection.',
      quote: 'On the race track, there is no room for compromise. In our studio, we live by that same rule. Every vehicle is a high-performance canvas that deserves nothing less than perfection.',
      order: 1,
    },
    {
      _id: 'team-kabir-dev',
      name: 'Kabir Dev',
      role: 'Co-Founder & Technical Art Director',
      isFounder: false,
      photo: imgKabir,
      bio: 'Leads our custom painting and hydro-dipping studio. With deep expertise in automotive art and paint chemistry, he transforms visual concepts into highly-durable, show-stopping custom finishes.',
      order: 2,
    },
    {
      _id: 'team-arjun-mehta',
      name: 'Arjun Mehta',
      role: 'Co-Founder & Operations Director',
      isFounder: false,
      photo: imgArjun,
      bio: 'Manages studio operations, quality assurance, and client vehicle curation. Oversees every detail from intake to final handoff, ensuring every surface meets our lab-grade certification standards.',
      order: 3,
    },
  ];

  for (const member of team) {
    await client.createOrReplace(stripUndefined({ _type: 'teamMember', ...member }));
  }

  // 4. Seed Gallery Categories & Gallery Items
  const imgTransform1 = await uploadAsset('public/images/transform-1.jpg', 'image');
  const imgTransform2 = await uploadAsset('public/images/transform-2.jpg', 'image');

  const categories = [
    { _id: 'gcat-reels', title: 'Video Reels & Clips', value: { _type: 'slug', current: 'reels' }, order: 1 },
    { _id: 'gcat-hydro', title: 'Hydro Dipping', value: { _type: 'slug', current: 'hydro' }, order: 2 },
    { _id: 'gcat-ceramic', title: 'Ceramic Coatings', value: { _type: 'slug', current: 'ceramic' }, order: 3 },
    { _id: 'gcat-ppf', title: 'PPF Wraps', value: { _type: 'slug', current: 'ppf' }, order: 4 },
    { _id: 'gcat-paint', title: 'Custom Paint', value: { _type: 'slug', current: 'paint' }, order: 5 },
    { _id: 'gcat-wheels', title: 'Wheels & Calipers', value: { _type: 'slug', current: 'wheels' }, order: 6 },
  ];

  for (const cat of categories) {
    await client.createOrReplace({ _type: 'galleryCategory', ...cat });
  }

  const galleryItems = [
    {
      _id: 'gallery-g-1',
      title: 'Neon Hydro Dipped Carbon Aventador SV',
      type: 'reel',
      category: { _type: 'reference', _ref: 'gcat-reels' },
      vehicle: 'Lamborghini Aventador SV',
      coverImage: imgTransform1,
      tag: 'Forged Carbon Dip + Ceramic',
      duration: '0:48',
      views: '142K',
      description: 'Precision water transfer printing with dual-layer 9H ceramic curing on raw carbon composite body panels.',
      featuredOnHome: true,
      featuredInAbout: false,
      order: 1,
    },
    {
      _id: 'gallery-g-2',
      title: 'Porsche GT3 RS Satin Gold Wheel Restoration',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-wheels' },
      vehicle: 'Porsche 911 GT3 RS',
      coverImage: imgTransform2,
      tag: 'CNC Diamond Cut & Powder Coat',
      description: 'Complete curb rash structural refurbishment, electrostatic powder coat in Satin Gold with ceramic seal.',
      featuredOnHome: true,
      featuredInAbout: false,
      order: 2,
    },
    {
      _id: 'gallery-g-3',
      title: 'Toyota Fortuner Sigma 4 Stealth PPF Armor',
      type: 'reel',
      category: { _type: 'reference', _ref: 'gcat-ppf' },
      vehicle: 'Toyota Fortuner Sigma 4',
      coverImage: imgPaint,
      tag: '8.5 Mil Self-Healing PPF',
      duration: '0:52',
      views: '210K',
      description: 'Full body conversion to stealth satin finish with heat-activated elastomeric self-healing film.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 3,
    },
    {
      _id: 'gallery-g-4',
      title: 'Camry Hybrid 9H Graphene Matrix Glass Coating',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-ceramic' },
      vehicle: 'Toyota Camry XV80',
      coverImage: imgCeramic,
      tag: '5-Year Covalent Bond Shield',
      description: '115° contact angle water beading test and deep mirror reflection under studio multi-spectrum lights.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 4,
    },
    {
      _id: 'gallery-g-5',
      title: 'Brembo Acid Green Caliper Refinish',
      type: 'reel',
      category: { _type: 'reference', _ref: 'gcat-wheels' },
      vehicle: 'Audi R8 V10 Plus',
      coverImage: imgAlloy,
      tag: '1200°F Thermal Ceramic Bake',
      duration: '0:29',
      views: '115K',
      description: 'Disassembled 6-piston brake caliper restoration with high-temperature enamel and custom stencil.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 5,
    },
    {
      _id: 'gallery-g-6',
      title: 'McLaren 720S 3-Stage Paint Correction',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-paint' },
      vehicle: 'McLaren 720S Performance',
      coverImage: afterPaint,
      tag: 'Rotary Jewel Mirror Cut',
      description: 'Removal of 98% surface defects, swirl marks, and micro-marring down to true optical reflection.',
      featuredOnHome: false,
      featuredInAbout: false,
      order: 6,
    },
    {
      _id: 'gallery-g-7',
      title: 'Ducati Panigale & Helmet Custom Water Immersion',
      type: 'reel',
      category: { _type: 'reference', _ref: 'gcat-hydro' },
      vehicle: 'Track Spec Helmet & Fairings',
      coverImage: imgHelmet,
      tag: 'Geometric Hydro Carbon',
      duration: '0:39',
      views: '67K',
      description: 'Complex 3D curvature immersion with zero pattern distortion and high-gloss 2K UV urethane coat.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 7,
    },
    {
      _id: 'gallery-g-8',
      title: 'BMW S1000RR Superbike Fairing Overhaul',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-hydro' },
      vehicle: 'BMW S1000RR M-Sport',
      coverImage: imgBike,
      tag: 'Carbon Dip + Ceramic',
      description: 'Full race fairing breakdown, carbon weave immersion, and hydrophobic ceramic barrier for track days.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 8,
    },
    {
      _id: 'gallery-g-9',
      title: 'Mercedes-AMG G63 Interior Leather & Alcantara Detail',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-ceramic' },
      vehicle: 'Mercedes-AMG G63',
      coverImage: imgDetailing,
      tag: 'Steam Sanitize + Leather Guard',
      description: 'Matte leather preservation, ozone sterilization, and ceramic repellent coating on luxury seat upholstery.',
      featuredOnHome: false,
      featuredInAbout: true,
      order: 9,
    },
    {
      _id: 'gallery-g-10',
      title: 'Extreme Hydrophobic Water Beading ASMR Reel',
      type: 'reel',
      category: { _type: 'reference', _ref: 'gcat-reels' },
      vehicle: 'Hydro Concept Studio Demo',
      coverImage: beforePaint,
      tag: 'Lab Pressure Rig Demo',
      duration: '0:33',
      views: '340K',
      description: 'Direct high-pressure jet stream sheeting off a coated hood with instantaneous water roll-off.',
      featuredOnHome: false,
      featuredInAbout: false,
      order: 10,
    },
    {
      _id: 'gallery-studio-home',
      title: 'The Detailing Studio',
      type: 'photo',
      category: { _type: 'reference', _ref: 'gcat-ceramic' },
      vehicle: 'Hydro Concept Cleanroom',
      coverImage: studioFacility,
      tag: 'Full Vehicle Treatment',
      description: 'Our state-of-the-art facility where every transformation begins.',
      featuredOnHome: true,
      featuredInAbout: false,
      order: 11,
    },
  ];

  for (const item of galleryItems) {
    await client.createOrReplace(stripUndefined({ _type: 'galleryItem', ...item }));
  }

  // 5. Seed Reels Cylinder Items
  const reels = [
    {
      _id: 'reel-1',
      title: 'Neon Hydro SV Transformation',
      vehicle: 'Lamborghini Aventador SV',
      service: 'Forged Carbon Hydro Dip + Ceramic',
      duration: '0:48',
      views: '142K',
      posterImage: imgTransform1,
      sound: 'Original Sound - Hydro Concept Studio',
      description: 'Precision water transfer printing with dual-layer 9H ceramic curing on raw carbon composite panels.',
      order: 1,
    },
    {
      _id: 'reel-2',
      title: 'Mirror Chrome Alloy Refurb',
      vehicle: 'Porsche 911 GT3 RS',
      service: 'Alloy Wheel Restoration + Satin Gold',
      duration: '0:34',
      views: '98K',
      posterImage: imgTransform2,
      sound: 'Exhaust Note & Polish ASMR',
      description: 'Deep curb rash rectification followed by electrostatic powder coating and high-gloss ceramic finish.',
      order: 2,
    },
    {
      _id: 'reel-3',
      title: 'Stealth Satin PPF Wrap',
      vehicle: 'Toyota Fortuner Sigma 4',
      service: 'Full Body Self-Healing PPF',
      duration: '0:52',
      views: '210K',
      posterImage: imgPaint,
      sound: 'Satisfying Film Peel ASMR',
      description: 'Edge-wrapped 8.5 mil aliphatic polyurethane protecting high-impact zones with hydrophobic self-healing topcoat.',
      order: 3,
    },
    {
      _id: 'reel-4',
      title: '9H Graphene Ceramic Shield',
      vehicle: 'Toyota Camry Hybrid XV80',
      service: 'Graphene Matrix Coating 5-Year',
      duration: '0:41',
      views: '84K',
      posterImage: imgCeramic,
      sound: 'Water Beading Super Hydrophobic ASMR',
      description: '110° contact angle water beading demonstration under studio high-pressure rain rigs.',
      order: 4,
    },
    {
      _id: 'reel-5',
      title: 'Custom Acid Brake Calipers',
      vehicle: 'Audi R8 V10 Performance',
      service: 'High-Temp Caliper Refinish',
      duration: '0:29',
      views: '115K',
      posterImage: imgAlloy,
      sound: 'Studio Track - Neon Nights',
      description: 'Disassembled Brembo caliper restoration with 1200°F chemical and heat resistant ceramic enamel.',
      order: 5,
    },
    {
      _id: 'reel-6',
      title: 'Hypercar Multi-Stage Paint Correction',
      vehicle: 'McLaren 720S',
      service: '3-Stage Rotary Cut & Polish',
      duration: '1:02',
      views: '320K',
      posterImage: afterPaint,
      sound: 'Precision DA Rotary Rhythm',
      description: 'Elimination of heavy swirl marks and orange peel down to a true mirror reflection under digital lux meters.',
      order: 6,
    },
    {
      _id: 'reel-7',
      title: 'Bespoke Helmet & Intake Dip',
      vehicle: 'Trackday Spec & Ducati Panigale',
      service: 'Custom Geometric Hydro Dipping',
      duration: '0:39',
      views: '67K',
      posterImage: imgHelmet,
      sound: 'Bass Boosted Studio Master',
      description: 'Curved complex component immersion in high-precision activator film with anti-UV automotive clearcoat.',
      order: 7,
    },
    {
      _id: 'reel-8',
      title: 'Superbike Complete Aesthetic Overhaul',
      vehicle: 'BMW S1000RR M-Sport',
      service: 'Fairing Dip + Ceramic Protection',
      duration: '0:45',
      views: '194K',
      posterImage: imgBike,
      sound: 'Inline-4 Symphony & Studio Polish',
      description: 'Full fairing breakdown, hydro-dipping, and hydrophobic barrier application for all-weather riding.',
      order: 8,
    },
  ];

  for (const reel of reels) {
    await client.createOrReplace(stripUndefined({ _type: 'reelItem', ...reel }));
  }

  // 6. Seed Blog Posts
  const posts = [
    {
      _id: 'blog-post-1',
      title: 'Ceramic Coating vs. Paint Protection Film (PPF): The Ultimate Guide',
      slug: { _type: 'slug', current: 'ceramic-vs-ppf-ultimate-guide' },
      excerpt: 'Understanding the physical and chemical differences between self-healing polyurethane armor and covalent nano-ceramic matrices. Which defense mechanism matches your driving profile?',
      category: 'Engineering & Defense',
      publishedDate: 'October 28, 2026',
      readTime: '6 min read',
      coverImage: imgPaint,
      order: 1,
    },
    {
      _id: 'blog-post-2',
      title: 'The Science of Hydro Dipping: How Water Surface Tension Coats 3D Geometry',
      slug: { _type: 'slug', current: 'science-of-hydro-dipping' },
      excerpt: 'A deep technical dive into Polyvinyl Alcohol activator balancing, basecoat pigment interaction, and 2K polyurethane sealing on high-temperature engine bay components.',
      category: 'Artisanal Craft',
      publishedDate: 'October 15, 2026',
      readTime: '8 min read',
      coverImage: imgHydro,
      order: 2,
    },
    {
      _id: 'blog-post-3',
      title: 'Clearcoat Thickness & Defect Removal: The Math Behind Safe Compounding',
      slug: { _type: 'slug', current: 'clearcoat-thickness-defect-removal' },
      excerpt: 'Why cheap mobile detailers burn clearcoat. How ultrasonic digital thickness gauges and staged jeweling compounds safely eliminate swirls without ruining factory paint integrity.',
      category: 'Concourse Detailing',
      publishedDate: 'September 30, 2026',
      readTime: '5 min read',
      coverImage: afterPaint,
      order: 3,
    },
    {
      _id: 'blog-post-4',
      title: 'Maintaining Covalent Hydrophobicity: Winter Washing & Decontamination Protocols',
      slug: { _type: 'slug', current: 'maintaining-covalent-hydrophobicity' },
      excerpt: 'How road salts, industrial iron fallouts, and acid rain degrade unprotected clearcoats, and why a pH-neutral two-bucket wash routine preserves 115° contact angles indefinitely.',
      category: 'Maintenance Protocols',
      publishedDate: 'September 12, 2026',
      readTime: '4 min read',
      coverImage: imgCeramic,
      order: 4,
    },
  ];

  for (const post of posts) {
    await client.createOrReplace(stripUndefined({ _type: 'blogPost', ...post }));
  }

  console.log('Done! All local photos and documents have been uploaded and structured in Sanity.');
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
