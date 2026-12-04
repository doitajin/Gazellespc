/**
 * GPGPU volumetric particle system driven by a 2D screen-space velocity field
 * from three-fluid-fx with beveled 3D depth extrusion, Fresnel rim lighting,
 * dual-theme color interpolation, and click-burst radial shockwaves.
 */
import {
  BufferAttribute,
  BufferGeometry,
  ClampToEdgeWrapping,
  DataTexture,
  DoubleSide,
  Float32BufferAttribute,
  FloatType,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  Matrix3,
  Matrix4,
  Mesh,
  NearestFilter,
  NormalBlending,
  OrthographicCamera,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  Texture,
  Uniform,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";

export const FULLSCREEN_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export class LocalFullscreenPass {
  scene = new Scene();
  camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  geometry = new BufferGeometry();
  mesh: Mesh;
  material: ShaderMaterial;

  constructor(material: ShaderMaterial) {
    this.material = material;
    this.geometry.setAttribute(
      "position",
      new Float32BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
    );
    this.geometry.setAttribute(
      "uv",
      new Float32BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2),
    );
    this.mesh = new Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }

  render(renderer: WebGLRenderer, target: WebGLRenderTarget | null = null) {
    renderer.setRenderTarget(target);
    renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
  }
}

export type ParticleMode = "plane2d" | "cloud3d" | "letterG";

interface DoubleFBO {
  read: WebGLRenderTarget;
  write: WebGLRenderTarget;
}

export const GAZELLE_G_PATH =
  "M302.54,425.75h-40.52c-11.27,11.27-29.47,7.04-43.63,0.52c-15.2-6.99-32.59-10.48-52.16-10.48 c-19.92,0-38.62,5.16-56.1,15.46c-17.48,10.31-31.63,24.47-42.46,42.47c-10.84,18-16.25,38.53-16.25,61.6 c0,22.37,5.06,42.47,15.2,60.29c10.13,17.82,23.76,31.9,40.89,42.2c17.12,10.31,35.82,15.47,56.1,15.47 c23.41,0,42.99-4.9,58.72-14.68c10.15-6.31,18.24-13.43,24.31-21.35c1.46-1.91,4.52-0.83,4.52,1.58l0,28.69 c0,12.23-3.06,22.8-9.17,31.72c-6.12,8.91-14.51,15.73-25.16,20.45c-10.66,4.72-23.33,7.08-38.01,7.08 c-15.73,0-29.28-3.15-40.63-9.44c-0.11-0.06-0.23-0.13-0.34-0.19c-20.32-11.32-45.72-7.28-60.86,10.38l-0.76,0.89 c-2.71,3.17-2.23,7.93,1.02,10.54c7.01,5.62,14.39,11.08,22.15,16.39c9.96,6.81,21.4,12.32,34.34,16.51 c12.93,4.19,28.31,6.29,46.13,6.29c25.86,0,48.49-4.81,67.89-14.42c19.4-9.62,34.6-22.72,45.61-39.32 c11.01-16.6,16.52-35.21,16.52-55.83V433.09C309.88,429.04,306.59,425.75,302.54,425.75z M236.49,583.03 c-6.64,7-14.68,12.41-24.12,16.25c-9.44,3.85-19.92,5.77-31.46,5.77c-13.29,0-25.25-3.15-35.91-9.44 c-10.66-6.29-19.05-14.85-25.16-25.69c-6.12-10.83-9.17-22.89-9.17-36.17c0-13.63,3.06-25.69,9.17-36.17 c6.11-10.49,14.5-18.69,25.16-24.64c10.66-5.94,22.63-8.91,35.91-8.91c11.18,0,21.5,1.93,30.93,5.77 c9.44,3.85,17.56,9.17,24.38,15.99c6.52,6.52,11.36,14.23,14.52,23.15c0.29,0.81,0.42,1.67,0.42,2.52l0,45.65 c0,0.85-0.14,1.71-0.42,2.51C247.59,568.54,242.83,576.35,236.49,583.03z";

const DEFAULT_POINT_SIZE = 8;
const BILLBOARD_WORLD_UNITS_PER_POINT_SIZE = 0.0035;
const POINT_SHAPE_RADIUS = 0.5;
const POINT_EDGE_AA_MIN = 0.012;
const POINT_GRADIENT_FOCUS_X = -0.12;
const POINT_GRADIENT_FOCUS_Y = 0.14;
const POINT_CENTER_FALLOFF = 0.68;
const POINT_CENTER_LIGHT_BOOST = 0.28;
const POINT_CENTER_CHROMA_BOOST = 0.34;
const POINT_CENTER_ALPHA_BOOST = 0.18;
const POINT_DEPTH_ALPHA_CUTOFF = 0.04;

// Pre-allocated math helpers outside animation loop (zero per-frame GC)
const _invModelRotation = new Matrix3();
const _modelRotationMatrix = new Matrix4();
const _identityMatrix = new Matrix4();

export interface FlowParticlesOptions {
  mode: ParticleMode;
  size?: number;
}

