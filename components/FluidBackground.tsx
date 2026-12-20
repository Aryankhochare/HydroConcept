"use client";
import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec4 iMouse;
  uniform float uFluidSpeed;
  uniform float uFluidRadius;
  uniform float uFluidOpacity;
  uniform float uFluidDecay;
  uniform float uFluidBlur;
  uniform float uTrailPersistence;
  uniform float uRippleIntensity;
  uniform float uGlowIntensity;
  uniform float uShadowIntensity;
  uniform float uReflectionIntensity;
  uniform vec3 uFluidColor;
  uniform vec3 uFluidColor2;
  uniform vec3 uBackgroundColor;
  uniform vec3 uShadowColor;
  uniform float uColorCycleSpeed;
  varying vec2 vUv;

  #define S smoothstep
  #define PI 3.14159265
  #define TAU 6.28318530

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    for (int i = 0; i < 3; i++) {
      sum += amp * noise(p * freq);
      amp *= 0.5;
      freq *= 2.0;
    }
    return sum;
  }

  float fbm_low(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    for (int i = 0; i < 2; i++) {
      sum += amp * noise(p * freq);
      amp *= 0.5;
      freq *= 2.0;
    }
    return sum;
  }

  float ripple(vec2 uv, vec2 center, float time, float freq, float amp, float decay) {
    float d = length(uv - center);
    return sin(d * freq - time) * amp * exp(-d * decay);
  }

  float fluidRise(vec2 uv, float time, float speed, float intensity) {
    float t = clamp(fract(time * speed), 0.01, 0.99);
    float y = uv.y - t;
    float wave = sin(uv.x * 8.0 + time * 2.0) * 0.1;
    float d = t - y + wave;
    float rise = S(0.0, t, d) * (1.0 - S(t * 0.5, 1.0, t - y));
    rise *= (sin(y * 20.0 - time * 5.0) * 0.5 + 0.5);
    return rise * intensity;
  }

  float mouseFluid(vec2 uv, vec4 mouse, float time) {
    if (mouse.z < 0.5) return 0.0;
    vec2 mousePos = mouse.xy;
    vec2 mouseVel = mouse.zw;
    float velLen = length(mouseVel);
    float mouseLen = length(mousePos - uv);
    float fluid = exp(-mouseLen * mouseLen / (uFluidRadius * uFluidRadius));
    if (velLen > 0.0001) {
      float trail = dot(uv - mousePos, mouseVel / velLen);
      trail = pow(max(trail, 0.0), 2.0);
      fluid += trail * velLen * uTrailPersistence;
    }
    return fluid * uFluidOpacity;
  }

  vec3 getNormal(vec2 uv, float time, float eps) {
    float hL = fbm_low(uv - vec2(eps, 0.0));
    float hR = fbm_low(uv + vec2(eps, 0.0));
    float hD = fbm_low(uv - vec2(0.0, eps));
    float hU = fbm_low(uv + vec2(0.0, eps));
    return normalize(vec3(hL - hR, hD - hU, 2.0 * eps));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float aspect = uResolution.x / uResolution.y;

    vec4 mouse = vec4(0.0);
    if (iMouse.z > 0.0) {
      mouse = vec4(iMouse.xy / uResolution, (iMouse.xy - vec2(0.5)) / uResolution);
    } else if (uMouse.x >= 0.0) {
      mouse = vec4(uMouse, 0.1, 0.0);
    }

    float time = uTime * uFluidSpeed;

    vec2 fluidUV = uv;
    fluidUV += vec2(fbm(fluidUV * 3.0 + time * 0.5) - 0.5) * 0.3;
    fluidUV += vec2(sin(fluidUV.y * 5.0 + time * 2.0), cos(fluidUV.x * 5.0 + time * 2.0)) * 0.05;

    float fluid = fbm(fluidUV * 2.0 + time);
    fluid += mouseFluid(uv, mouse, time);

    float rise = fluidRise(uv, time, 0.3, 0.5);
    fluid += rise;

    float ripple1 = ripple(uv, vec2(0.3, 0.3), time * 3.0, 15.0, uRippleIntensity, 3.0);
    float ripple2 = ripple(uv, vec2(0.7, 0.7), time * 2.5 + 1.0, 12.0, uRippleIntensity * 0.8, 2.5);
    fluid += ripple1 + ripple2;

    float fluidPattern = sin(fluid * TAU * 2.0 - time) * 0.5 + 0.5;
    float fluidShadow = S(0.0, 1.0, fbm(uv * 2.0 + time * 0.2)) * uShadowIntensity;

    fluid *= uFluidDecay;

    vec3 fluidColor = mix(uFluidColor, uFluidColor2, fluidPattern);
    fluidColor = mix(fluidColor, uFluidColor, fluidPattern * fluid);

    vec3 backgroundColor = uBackgroundColor;
    float backgroundNoise = fbm(uv * 2.0) * 0.1 - 0.05;
    backgroundColor += backgroundNoise;

    float reflection = pow(1.0 - abs(dot(getNormal(uv, time, 0.01), vec3(0.0, 0.0, 1.0))), 2.0) * uReflectionIntensity;

    vec3 finalColor = mix(backgroundColor, fluidColor, fluid);

    if (mouse.z > 0.0) {
      float glow = exp(-length(uv - mouse.xy) * 5.0);
      finalColor += (vec3(1.0) - uFluidColor) * reflection * 0.5;
      finalColor += (vec3(1.0) - uFluidColor) * glow * uGlowIntensity;
    }

    finalColor -= uShadowColor * fluidShadow;
    finalColor += (vec3(1.0) - uFluidColor) * reflection * fluid * 0.5;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function FluidPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport, size } = useThree();
  const mouseRef = useRef({ x: -1, y: -1, prevX: -1, prevY: -1 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(-1, -1) },
      iMouse: { value: new THREE.Vector4(0, 0, 0, 0) },
      uFluidSpeed: { value: 0.38 },
      uFluidRadius: { value: 0.32 },
      uFluidOpacity: { value: 0.35 },
      uFluidDecay: { value: 0.96 },
      uFluidBlur: { value: 0.62 },
      uTrailPersistence: { value: 0.88 },
      uRippleIntensity: { value: 0.15 },
      uGlowIntensity: { value: 0.9 },
      uShadowIntensity: { value: 0.35 },
      uReflectionIntensity: { value: 0.2 },
      uFluidColor: { value: new THREE.Color('#C8FF2E') },
      uFluidColor2: { value: new THREE.Color('#1A1A1A') },
      uBackgroundColor: { value: new THREE.Color('#050505') },
      uShadowColor: { value: new THREE.Color('#000000') },
      uColorCycleSpeed: { value: 0.1 },
    }),
    []
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.prevX = mouseRef.current.x;
      mouseRef.current.prevY = mouseRef.current.y;
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx >= 0) {
        materialRef.current.uniforms.uMouse.value.set(mx, my);
        const vx = mouseRef.current.x - mouseRef.current.prevX;
        const vy = mouseRef.current.y - mouseRef.current.prevY;
        materialRef.current.uniforms.iMouse.value.set(mx * size.width, my * size.height, vx * 100, vy * 100);
      }
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function FluidBackground() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1] }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: false, alpha: false }}
        dpr={1}
      >
        <FluidPlane />
      </Canvas>
    </div>
  );
}