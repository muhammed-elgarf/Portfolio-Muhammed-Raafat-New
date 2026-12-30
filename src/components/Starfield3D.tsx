import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _targetMouse = new THREE.Vector2(0, 0);
const _smoothMouse = new THREE.Vector2(0, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererInfo = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererInfo);
  } catch {
    return true;
  }
}

export function Starfield3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x08090b, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090b, 0.022);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 14);

    // Subtle studio lighting rig for the distant architectural 3D gyroscope sculpture
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x08090b, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe5e7eb, 1.3);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.85);
    rimLight.position.set(-10, -4, -6);
    scene.add(rimLight);

    // Layer 1 & 2: Subtle deep-space star particles (cool white + soft blue-silver dust)
    const starCount = 720;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const colorWhite = new THREE.Color(0xe5e7eb);
    const colorMuted = new THREE.Color(0x858b98);
    const colorAccent = new THREE.Color(0x60a5fa);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 58;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 44;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 34 - 6;

      const pick = Math.random();
      const chosen = pick > 0.86 ? colorAccent : pick > 0.42 ? colorWhite : colorMuted;
      starColors[i3] = chosen.r;
      starColors[i3 + 1] = chosen.g;
      starColors[i3 + 2] = chosen.b;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    // Soft circular particle sprite via procedural canvas texture
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const ctx = spriteCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(255,255,255,0.65)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const starTexture = new THREE.CanvasTexture(spriteCanvas);
    starTexture.colorSpace = THREE.SRGBColorSpace;

    const starMaterial = new THREE.PointsMaterial({
      size: 0.14,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Architectural 3D Precision Assembly positioned subtly along the far right periphery
    const precisionRig = new THREE.Group();
    precisionRig.position.set(10.6, 0.8, -7.5);

    const brushedDarkMetal = new THREE.MeshPhysicalMaterial({
      color: 0x1a1e26,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.4,
      transparent: true,
      opacity: 0.16,
    });

    const accentWireMaterial = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.65,
      roughness: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.05,
    });

    const silverRingMaterial = new THREE.MeshStandardMaterial({
      color: 0x9ca3af,
      metalness: 0.92,
      roughness: 0.22,
      transparent: true,
      opacity: 0.08,
    });

    const outerRingGeo = new THREE.TorusGeometry(3.6, 0.018, 16, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, silverRingMaterial);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.18;
    precisionRig.add(outerRing);

    const midRingGeo = new THREE.TorusGeometry(2.75, 0.015, 16, 84);
    const midRing = new THREE.Mesh(midRingGeo, silverRingMaterial);
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.z = Math.PI * 0.24;
    precisionRig.add(midRing);

    const innerRingGeo = new THREE.TorusGeometry(1.9, 0.022, 16, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, brushedDarkMetal);
    innerRing.rotation.y = Math.PI * 0.42;
    precisionRig.add(innerRing);

    const coreShellGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreShell = new THREE.Mesh(coreShellGeo, accentWireMaterial);
    precisionRig.add(coreShell);

    const coreFacetGeo = new THREE.OctahedronGeometry(0.68, 0);
    const coreFacet = new THREE.Mesh(coreFacetGeo, brushedDarkMetal);
    precisionRig.add(coreFacet);

    // Orbital calibration nodes along the outer ring
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.5,
      roughness: 0.3,
      transparent: true,
      opacity: 0.16,
    });
    const nodeGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(Math.cos(angle) * 3.6, Math.sin(angle) * 3.6, 0);
      nodeGroup.add(node);
    }
    nodeGroup.rotation.copy(outerRing.rotation);
    precisionRig.add(nodeGroup);

    scene.add(precisionRig);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let scrollRatio = 0;
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / maxScroll;
    };
    handleScroll();

    const handlePointerMove = (e: PointerEvent) => {
      _targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      _targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        disposeResources();
      };
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function disposeResources() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      starGeometry.dispose();
      starMaterial.dispose();
      starTexture.dispose();
      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      coreShellGeo.dispose();
      coreFacetGeo.dispose();
      nodeGeo.dispose();
      brushedDarkMetal.dispose();
      accentWireMaterial.dispose();
      silverRingMaterial.dispose();
      nodeMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      _smoothMouse.x = THREE.MathUtils.damp(_smoothMouse.x, _targetMouse.x, 3.2, delta);
      _smoothMouse.y = THREE.MathUtils.damp(_smoothMouse.y, _targetMouse.y, 3.2, delta);

      starField.rotation.y = elapsed * 0.012 + _smoothMouse.x * 0.06;
      starField.rotation.x = _smoothMouse.y * 0.04 + scrollRatio * 0.18;

      const targetRigX = window.innerWidth < 1024 ? 7.2 : 10.6 - scrollRatio * 0.8;
      const targetRigY = 0.8 - scrollRatio * 1.8 + Math.sin(elapsed * 0.4) * 0.12;
      precisionRig.position.x = THREE.MathUtils.damp(precisionRig.position.x, targetRigX, 2.5, delta);
      precisionRig.position.y = THREE.MathUtils.damp(precisionRig.position.y, targetRigY, 2.5, delta);

      outerRing.rotation.z += delta * 0.08;
      nodeGroup.rotation.z = outerRing.rotation.z;
      midRing.rotation.y -= delta * 0.11;
      innerRing.rotation.x += delta * 0.14;
      coreShell.rotation.y += delta * 0.16;
      coreShell.rotation.x += delta * 0.06;
      coreFacet.rotation.y -= delta * 0.22;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _smoothMouse.x * 0.45, 2.8, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _smoothMouse.y * 0.35, 2.8, delta);
      camera.lookAt(0, 0, -4);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      disposeResources();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