export interface FlowParticlesStepParams {
  dt: number;
  dpr: number;
  velocityField: Texture;
  viewMatrix: Matrix4;
  projectionMatrix: Matrix4;
  modelMatrix?: Matrix4;
  cameraRight: Vector3;
  cameraUp: Vector3;
  modelRotation: Matrix3;
  pointSize: number;
  spring: number;
  zeta: number;
  dragLin: number;
  dragQuad: number;
  aMax: number;
  vMaxScale: number;
  flowStrength: number;
  depthLift: number;
  flowThreshold: number;
  maxFlowSpeed: number;
  responseGamma: number;
  perpendicularAngle: number;
  sideVariation: number;
  depthAttenuationScale: number;
  themeMix?: number;
  rimIntensity?: number;
  rimPower?: number;
  depthSpread?: number;
}

export interface FlowParticles {
  points: InstancedMesh<InstancedBufferGeometry, ShaderMaterial>;
  step: (params: FlowParticlesStepParams) => void;
  triggerShockwave: (localX: number, localY: number, strength?: number) => void;
  dispose: () => void;
}

const COPY_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uSource;

void main() {
  gl_FragColor = texture2D(uSource, vUv);
}
`;

const VELOCITY_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPositionTexture;
uniform sampler2D uVelocityTexture;
uniform sampler2D uDestinationTexture;
uniform sampler2D uAttributeTexture;
uniform sampler2D uFlow;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform mat4 uModelMatrix;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform float uDeltaTime;
uniform float uFlowStrength;
uniform float uDepthLift;
uniform float uMaxFlowSpeed;
uniform float uFlowThresh;
uniform float uFlowPow;
uniform float uPerpendicularAngle;
uniform float uOmega;
uniform float uZeta;
uniform float uDragLin;
uniform float uDragQuad;
uniform float uAMax;
uniform float uVMaxScale;
uniform float uSideVariation;
uniform float uPlaneLock;
uniform float uDepthScale;
uniform float uDepthSpread;
uniform vec2 uShockOrigin;
uniform float uShockTime;
uniform float uShockStrength;

float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vec4 position = texture2D(uPositionTexture, vUv);
  vec4 velocity = texture2D(uVelocityTexture, vUv);
  vec4 destination = texture2D(uDestinationTexture, vUv);
  vec4 attr = texture2D(uAttributeTexture, vUv);

  vec3 pos = position.xyz;
  vec3 vel = velocity.xyz;
  vec3 dest = vec3(destination.xy, destination.z * uDepthSpread);
  float stiffness = destination.w;
  float vmax = attr.y * uVMaxScale;
  float seed = attr.w;

  vec3 error = dest - pos;
  float omega = uOmega * max(0.0, stiffness);
  vec3 aSpring = omega * omega * error;
  vec3 aDamp = -2.0 * uZeta * omega * vel;

  float speed = length(vel);
  vec3 aDrag = vec3(0.0);
  if (speed > 1e-5) {
    aDrag = -uDragLin * vel - uDragQuad * speed * vel;
  }

  vec3 aCore = aSpring + aDamp + aDrag;
  vec3 aFlow = vec3(0.0);

  vec3 worldPos = (uModelMatrix * vec4(pos, 1.0)).xyz;
  mat3 invModelRotation = inverse(mat3(uModelMatrix));
  vec4 clip = uProjectionMatrix * uViewMatrix * vec4(worldPos, 1.0);
  if (clip.w > 0.00001) {
    vec2 ndc = clip.xy / clip.w;
    vec2 uv = ndc * 0.5 + 0.5;
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec2 flow = texture2D(uFlow, uv).xy;
      float flowMag = length(flow);
      float norm = (flowMag - uFlowThresh) / max(1e-5, uMaxFlowSpeed);
      float factor = smoothstep(0.0, 1.0, clamp(norm, 0.0, 1.0));
      factor = pow(factor, max(1.0, uFlowPow));
      flow *= factor;
      flow *= min(1.0, uMaxFlowSpeed / max(flowMag, 1e-5));

      vec3 flowWorld = flow.x * uCameraRight + flow.y * uCameraUp;
      vec3 flowLocal = invModelRotation * flowWorld;
      aFlow += flowLocal * uFlowStrength;

      if (uDepthLift > 0.0 && length(flowLocal) > 1e-5) {
        vec3 forward = normalize(cross(uCameraRight, uCameraUp));
        vec3 forwardLocal = invModelRotation * forward;
        vec3 flowDir = normalize(flowLocal);
        vec3 sideDir = normalize(cross(forwardLocal, flowDir));
        float sideSign = hash(seed * 12.9898) > 0.5 ? 1.0 : -1.0;
        float perSeed = mix(1.0, mix(0.35, 1.0, hash(seed * 37.719)), clamp(uSideVariation, 0.0, 1.0));
        aFlow += sideDir * sideSign * perSeed * length(flow) * uPerpendicularAngle * uDepthLift;
        aFlow += forwardLocal * (hash(seed * 91.17) - 0.5) * length(flow) * 0.24 * uDepthLift;
      }

      vec3 forwardW = normalize(cross(uCameraRight, uCameraUp));
      float signedDepth = dot(worldPos, forwardW);
      float behind = max(0.0, -signedDepth) / max(uDepthScale, 0.01);
      aFlow *= exp(-behind * behind);
    }
  }

  // Click-burst radial volumetric shockwave impulse
  if (uShockTime >= 0.0 && uShockTime < 1.35 && uShockStrength > 0.001) {
    vec2 rel = pos.xy - uShockOrigin;
    float sDist = length(rel);
    float ringRadius = uShockTime * 2.85;
    float band = exp(-pow((sDist - ringRadius) * 2.4, 2.0));
    float decay = 1.0 - smoothstep(0.0, 1.35, uShockTime);
    vec2 radialDir = sDist > 1e-4 ? (rel / sDist) : vec2(cos(seed * 6.2831), sin(seed * 6.2831));
    float zSign = dest.z >= 0.0 ? 1.0 : -1.0;
    float swirlAngle = 0.45 * (hash(seed * 41.3) - 0.5);
    vec2 twistedDir = vec2(
      radialDir.x * cos(swirlAngle) - radialDir.y * sin(swirlAngle),
      radialDir.x * sin(swirlAngle) + radialDir.y * cos(swirlAngle)
    );
    aFlow += vec3(twistedDir * 16.5, zSign * 10.5 * (0.45 + hash(seed * 19.7) * 0.55)) * band * decay * uShockStrength;
  }

  vec3 acceleration = aCore + aFlow;
  acceleration.z = mix(acceleration.z, aCore.z, uPlaneLock);

  float aMag = length(acceleration);
  if (aMag > uAMax) {
    acceleration = acceleration / aMag * uAMax;
    aMag = uAMax;
  }

  vel += acceleration * uDeltaTime;
  vel.z = mix(vel.z, 0.0, uPlaneLock);

  float newSpeed = length(vel);
  if (newSpeed > vmax) {
    vel = vel / newSpeed * vmax;
    newSpeed = vmax;
  }

  vec3 velCore = velocity.xyz + aCore * uDeltaTime;
  float flowEnergy = length(vel - velCore);
  float desiredEnergy = smoothstep(0.15, 2.8, newSpeed) * 0.35 + smoothstep(0.05, 1.8, flowEnergy) * 1.35;
  float alpha = 1.0 - pow(0.5, uDeltaTime / 0.08);
  float energy = mix(velocity.w, desiredEnergy, alpha);

  gl_FragColor = vec4(vel, energy);
}
`;

