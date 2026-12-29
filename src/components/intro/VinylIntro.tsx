import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { weddingConfig } from '../../config/weddingConfig';
import {
  buildTypoMorphData,
  createCenterLabelTexture,
  createGlowHeartTexture,
  createHeartGeometry,
  createTypographyAtlasTexture,
  createVinylAlbedoTexture,
  createVinylBumpTexture,
  createWarmSpotlightTexture,
  GLYPH_ATLAS_GRID,
} from './vinylSceneBuilders';

interface VinylIntroProps {
  onOpenComplete: () => void;
  onFirstTouch: () => void;
  replayKey: number;
}

const PARTICLE_COUNT = 4800;

export function VinylIntro({ onOpenComplete, onFirstTouch, replayKey }: VinylIntroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onOpenCompleteRef = useRef(onOpenComplete);
  onOpenCompleteRef.current = onOpenComplete;

  const [isFadingOut, setIsFadingOut] = useState(false);

  const reducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const finishNowRef = useRef<() => void>(() => {});

  useEffect(() => {
    setIsFadingOut(false);

    if (reducedMotion.current) {
      const t = window.setTimeout(() => onOpenCompleteRef.current(), 250);
      return () => clearTimeout(t);
    }

    if (!mountRef.current) return;

    const container = mountRef.current;
    let disposed = false;
    let frameId = 0;
    let timeline: gsap.core.Timeline | null = null;

    const triggerReveal = () => {
      if (disposed) return;
      setIsFadingOut(true);
      window.setTimeout(() => {
        if (!disposed) onOpenCompleteRef.current();
      }, 650);
    };

    finishNowRef.current = () => {
      if (timeline) timeline.kill();
      triggerReveal();
    };

    // Software WebGL detection strictly for cost/pacing
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      triggerReveal();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    // Phone screens look much brighter, so use softer, more natural lighting there
    const isPhone = window.innerWidth < 768;
    renderer.toneMappingExposure = isPhone ? 0.82 : 1.0;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      triggerReveal();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Scene matching the dark petrol-teal atmosphere with warm amber top glow
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#062326');
    const computeMobileFraming = (w: number, h: number) => {
      const aspect = Math.max(0.35, w / Math.max(1, h));
      const fov = aspect < 1 ? THREE.MathUtils.clamp(42 + (1 - aspect) * 14, 42, 52) : 42;
      const vFovRad = THREE.MathUtils.degToRad(fov);
      const hTan = Math.tan(vFovRad / 2) * aspect;
      // Guarantee full ~6.5-unit vinyl + tonearm diameter fits horizontally on portrait phones
      const neededDist = 3.28 / Math.max(0.16, hTan);
      const desktopRefDist = 7.58; // hypot(4.15, 6.35)
      const fitScale = aspect < 1.15 ? THREE.MathUtils.clamp(neededDist / desktopRefDist, 1.0, 2.05) : 1.0;
      return { aspect, fov, fitScale };
    };

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    let framing = computeMobileFraming(width, height);
    scene.fog = new THREE.FogExp2('#062326', 0.042 / Math.max(1, framing.fitScale * 0.85));

    const camera = new THREE.PerspectiveCamera(framing.fov, framing.aspect, 0.1, 100);

    // Studio environment reflection for brushed gold tonearm & hearts bezel
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm orange top spotlight + deep petrol hemisphere fill
    const hemiLight = new THREE.HemisphereLight('#ffd5a2', '#0a2f32', isPhone ? 0.8 : 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.SpotLight('#ffb265', isPhone ? 30 : 44, 32, Math.PI / 3, 0.65, 1.25);
    keyLight.position.set(0.5, 9.0, 3.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#f4c472', isPhone ? 1.1 : 1.65);
    rimLight.position.set(-4.5, 3.6, -5.0);
    scene.add(rimLight);

    const crimsonGlow = new THREE.PointLight('#d93040', 2.8, 8, 1.6);
    crimsonGlow.position.set(0, 0.9, 0);
    scene.add(crimsonGlow);

    const texturesToDispose: THREE.Texture[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // Warm orange soft overhead backdrop plane
    const backdropTex = createWarmSpotlightTexture();
    texturesToDispose.push(backdropTex);
    const backdropMat = new THREE.MeshBasicMaterial({
      map: backdropTex,
      transparent: true,
      depthWrite: false,
      opacity: 1,
    });
    const backdropMesh = new THREE.Mesh(new THREE.PlaneGeometry(28, 22), backdropMat);
    backdropMesh.position.set(0, 3.2, -9);
    scene.add(backdropMesh);
    geometriesToDispose.push(backdropMesh.geometry);
    materialsToDispose.push(backdropMat);

    // ---------------------------------------------------------
    // 1. VINYL RECORD WITH LETTER/NUMBER GROOVES + GOLD HEARTS RIM
    // ---------------------------------------------------------
    const turntableGroup = new THREE.Group();
    scene.add(turntableGroup);

    const recordSpinGroup = new THREE.Group();
    turntableGroup.add(recordSpinGroup);

    const vinylAlbedo = createVinylAlbedoTexture(
      weddingConfig.brideName,
      weddingConfig.groomName,
      weddingConfig.year
    );
    const vinylBump = createVinylBumpTexture();
    vinylAlbedo.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texturesToDispose.push(vinylAlbedo, vinylBump);

    const vinylGeo = new THREE.CylinderGeometry(2.68, 2.68, 0.09, 96);
    const vinylMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: vinylAlbedo,
      bumpMap: vinylBump,
      bumpScale: 0.016,
      roughness: 0.28,
      metalness: 0.14,
      clearcoat: 0.85,
      clearcoatRoughness: 0.22,
      transparent: true,
      opacity: 1,
    });
    const vinylMesh = new THREE.Mesh(vinylGeo, vinylMat);
    recordSpinGroup.add(vinylMesh);
    geometriesToDispose.push(vinylGeo);
    materialsToDispose.push(vinylMat);

    // Crimson center disc reading "ندى ♥ محمد"
    const labelTex = createCenterLabelTexture(weddingConfig.brideName, weddingConfig.groomName);
    labelTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texturesToDispose.push(labelTex);

    const labelGeo = new THREE.CircleGeometry(0.95, 72);
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.4,
      metalness: 0.1,
      emissive: 0x520b12,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 1,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.rotation.x = -Math.PI / 2;
    labelMesh.position.y = 0.05;
    labelMesh.material.polygonOffset = true;
    labelMesh.material.polygonOffsetFactor = -1;
    recordSpinGroup.add(labelMesh);
    geometriesToDispose.push(labelGeo);
    materialsToDispose.push(labelMat);

    // Metallic gold spindle
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2bc6a,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.4,
      transparent: true,
      opacity: 1,
    });
    materialsToDispose.push(goldMat);

    const spindleGeo = new THREE.CylinderGeometry(0.052, 0.065, 0.15, 20);
    const spindleMesh = new THREE.Mesh(spindleGeo, goldMat);
    spindleMesh.position.y = 0.095;
    recordSpinGroup.add(spindleMesh);
    geometriesToDispose.push(spindleGeo);

    // Metallic gold outer bezel studded with tiny glowing golden hearts
    const bezelGroup = new THREE.Group();
    turntableGroup.add(bezelGroup);

    const bezelBandGeo = new THREE.CylinderGeometry(2.74, 2.74, 0.22, 96, 1, true);
    const bezelBandMat = new THREE.MeshPhysicalMaterial({
      color: 0xc99c47,
      metalness: 0.92,
      roughness: 0.24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const bezelBand = new THREE.Mesh(bezelBandGeo, bezelBandMat);
    bezelBand.position.y = -0.04;
    bezelGroup.add(bezelBand);

    const topRingGeo = new THREE.TorusGeometry(2.74, 0.032, 16, 108);
    const topRing = new THREE.Mesh(topRingGeo, goldMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 0.065;
    bezelGroup.add(topRing);
    geometriesToDispose.push(bezelBandGeo, topRingGeo);
    materialsToDispose.push(bezelBandMat);

    const heartGeo = createHeartGeometry(0.11);
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xffe9ad,
      emissive: 0xe69f3a,
      emissiveIntensity: window.innerWidth < 768 ? 0.5 : 0.85,
      metalness: 0.85,
      roughness: 0.16,
      transparent: true,
      opacity: 1,
    });
    geometriesToDispose.push(heartGeo);
    materialsToDispose.push(heartMat);

    const bezelHearts = 32;
    for (let i = 0; i < bezelHearts; i++) {
      const a = (i / bezelHearts) * Math.PI * 2;
      const h = new THREE.Mesh(heartGeo, heartMat);
      h.position.set(Math.cos(a) * 2.775, -0.035, Math.sin(a) * 2.775);
      h.rotation.y = -a + Math.PI / 2;
      bezelGroup.add(h);
    }

    // ---------------------------------------------------------
    // 2. GOLDEN TONEARM + GLOWING WHITE HEART NEEDLE TIP
    // ---------------------------------------------------------
    const tonearmGroup = new THREE.Group();
    tonearmGroup.position.set(2.92, 0.42, -1.62);
    turntableGroup.add(tonearmGroup);

    const armBaseGeo = new THREE.CylinderGeometry(0.28, 0.36, 0.48, 24);
    const armBase = new THREE.Mesh(armBaseGeo, goldMat);
    armBase.position.y = -0.18;
    tonearmGroup.add(armBase);

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.1, -0.25),
      new THREE.Vector3(-0.08, 0.12, 0.42),
      new THREE.Vector3(-0.42, 0.04, 1.38),
      new THREE.Vector3(-1.02, -0.16, 2.15),
    ]);
    const armTubeGeo = new THREE.TubeGeometry(armCurve, 28, 0.048, 10, false);
    const armTube = new THREE.Mesh(armTubeGeo, goldMat);
    tonearmGroup.add(armTube);

    const counterweightGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.24, 18);
    const counterweight = new THREE.Mesh(counterweightGeo, goldMat);
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.set(0, 0.1, -0.34);
    tonearmGroup.add(counterweight);

    const headshellGeo = new THREE.BoxGeometry(0.16, 0.09, 0.32);
    const headshell = new THREE.Mesh(headshellGeo, goldMat);
    headshell.position.set(-1.12, -0.18, 2.26);
    headshell.rotation.y = 0.58;
    tonearmGroup.add(headshell);
    geometriesToDispose.push(armBaseGeo, armTubeGeo, counterweightGeo, headshellGeo);

    // Bright glowing white-gold heart sprite right at the stylus contact point
    const glowHeartTex = createGlowHeartTexture();
    texturesToDispose.push(glowHeartTex);
    const needleHeartMat = new THREE.SpriteMaterial({
      map: glowHeartTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 1,
    });
    const needleHeartSprite = new THREE.Sprite(needleHeartMat);
    needleHeartSprite.position.set(-1.18, -0.34, 2.34);
    needleHeartSprite.scale.set(0.42, 0.42, 1);
    tonearmGroup.add(needleHeartSprite);
    materialsToDispose.push(needleHeartMat);

    // ---------------------------------------------------------
    // 3. KINETIC TYPOGRAPHIC PARTICLE CLOUD (LETTERS, NUMBERS, HEARTS, NOTES)
    //    Morphs: Vinyl Letter Grooves -> Dancing Couple -> Outward Zoom Scatter!
    // ---------------------------------------------------------
    const atlasTex = createTypographyAtlasTexture();
    texturesToDispose.push(atlasTex);

    const morphData = buildTypoMorphData(PARTICLE_COUNT);
    const morphGeo = new THREE.BufferGeometry();
    morphGeo.setAttribute('position', new THREE.BufferAttribute(morphData.vinylPositions.slice(), 3));
    morphGeo.setAttribute('aVinylPos', new THREE.BufferAttribute(morphData.vinylPositions, 3));
    morphGeo.setAttribute('aCouplePos', new THREE.BufferAttribute(morphData.couplePositions, 3));
    morphGeo.setAttribute('aScatterDir', new THREE.BufferAttribute(morphData.scatterDirs, 3));
    morphGeo.setAttribute('aVinylCol', new THREE.BufferAttribute(morphData.vinylColors, 3));
    morphGeo.setAttribute('aCoupleCol', new THREE.BufferAttribute(morphData.coupleColors, 3));
    morphGeo.setAttribute('aGlyph', new THREE.BufferAttribute(morphData.glyphIndices, 1));
    morphGeo.setAttribute('aSeed', new THREE.BufferAttribute(morphData.randomSeeds, 3));
    morphGeo.setAttribute('aSize', new THREE.BufferAttribute(morphData.sizes, 1));

    const morphUniforms = {
      uAtlas: { value: atlasTex },
      uGrid: { value: GLYPH_ATLAS_GRID },
      uMorph: { value: 0 },
      uScatter: { value: 0 },
      uOpacity: { value: 0.92 },
      // Overlapping letters add up to glare, especially on small screens
      uGlow: { value: isPhone ? 0.38 : 0.7 },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(renderer.getPixelRatio(), 2) },
      uPointScale: { value: framing.fitScale > 1.05 ? THREE.MathUtils.clamp(framing.fitScale * 0.9, 1.0, 1.75) : 1.0 },
    };

    const morphMat = new THREE.ShaderMaterial({
      uniforms: morphUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aVinylPos;
        attribute vec3 aCouplePos;
        attribute vec3 aScatterDir;
        attribute vec3 aVinylCol;
        attribute vec3 aCoupleCol;
        attribute float aGlyph;
        attribute vec3 aSeed;
        attribute float aSize;

        uniform float uMorph;
        uniform float uScatter;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uPointScale;

        varying vec3 vColor;
        varying float vGlyph;
        varying float vAlpha;

        void main() {
          float delay = aSeed.x * 0.2;
          float localT = clamp((uMorph - delay) / 0.8, 0.0, 1.0);
          float ease = localT * localT * (3.0 - 2.0 * localT);

          // Rotate vinyl glyph grooves smoothly when on disc
          float vSpin = uTime * 0.48 * (1.0 - ease);
          vec3 vPos = aVinylPos;
          float cvs = cos(vSpin);
          float svs = sin(vSpin);
          vPos.xz = mat2(cvs, -svs, svs, cvs) * vPos.xz;

          // Gentle romantic waltz sway when assembled into bride & groom
          vec3 cPos = aCouplePos;
          float cRot = uTime * 0.45 * ease;
          float ccs = cos(cRot);
          float scs = sin(cRot);
          cPos.xz = mat2(ccs, -scs, scs, ccs) * cPos.xz;
          cPos.y += sin(uTime * 2.0 + aSeed.x * 3.0) * 0.04 * ease;

          // Mid-transition swirling vortex
          float swirl = sin(ease * 3.14159265);
          float spinAngle = aSeed.y + uTime * 0.65 + swirl * 2.8;
          vec3 swirlOffset = vec3(
            cos(spinAngle) * 0.78 * swirl * aSeed.z,
            swirl * (0.45 + aSeed.x * 1.15),
            sin(spinAngle) * 0.78 * swirl * aSeed.z
          );

          // Explosive scatter burst outward ("تتنتور") during final zoom into vinyl
          float sEase = uScatter * uScatter;
          vec3 scatterOffset = aScatterDir * sEase * (0.85 + 0.55 * aSeed.z);

          vec3 finalPos = mix(vPos, cPos, ease) + swirlOffset + scatterOffset;

          vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float sizeBoost = (1.0 + swirl * 0.35 + sEase * 1.6) * uPointScale;
          gl_PointSize = clamp(aSize * (16.5 / max(0.85, -mvPosition.z)) * uPixelRatio * sizeBoost, 2.5, 48.0);

          vColor = mix(aVinylCol, aCoupleCol, ease);
          vGlyph = aGlyph;
          float twinkle = 0.78 + 0.22 * sin(uTime * 3.4 + aSeed.y * 5.0);
          vAlpha = twinkle * (1.0 - smoothstep(0.62, 1.0, uScatter));
        }
      `,
      fragmentShader: `
        uniform sampler2D uAtlas;
        uniform float uGrid;
        uniform float uOpacity;
        uniform float uGlow;

        varying vec3 vColor;
        varying float vGlyph;
        varying float vAlpha;

        void main() {
          float idx = floor(vGlyph + 0.5);
          float col = mod(idx, uGrid);
          float row = floor(idx / uGrid);

          // Sample crisp letter/number/heart/note tile from 8x8 atlas
          vec2 tileUv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
          vec2 uv = (vec2(col, (uGrid - 1.0) - row) + tileUv) / uGrid;

          vec4 tex = texture2D(uAtlas, uv);
          if (tex.a < 0.08) discard;

          gl_FragColor = vec4(vColor * 0.95, tex.a * vAlpha * uOpacity * uGlow);
        }
      `,
    });

    const morphPoints = new THREE.Points(morphGeo, morphMat);
    scene.add(morphPoints);
    geometriesToDispose.push(morphGeo);
    materialsToDispose.push(morphMat);

    // ---------------------------------------------------------
    // 4. GSAP CINEMATIC TIMELINE (NO FINGERPRINT — ZOOM & SCATTER INTO INVITATION!)
    // ---------------------------------------------------------
    const camState = {
      px: 2.05,
      py: 1.55,
      pz: 2.28,
      tx: 1.1,
      ty: 0.08,
      tz: 0.35,
      vinylOpacity: 1,
      armOpacity: 1,
      bezelOpacity: 0.9,
      spinSpeed: 1.35,
      backdropOpacity: 1,
      fitInfluence: 0.45,
    };

    const applyCam = () => {
      const s = 1 + (framing.fitScale - 1) * camState.fitInfluence;
      const dx = camState.px - camState.tx;
      const dy = camState.py - camState.ty;
      const dz = camState.pz - camState.tz;
      camera.position.set(camState.tx + dx * s, camState.ty + dy * s, camState.tz + dz * s);
      camera.lookAt(camState.tx, camState.ty, camState.tz);
    };
    applyCam();

    // Refresh Arabic center label after Aref Ruqaa webfont finishes loading
    document.fonts.ready.then(() => {
      if (disposed) return;
      const updatedTex = createCenterLabelTexture(weddingConfig.brideName, weddingConfig.groomName);
      updatedTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      labelMat.map = updatedTex;
      labelMat.needsUpdate = true;
      texturesToDispose.push(updatedTex);
    });

    timeline = gsap.timeline({
      onComplete: triggerReveal,
    });

    // Beat 1 (0 -> 2.8s): Close-up on glowing letter/number vinyl grooves & glowing heart needle tip
    timeline.to(camState, {
      px: 1.15,
      py: 1.92,
      pz: 3.1,
      tx: 0.45,
      ty: 0.05,
      tz: 0.1,
      duration: 2.8,
      ease: 'power1.inOut',
    });

    // Beat 2 (2.8 -> 5.6s): Pull back to full 3D angled vinyl showing crimson "ندى ♥ محمد" & hearts bezel
    timeline.to(
      camState,
      {
        px: 0,
        py: 4.15,
        pz: 6.35,
        tx: 0,
        ty: 0.12,
        tz: 0,
        fitInfluence: 1.0,
        duration: 2.8,
        ease: 'power2.inOut',
      },
      2.8
    );

    // Beat 3 (5.6 -> 10.6s): Typographic letters & numbers burst upward to form dancing bride & groom + notes
    timeline.to(
      morphUniforms.uMorph,
      {
        value: 1,
        duration: 2.1,
        ease: 'power2.inOut',
      },
      5.6
    );
    timeline.to(
      camState,
      {
        px: 0.15,
        py: 2.25,
        pz: 6.1,
        tx: 0,
        ty: 1.25,
        tz: 0,
        fitInfluence: 0.88,
        duration: 2.4,
        ease: 'power2.inOut',
      },
      5.6
    );
    timeline.to(
      camState,
      {
        vinylOpacity: 0.25,
        armOpacity: 0.35,
        duration: 1.4,
        ease: 'power2.inOut',
      },
      5.8
    );

    // Hold dancing couple swaying gently with floating letter/note sparkles (8.0 -> 10.5s)
    timeline.to(
      camState,
      {
        px: -0.32,
        py: 2.35,
        pz: 5.85,
        duration: 2.5,
        ease: 'sine.inOut',
      },
      8.0
    );

    // Beat 4 (10.5 -> 13.6s): Continuous ZOOM right into the vinyl as EVERYTHING scatters outward ("تتنتور")!
    timeline.to(
      camState,
      {
        px: 0,
        py: 1.05,
        pz: 0.9,
        tx: 0,
        ty: 0.12,
        tz: 0,
        fitInfluence: 0.25,
        spinSpeed: 3.4,
        duration: 2.9,
        ease: 'power3.in',
      },
      10.5
    );
    timeline.to(
      morphUniforms.uScatter,
      {
        value: 1,
        duration: 2.65,
        ease: 'power2.in',
      },
      10.65
    );
    timeline.to(
      camState,
      {
        vinylOpacity: 0,
        armOpacity: 0,
        bezelOpacity: 0,
        backdropOpacity: 0.1,
        duration: 1.75,
        ease: 'power2.in',
      },
      11.45
    );
    timeline.to(
      morphUniforms.uOpacity,
      {
        value: 0.95,
        duration: 0.4,
      },
      10.5
    );
    // Start smoothly revealing the invitation beneath right as letters burst across the screen
    timeline.call(
      () => {
        if (!disposed) setIsFadingOut(true);
      },
      [],
      12.35
    );

    const onResize = () => {
      if (disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      framing = computeMobileFraming(w, h);
      camera.fov = framing.fov;
      camera.aspect = framing.aspect;
      camera.updateProjectionMatrix();
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.density = 0.042 / Math.max(1, framing.fitScale * 0.85);
      }
      morphUniforms.uPointScale.value =
        framing.fitScale > 1.05 ? THREE.MathUtils.clamp(framing.fitScale * 0.9, 1.0, 1.75) : 1.0;
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Software WebGL GPU-fence pacing
    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      morphUniforms.uTime.value = elapsed;

      recordSpinGroup.rotation.y += dt * camState.spinSpeed;
      bezelGroup.rotation.y -= dt * 0.14;

      // Subtle pulse on the glowing white heart needle tip
      const heartScale = 0.4 + Math.sin(elapsed * 5.2) * 0.055;
      needleHeartSprite.scale.set(heartScale, heartScale, 1);

      vinylMat.opacity = camState.vinylOpacity;
      labelMat.opacity = Math.max(camState.vinylOpacity, 0);
      bezelBandMat.opacity = camState.bezelOpacity;
      heartMat.opacity = camState.bezelOpacity;
      goldMat.opacity = Math.max(camState.vinylOpacity, camState.bezelOpacity * 0.8);
      tonearmGroup.visible = camState.armOpacity > 0.03;
      needleHeartMat.opacity = camState.armOpacity;
      backdropMat.opacity = camState.backdropOpacity;

      applyCam();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (timeline) timeline.kill();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      texturesToDispose.forEach((t) => t.dispose());
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
    };
  }, [replayKey]);

  const handleSkip = () => {
    onFirstTouch();
    finishNowRef.current();
  };

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden transition-opacity duration-700 ease-out ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(232, 138, 62, 0.34) 0%, rgba(12, 52, 55, 0.88) 45%, #05181A 100%)',
      }}
    >
      {/* Dedicated WebGL Mount Container */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Top Skip Button with Safe Area support */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed left-5 z-60 min-h-[44px] min-w-[72px] rounded-full border border-[#E6C987]/50 bg-[#05181A]/75 px-5 py-2 font-ruqaa text-base text-[#F3D999] transition-colors duration-200 hover:bg-[#4A0D12]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C987] cursor-pointer whitespace-nowrap"
        style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
      >
        {weddingConfig.copy.introSkip}
      </button>
    </div>
  );
}