const POSITION_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uPositionTexture;
uniform sampler2D uVelocityTexture;
uniform sampler2D uDestinationTexture;
uniform float uDeltaTime;
uniform float uPlaneLock;
uniform float uDepthSpread;

void main() {
  vec4 pos = texture2D(uPositionTexture, vUv);
  vec3 vel = texture2D(uVelocityTexture, vUv).xyz;
  vec3 dest = texture2D(uDestinationTexture, vUv).xyz;
  pos.xyz += vel * uDeltaTime;
  pos.z = mix(pos.z, dest.z * uDepthSpread, uPlaneLock);
  gl_FragColor = vec4(pos.xyz, 1.0);
}
`;

const PARTICLE_VERTEX = /* glsl */ `
precision highp float;
attribute vec2 aParticleUv;
attribute float aSeed;
uniform sampler2D uPositionTexture;
uniform sampler2D uVelocityTexture;
uniform sampler2D uAttributeTexture;
uniform float uPointSize;
uniform float uTime;
uniform float uThemeMix;
uniform vec2 uShockOrigin;
uniform float uShockTime;
uniform vec3 uCameraRightLocal;
uniform vec3 uCameraUpLocal;
varying vec2 vUv;
varying vec3 vParticleColor;
varying vec3 vParticlePalette;
varying float vRimFactor;
varying float vDepthNorm;
varying float vShockGlow;

const float BILLBOARD_WORLD_UNITS_PER_POINT_SIZE = ${BILLBOARD_WORLD_UNITS_PER_POINT_SIZE.toFixed(3)};

float hash31(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

float valueNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);
  return mix(nxy0, nxy1, u.z);
}

void main() {
  vec3 pos = texture2D(uPositionTexture, aParticleUv).xyz;
  float energy = clamp(texture2D(uVelocityTexture, aParticleUv).w, 0.0, 1.0);
  vec4 attr = texture2D(uAttributeTexture, aParticleUv);

  float shockGlow = 0.0;
  if (uShockTime >= 0.0 && uShockTime < 1.35) {
    float sDist = length(pos.xy - uShockOrigin);
    float ringRadius = uShockTime * 2.85;
    float band = exp(-pow((sDist - ringRadius) * 2.5, 2.0));
    float decay = 1.0 - smoothstep(0.0, 1.35, uShockTime);
    shockGlow = band * decay;
  }

  float worldSize = uPointSize * attr.x * BILLBOARD_WORLD_UNITS_PER_POINT_SIZE * (1.0 + shockGlow * 0.34);
  vec3 offset = (uCameraRightLocal * position.x + uCameraUpLocal * position.y) * worldSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos + offset, 1.0);
  vUv = uv;
  vRimFactor = attr.z;
  vDepthNorm = clamp(pos.z * 0.95 + 0.5, 0.0, 1.0);
  vShockGlow = shockGlow;

  float e = smoothstep(0.0, 1.0, energy);
  vec3 patternPos = pos * 0.72;
  vec3 noisePos = patternPos * 1.15 + vec3(aSeed * 7.1, uTime * 0.08, -uTime * 0.05);
  float n0 = valueNoise(noisePos);
  float n1 = valueNoise(noisePos * 2.31 + vec3(13.5, 9.2, 5.7));
  float noise = n0 * 0.68 + n1 * 0.32;
  float marble = sin((patternPos.x + patternPos.y * 0.7 - patternPos.z * 0.4) * 2.4 + noise * 4.5 + uTime * 0.05);
  float paletteDrift = sin(uTime * 0.11 + aSeed * 6.28318530718) * 0.025;
  float a = fract(aSeed * 0.18 + noise * 0.48 + marble * 0.12 + e * 0.26 + paletteDrift);
  float phase = a * 6.3;
  vec3 baseSpectrum = vec3(cos(phase), cos(phase + 83.0), cos(phase + 21.0)) * 0.56 + 0.55;

  // Dual-theme Gazelle palettes: saturated sapphire ink in light mode, electric azure/cyan in dark mode
  vec3 lightDeep = vec3(0.015, 0.20, 0.66);
  vec3 lightMid = vec3(0.03, 0.40, 0.90);
  vec3 lightCyan = vec3(0.00, 0.66, 0.92);
  vec3 lightColor = mix(lightDeep, lightMid, sin(a * 6.28) * 0.5 + 0.5);
  lightColor = mix(lightColor, lightCyan, clamp(vRimFactor * 0.65 + (sin(a * 12.56) * 0.25 + 0.25), 0.0, 1.0));

  vec3 darkDeep = vec3(0.02, 0.24, 0.70);
  vec3 darkMid = vec3(0.06, 0.48, 0.99);
  vec3 darkCyan = vec3(0.00, 0.84, 0.98);
  vec3 darkColor = mix(darkDeep, darkMid, sin(a * 6.28) * 0.5 + 0.5);
  darkColor = mix(darkColor, darkCyan, clamp(vRimFactor * 0.72 + (sin(a * 12.56) * 0.32 + 0.32), 0.0, 1.0));

  vec3 brandColor = mix(lightColor, darkColor, uThemeMix);
  vec3 palette = mix(baseSpectrum, brandColor, mix(0.84, 0.78, uThemeMix));

  float lightEmission = 0.92 + e * 0.95 + shockGlow * 0.75;
  float darkEmission = 1.15 + e * 1.65 + shockGlow * 1.05;
  float emissionStrength = mix(lightEmission, darkEmission, uThemeMix);

  vParticlePalette = palette;
  vParticleColor = palette * emissionStrength;
}
`;

const PARTICLE_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
varying vec3 vParticleColor;
varying vec3 vParticlePalette;
varying float vRimFactor;
varying float vDepthNorm;
varying float vShockGlow;

uniform float uThemeMix;
uniform float uRimIntensity;
uniform float uRimPower;

const float POINT_SHAPE_RADIUS = ${POINT_SHAPE_RADIUS.toFixed(1)};
const float POINT_EDGE_AA_MIN = ${POINT_EDGE_AA_MIN.toFixed(3)};
const vec2 POINT_GRADIENT_FOCUS = vec2(${POINT_GRADIENT_FOCUS_X.toFixed(2)}, ${POINT_GRADIENT_FOCUS_Y.toFixed(2)});
const float POINT_CENTER_FALLOFF = ${POINT_CENTER_FALLOFF.toFixed(2)};
const float POINT_CENTER_LIGHT_BOOST = ${POINT_CENTER_LIGHT_BOOST.toFixed(2)};
const float POINT_CENTER_CHROMA_BOOST = ${POINT_CENTER_CHROMA_BOOST.toFixed(2)};
const float POINT_CENTER_ALPHA_BOOST = ${POINT_CENTER_ALPHA_BOOST.toFixed(2)};
const float POINT_DEPTH_ALPHA_CUTOFF = ${POINT_DEPTH_ALPHA_CUTOFF.toFixed(2)};

void main() {
  vec2 p = vUv - 0.5;
  float d = length(p);

  float aa = max(fwidth(d), POINT_EDGE_AA_MIN);
  float alpha = 1.0 - smoothstep(POINT_SHAPE_RADIUS - aa, POINT_SHAPE_RADIUS, d);

  vec2 gradientP = p - POINT_GRADIENT_FOCUS;
  float centerGradient = 1.0 - smoothstep(0.0, POINT_CENTER_FALLOFF, length(gradientP) / POINT_SHAPE_RADIUS);
  vec2 normalUv = gradientP / POINT_SHAPE_RADIUS;
  float normalZ = sqrt(max(0.0, 1.0 - dot(normalUv, normalUv)));
  vec3 normal = normalize(vec3(normalUv, normalZ));
  vec3 lightDir = normalize(vec3(-0.42, 0.55, 0.72));
  vec3 halfDir = normalize(vec3(-0.16, 0.22, 1.0));
  float diffuse = max(dot(normal, lightDir), 0.0);
  float specular = pow(max(dot(normal, halfDir), 0.0), 18.0) * mix(0.24, 0.34, uThemeMix);
  float phongShade = (0.72 + diffuse * 0.44) * (0.82 + normalZ * 0.18);

  // Volumetric depth attenuation + Fresnel refractive rim glow
  float depthShade = mix(0.74, 1.14, vDepthNorm);
  float fresnel = pow(1.0 - clamp(normalZ, 0.0, 1.0), max(1.1, uRimPower))
    * uRimIntensity
    * (0.45 + vRimFactor * 0.75 + vShockGlow * 0.9);
  vec3 rimTint = mix(vec3(0.08, 0.64, 0.98), vec3(0.56, 0.94, 1.00), uThemeMix);

  vec3 finalColor = vParticleColor * phongShade * depthShade
    + vParticlePalette * specular
    + rimTint * fresnel * mix(0.42, 0.75, uThemeMix);

  finalColor = finalColor * (1.0 + centerGradient * POINT_CENTER_LIGHT_BOOST)
    + vParticlePalette * (centerGradient * POINT_CENTER_CHROMA_BOOST);

  float peakCap = mix(1.02, 1.38, uThemeMix);
  float peak = max(max(finalColor.r, finalColor.g), max(finalColor.b, peakCap));
  finalColor *= peakCap / peak;

  float visibleAlpha = min(1.0, alpha * (1.0 + centerGradient * POINT_CENTER_ALPHA_BOOST + vShockGlow * 0.12));
  if (visibleAlpha <= POINT_DEPTH_ALPHA_CUTOFF) {
    discard;
  }

  gl_FragColor = vec4(finalColor, visibleAlpha);
}
`;

function makeTarget(size: number): WebGLRenderTarget {
  return new WebGLRenderTarget(size, size, {
    depthBuffer: false,
    stencilBuffer: false,
    format: RGBAFormat,
    type: HalfFloatType,
    minFilter: NearestFilter,
    magFilter: NearestFilter,
    wrapS: ClampToEdgeWrapping,
    wrapT: ClampToEdgeWrapping,
    generateMipmaps: false,
  });
}

function makeDouble(size: number): DoubleFBO {
  return { read: makeTarget(size), write: makeTarget(size) };
}

function swap(target: DoubleFBO): void {
  const read = target.read;
  target.read = target.write;
  target.write = read;
}

function createBillboardGeometry(data: {
  uvs: Float32Array;
  seeds: Float32Array;
}): InstancedBufferGeometry {
  const geometry = new InstancedBufferGeometry();

  geometry.setAttribute(
    "position",
    new BufferAttribute(
      new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]),
      3,
    ),
  );
  geometry.setAttribute("uv", new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
  geometry.setAttribute("aParticleUv", new InstancedBufferAttribute(data.uvs, 2));
  geometry.setAttribute("aSeed", new InstancedBufferAttribute(data.seeds, 1));
  geometry.setIndex(new BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1));
  geometry.setDrawRange(0, 6);
  geometry.instanceCount = data.seeds.length;
  return geometry;
}

function makeDataTexture(size: number, data: Float32Array): DataTexture {
  const texture = new DataTexture(data, size, size, RGBAFormat, FloatType);
  texture.minFilter = NearestFilter;
  texture.magFilter = NearestFilter;
  texture.wrapS = ClampToEdgeWrapping;
  texture.wrapT = ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

function hash11(n: number): number {
  const s = Math.sin(n) * 43758.5453123;
  return s - Math.floor(s);
}

function createMaterial(
  fragmentShader: string,
  uniforms: ShaderMaterial["uniforms"],
): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
}

interface SampledPoint {
  x: number;
  y: number;
  z: number;
  rimWeight: number;
}

function sampleGPoints(count: number): SampledPoint[] {
  if (typeof document !== "undefined") {
    try {
      const canvas = document.createElement("canvas");
      const w = 400;
      const h = 500;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#ffffff";

        if (typeof Path2D !== "undefined") {
          const path = new Path2D(GAZELLE_G_PATH);
          ctx.save();
          ctx.translate(40, 20);
          ctx.scale(1.15, 1.15);
          ctx.translate(-50, -390);
          ctx.fill(path);
          ctx.restore();
        } else {
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = 'bold 260px "Inter", "Outfit", system-ui, sans-serif';
          ctx.fillText("g", w / 2, h / 2 - 20);
        }

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const step = 2;
        const gw = Math.floor(w / step);
        const gh = Math.floor(h / step);
        const mask = new Uint8Array(gw * gh);
        const distMap = new Float32Array(gw * gh);

        let minX = w;
        let maxX = 0;
        let minY = h;
        let maxY = 0;

        for (let gy = 0; gy < gh; gy += 1) {
          const py = gy * step;
          for (let gx = 0; gx < gw; gx += 1) {
            const px = gx * step;
            const val = data[(py * w + px) * 4];
            if (val > 60) {
              mask[gy * gw + gx] = 1;
              if (px < minX) minX = px;
              if (px > maxX) maxX = px;
              if (py < minY) minY = py;
              if (py > maxY) maxY = py;
            }
          }
        }

        // Two-pass chamfer distance transform on coarse grid to sculpt true 3D beveled Z depth
        const INF = 1e4;
        for (let i = 0; i < gw * gh; i += 1) {
          distMap[i] = mask[i] ? INF : 0;
        }
        for (let gy = 1; gy < gh - 1; gy += 1) {
          for (let gx = 1; gx < gw - 1; gx += 1) {
            const idx = gy * gw + gx;
            if (!mask[idx]) continue;
            distMap[idx] = Math.min(
              distMap[idx],
              distMap[idx - 1] + 1,
              distMap[idx - gw] + 1,
              distMap[idx - gw - 1] + 1.414,
              distMap[idx - gw + 1] + 1.414,
            );
          }
        }
        let maxDist = 1;
        for (let gy = gh - 2; gy >= 1; gy -= 1) {
          for (let gx = gw - 2; gx >= 1; gx -= 1) {
            const idx = gy * gw + gx;
            if (!mask[idx]) continue;
            const v = Math.min(
              distMap[idx],
              distMap[idx + 1] + 1,
              distMap[idx + gw] + 1,
              distMap[idx + gw + 1] + 1.414,
              distMap[idx + gw - 1] + 1.414,
            );
            distMap[idx] = v;
            if (v > maxDist) maxDist = v;
          }
        }

        const validCells: Array<{ x: number; y: number; edge01: number }> = [];
        const rimCells: Array<{ x: number; y: number; edge01: number }> = [];

        for (let gy = 0; gy < gh; gy += 1) {
          for (let gx = 0; gx < gw; gx += 1) {
            const idx = gy * gw + gx;
            if (!mask[idx]) continue;
            const edge01 = Math.min(1, distMap[idx] / Math.max(maxDist * 0.85, 1));
            const cell = { x: gx * step, y: gy * step, edge01 };
            validCells.push(cell);
            if (edge01 < 0.35) {
              rimCells.push(cell);
            }
          }
        }

        if (validCells.length > 50 && maxX > minX && maxY > minY) {
          const gWidth = maxX - minX;
          const gHeight = maxY - minY;
          const centerX = (minX + maxX) / 2;
          const centerY = (minY + maxY) / 2;
          const maxDim = Math.max(gWidth, gHeight);
          const targetScale = 3.5 / maxDim;

          const results: SampledPoint[] = [];
          for (let i = 0; i < count; i += 1) {
            // Bias ~22% of particles along sculpted outer bevel edges for razor silhouette + Fresnel glow
            const useRim = rimCells.length > 20 && hash11(i * 19.37 + 0.7) < 0.22;
            const pool = useRim ? rimCells : validCells;
            const pick = Math.floor(hash11(i * 73.19 + 4.13) * pool.length);
            const cell = pool[pick];

            const jx = (hash11(i * 31.7 + 1.1) - 0.5) * 0.022;
            const jy = (hash11(i * 47.3 + 2.7) - 0.5) * 0.022;
            const nx = (cell.x - centerX) * targetScale + jx;
            const ny = -(cell.y - centerY) * targetScale + jy;

            // Curved convex crystal bevel: thin beveled edge (~0.06) rounding to volumetric core (±0.42)
            const halfZ = 0.06 + Math.sqrt(cell.edge01) * 0.36;
            const shellRoll = hash11(i * 97.41 + 3.1);
            let z: number;
            if (shellRoll < 0.58) {
              // Front & rear sculpted shell skins
              const side = shellRoll < 0.29 ? 1 : -1;
              z = side * halfZ * (0.86 + hash11(i * 13.7) * 0.14);
            } else {
              // Interior crystal volume
              z = (hash11(i * 59.3 + 8.4) * 2 - 1) * halfZ * 0.86;
            }

            results.push({
              x: nx,
              y: ny,
              z,
              rimWeight: 1.0 - cell.edge01,
            });
          }
          return results;
        }
      }
    } catch (e) {
      console.warn("Canvas G sampling error:", e);
    }
  }

  // Geometric volumetric small 'g' fallback
  const results: SampledPoint[] = [];
  for (let i = 0; i < count; i += 1) {
    const t = hash11(i * 11.73 + 0.5);
    const radialFill = hash11(i * 23.11 + 1.9);
    const bevelProfile = Math.sqrt(Math.max(0.05, 1 - Math.abs(radialFill * 2 - 1)));
    const z = (hash11(i * 53.7 + 3.3) * 2 - 1) * (0.06 + bevelProfile * 0.28);
    const rimWeight = Math.abs(radialFill * 2 - 1);

    if (t < 0.55) {
      const angle = hash11(i * 37.1) * Math.PI * 2;
      const r = 0.72 + (radialFill - 0.5) * 0.22;
      results.push({ x: Math.cos(angle) * r - 0.05, y: Math.sin(angle) * r + 0.55, z, rimWeight });
    } else if (t < 0.82) {
      const x = 0.65 + (radialFill - 0.5) * 0.2;
      const y = -1.2 + hash11(i * 41.3) * 2.0;
      results.push({ x, y, z, rimWeight });
    } else {
      const angle = -0.15 - hash11(i * 61.9) * (Math.PI * 0.95);
      const r = 0.65 + (radialFill - 0.5) * 0.22;
      results.push({ x: Math.cos(angle) * r + 0.02, y: Math.sin(angle) * r - 1.15, z, rimWeight });
    }
  }
  return results;
}

function fillParticleData(
  mode: ParticleMode,
  size: number,
): {
  positions: Float32Array;
  velocities: Float32Array;
  destinations: Float32Array;
  attributes: Float32Array;
  uvs: Float32Array;
  seeds: Float32Array;
} {
  const count = size * size;
  const positions = new Float32Array(count * 4);
  const velocities = new Float32Array(count * 4);
  const destinations = new Float32Array(count * 4);
  const attributes = new Float32Array(count * 4);
  const uvs = new Float32Array(count * 2);
  const seeds = new Float32Array(count);
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const gPoints = mode === "letterG" ? sampleGPoints(count) : null;

  for (let i = 0; i < count; i += 1) {
    const u = ((i % size) + 0.5) / size;
    const v = (Math.floor(i / size) + 0.5) / size;
    const seed = (i * 0.61803398875) % 1;
    let x = 0;
    let y = 0;
    let z = 0;
    let rimWeight = 0.35;

    if (mode === "plane2d") {
      const angle = i * GOLDEN_ANGLE;
      const r01 = Math.sqrt((i + 0.5) / count);
      const discRadius = 2.0;
      x = Math.cos(angle) * r01 * discRadius;
      y = Math.sin(angle) * r01 * discRadius;
      z = 0;
      rimWeight = r01;
    } else if (mode === "letterG" && gPoints) {
      x = gPoints[i].x;
      y = gPoints[i].y;
      z = gPoints[i].z;
      rimWeight = gPoints[i].rimWeight;
    } else {
      const sphereRadius = 2.0;
      const yNorm = 1 - 2 * ((i + 0.5) / count);
      const ring = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = i * GOLDEN_ANGLE;
      x = Math.cos(theta) * ring * sphereRadius;
      y = yNorm * sphereRadius;
      z = Math.sin(theta) * ring * sphereRadius;
      rimWeight = 0.5;
    }

    positions[i * 4] = x;
    positions[i * 4 + 1] = y;
    positions[i * 4 + 2] = z;
    positions[i * 4 + 3] = 1;

    destinations[i * 4] = x;
    destinations[i * 4 + 1] = y;
    destinations[i * 4 + 2] = z;
    destinations[i * 4 + 3] = mode === "plane2d" ? 1.15 : mode === "letterG" ? 0.96 : 0.82;

    velocities[i * 4] = 0;
    velocities[i * 4 + 1] = 0;
    velocities[i * 4 + 2] = 0;
    velocities[i * 4 + 3] = 0;

    const sizeRand = hash11(i * 12.9898 + 78.233);
    attributes[i * 4] = mode === "plane2d" ? 0.8 + sizeRand * 0.5 : 0.72 + sizeRand * 0.58;
    attributes[i * 4 + 1] = mode === "plane2d" ? 3.2 : 2.85;
    attributes[i * 4 + 2] = rimWeight;
    attributes[i * 4 + 3] = seed;

    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
    seeds[i] = seed;
  }

  return { positions, velocities, destinations, attributes, uvs, seeds };
}

export function createFlowParticles(
  renderer: WebGLRenderer,
  options: FlowParticlesOptions,
): FlowParticles {
  const size = options.size ?? (options.mode === "plane2d" ? 160 : 144);
  const data = fillParticleData(options.mode, size);
  const position = makeDouble(size);
  const velocity = makeDouble(size);
  const destinationTexture = makeDataTexture(size, data.destinations);
  const attributeTexture = makeDataTexture(size, data.attributes);
  const initialPositionTexture = makeDataTexture(size, data.positions);
  const initialVelocityTexture = makeDataTexture(size, data.velocities);

  const shockOrigin = new Vector2(0, 0);
  let shockTime = -1;
  let shockStrength = 1;

  const copyMaterial = createMaterial(COPY_FRAGMENT, {
    uSource: new Uniform(initialPositionTexture),
  });
  const velocityMaterial = createMaterial(VELOCITY_FRAGMENT, {
    uPositionTexture: new Uniform(position.read.texture),
    uVelocityTexture: new Uniform(velocity.read.texture),
    uDestinationTexture: new Uniform(destinationTexture),
    uAttributeTexture: new Uniform(attributeTexture),
    uFlow: new Uniform(null),
    uViewMatrix: new Uniform(new Matrix4()),
    uProjectionMatrix: new Uniform(new Matrix4()),
    uModelMatrix: new Uniform(new Matrix4()),
    uCameraRight: new Uniform(new Vector3(1, 0, 0)),
    uCameraUp: new Uniform(new Vector3(0, 1, 0)),
    uDeltaTime: new Uniform(0.016),
    uFlowStrength: new Uniform(1),
    uDepthLift: new Uniform(0),
    uMaxFlowSpeed: new Uniform(12),
    uFlowThresh: new Uniform(0.02),
    uFlowPow: new Uniform(2),
    uPerpendicularAngle: new Uniform(1.5),
    uOmega: new Uniform(2),
    uZeta: new Uniform(1.15),
    uDragLin: new Uniform(0.28),
    uDragQuad: new Uniform(0.05),
    uAMax: new Uniform(24),
    uVMaxScale: new Uniform(1),
    uSideVariation: new Uniform(1),
    uPlaneLock: new Uniform(options.mode === "plane2d" ? 1 : 0),
    uDepthScale: new Uniform(1),
    uDepthSpread: new Uniform(1),
    uShockOrigin: new Uniform(shockOrigin),
    uShockTime: new Uniform(-1),
    uShockStrength: new Uniform(1),
  });
  const positionMaterial = createMaterial(POSITION_FRAGMENT, {
    uPositionTexture: new Uniform(position.read.texture),
    uVelocityTexture: new Uniform(velocity.read.texture),
    uDestinationTexture: new Uniform(destinationTexture),
    uDeltaTime: new Uniform(0.016),
    uPlaneLock: new Uniform(options.mode === "plane2d" ? 1 : 0),
    uDepthSpread: new Uniform(1),
  });

  const copyPass = new LocalFullscreenPass(copyMaterial);
  const velocityPass = new LocalFullscreenPass(velocityMaterial);
  const positionPass = new LocalFullscreenPass(positionMaterial);

  copyMaterial.uniforms.uSource.value = initialPositionTexture;
  copyPass.render(renderer, position.read);
  copyPass.render(renderer, position.write);
  copyMaterial.uniforms.uSource.value = initialVelocityTexture;
  copyPass.render(renderer, velocity.read);
  copyPass.render(renderer, velocity.write);
  renderer.setRenderTarget(null);

  const geometry = createBillboardGeometry(data);

  const renderMaterial = new ShaderMaterial({
    vertexShader: PARTICLE_VERTEX,
    fragmentShader: PARTICLE_FRAGMENT,
    uniforms: {
      uPositionTexture: new Uniform(position.read.texture),
      uVelocityTexture: new Uniform(velocity.read.texture),
      uAttributeTexture: new Uniform(attributeTexture),
      uPointSize: new Uniform(DEFAULT_POINT_SIZE),
      uTime: new Uniform(0.0),
      uThemeMix: new Uniform(1.0),
      uRimIntensity: new Uniform(0.78),
      uRimPower: new Uniform(2.5),
      uShockOrigin: new Uniform(shockOrigin),
      uShockTime: new Uniform(-1),
      uCameraRightLocal: new Uniform(new Vector3(1, 0, 0)),
      uCameraUpLocal: new Uniform(new Vector3(0, 1, 0)),
    },
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: NormalBlending,
    toneMapped: false,
    side: DoubleSide,
  });

  const count = size * size;
  const points = new InstancedMesh(geometry, renderMaterial, count);
  for (let i = 0; i < count; i += 1) {
    points.setMatrixAt(i, _identityMatrix);
  }
  points.instanceMatrix.needsUpdate = true;
  points.frustumCulled = false;

  let accumulatedTime = 0.0;
  const rightLocal = renderMaterial.uniforms.uCameraRightLocal.value as Vector3;
  const upLocal = renderMaterial.uniforms.uCameraUpLocal.value as Vector3;

  return {
    points,
    triggerShockwave(localX: number, localY: number, strength = 1.0) {
      shockOrigin.set(localX, localY);
      shockTime = 0;
      shockStrength = strength;
    },
    step(params) {
      const dt = Math.min(Math.max(params.dt, 1e-6), 1 / 30);
      points.updateWorldMatrix(true, false);
      const modelMatrix = params.modelMatrix ?? points.matrixWorld;
      accumulatedTime += dt;

      if (shockTime >= 0) {
        shockTime += dt;
        if (shockTime > 1.45) {
          shockTime = -1;
        }
      }

      const depthSpread = params.depthSpread ?? 1.0;

      const u = velocityMaterial.uniforms;
      u.uPositionTexture.value = position.read.texture;
      u.uVelocityTexture.value = velocity.read.texture;
      u.uFlow.value = params.velocityField;
      u.uViewMatrix.value.copy(params.viewMatrix);
      u.uProjectionMatrix.value.copy(params.projectionMatrix);
      u.uModelMatrix.value.copy(modelMatrix);
      u.uCameraRight.value.copy(params.cameraRight);
      u.uCameraUp.value.copy(params.cameraUp);
      u.uDeltaTime.value = dt;
      u.uOmega.value = params.spring;
      u.uZeta.value = params.zeta;
      u.uDragLin.value = params.dragLin;
      u.uDragQuad.value = params.dragQuad;
      u.uAMax.value = params.aMax;
      u.uVMaxScale.value = params.vMaxScale;
      u.uFlowStrength.value = params.flowStrength;
      u.uDepthLift.value = params.depthLift;
      u.uFlowThresh.value = params.flowThreshold;
      u.uMaxFlowSpeed.value = params.maxFlowSpeed;
      u.uFlowPow.value = params.responseGamma;
      u.uPerpendicularAngle.value = params.perpendicularAngle;
      u.uSideVariation.value = params.sideVariation;
      u.uDepthScale.value = params.depthAttenuationScale;
      u.uDepthSpread.value = depthSpread;
      u.uShockTime.value = shockTime;
      u.uShockStrength.value = shockStrength;
      velocityPass.render(renderer, velocity.write);
      swap(velocity);

      positionMaterial.uniforms.uPositionTexture.value = position.read.texture;
      positionMaterial.uniforms.uVelocityTexture.value = velocity.read.texture;
      positionMaterial.uniforms.uDeltaTime.value = dt;
      positionMaterial.uniforms.uDepthSpread.value = depthSpread;
      positionPass.render(renderer, position.write);
      swap(position);
      renderer.setRenderTarget(null);

      renderMaterial.uniforms.uPositionTexture.value = position.read.texture;
      renderMaterial.uniforms.uVelocityTexture.value = velocity.read.texture;
      renderMaterial.uniforms.uPointSize.value = params.pointSize;
      renderMaterial.uniforms.uTime.value = accumulatedTime;
      renderMaterial.uniforms.uThemeMix.value = params.themeMix ?? 1.0;
      renderMaterial.uniforms.uRimIntensity.value = params.rimIntensity ?? 0.78;
      renderMaterial.uniforms.uRimPower.value = params.rimPower ?? 2.5;
      renderMaterial.uniforms.uShockTime.value = shockTime;

      _modelRotationMatrix.extractRotation(modelMatrix);
      _invModelRotation.setFromMatrix4(_modelRotationMatrix).invert();
      rightLocal.copy(params.cameraRight).applyMatrix3(_invModelRotation).normalize();
      upLocal.copy(params.cameraUp).applyMatrix3(_invModelRotation).normalize();
    },
    dispose() {
      geometry.dispose();
      renderMaterial.dispose();
      copyPass.dispose();
      velocityPass.dispose();
      positionPass.dispose();
      initialPositionTexture.dispose();
      initialVelocityTexture.dispose();
      destinationTexture.dispose();
      attributeTexture.dispose();
      position.read.dispose();
      position.write.dispose();
      velocity.read.dispose();
      velocity.write.dispose();
    },
  };
}
