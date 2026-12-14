import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createCar } from "@/components/three/carModel";
import { cn } from "@/lib/utils";

// Scrolling asphalt texture: dashes along the direction of travel plus faint lane edges.
const makeTrackTexture = () => {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.fillRect(size / 2 - 2, 0, 4, size * 0.44);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(12, 0, 3, size);
  ctx.fillRect(size - 15, 0, 3, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 6);
  return texture;
};

export default function CarCanvas({ variant = "hero", className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const wire = variant === "wire";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(max-width: 767px)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !compact,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      return undefined;
    }
    if (!renderer.getContext()) return undefined;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    if (!wire) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const canvas = renderer.domElement;
    // touch-action: pan-y keeps vertical page scrolling working while horizontal
    // drags and two-finger pinches are delivered to the car instead.
    canvas.style.cssText =
      "display:block;width:100%;height:100%;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const baseZ = wire ? 7.6 : 6.4;
    camera.position.set(0, wire ? 1.7 : 1.45, baseZ);
    camera.lookAt(0, 0.5, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    scene.add(new THREE.HemisphereLight(0x6fa8c8, 0x05080b, wire ? 0.9 : 0.5));

    const key = new THREE.DirectionalLight(0xffffff, wire ? 1.2 : 2.6);
    key.position.set(3.4, 6, 4.2);
    if (!wire) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 22;
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 5;
      key.shadow.camera.bottom = -5;
      key.shadow.bias = -0.0008;
      key.shadow.camera.updateProjectionMatrix();
    }
    scene.add(key);

    const orangeRim = new THREE.PointLight(0xff6900, wire ? 0 : 70, 18, 2);
    orangeRim.position.set(-3.4, 1.9, -2.8);
    scene.add(orangeRim);

    const greenRim = new THREE.PointLight(0x00d844, wire ? 0 : 45, 16, 2);
    greenRim.position.set(3.2, 1.5, -3.2);
    scene.add(greenRim);

    const fill = new THREE.DirectionalLight(0x8fc7ff, wire ? 0.4 : 0.7);
    fill.position.set(-4, 3, -6);
    scene.add(fill);

    let track = null;
    if (!wire) {
      track = makeTrackTexture();
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(9, 64),
        new THREE.MeshStandardMaterial({ map: track, metalness: 0.55, roughness: 0.45 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0;
      floor.receiveShadow = true;
      scene.add(floor);
    }

    const { group, materials, wheels } = createCar({ wireframe: wire });
    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const trackPointer = !wire && !reduce && window.matchMedia("(pointer: fine)").matches;
    if (trackPointer) window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Touch gestures: one finger drags the car around, two fingers pinch to zoom.
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const pointers = new Map();
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pinchDistance = 0;
    let lastTouch = -10000;
    let spin = 0;
    let spinVelocity = 0;
    let pitch = 0;
    let pitchVelocity = 0;
    let zoom = 1;
    let zoomTarget = 1;
    let camZ = baseZ;
    let engagement = 1;
    let autoSpin = 0;

    const measurePinch = () => {
      const [a, b] = Array.from(pointers.values());
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    };

    const onTouchStart = (event) => {
      if (event.pointerType === "mouse") return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      lastTouch = performance.now();
      if (pointers.size === 1) {
        dragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        spinVelocity = 0;
        pitchVelocity = 0;
      } else {
        dragging = false;
        pinchDistance = measurePinch();
      }
    };

    const onTouchMove = (event) => {
      const point = pointers.get(event.pointerId);
      if (!point) return;
      point.x = event.clientX;
      point.y = event.clientY;
      lastTouch = performance.now();

      if (pointers.size > 1) {
        const distance = measurePinch();
        if (pinchDistance > 0 && distance > 0) {
          zoomTarget = clamp(zoomTarget * (pinchDistance / distance), 0.7, 1.9);
        }
        pinchDistance = distance;
        return;
      }

      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      spin += dx * 0.009;
      spinVelocity = dx * 0.005;
      pitch = clamp(pitch + dy * 0.004, -0.34, 0.44);
      pitchVelocity = dy * 0.0016;
    };

    const onTouchEnd = (event) => {
      if (!pointers.delete(event.pointerId)) return;
      lastTouch = performance.now();
      if (pointers.size === 1) {
        const [remaining] = Array.from(pointers.values());
        dragging = true;
        lastX = remaining.x;
        lastY = remaining.y;
        pinchDistance = 0;
      } else if (pointers.size === 0) {
        dragging = false;
        pinchDistance = 0;
      }
    };

    if (!reduce) {
      canvas.addEventListener("pointerdown", onTouchStart, { passive: true });
      canvas.addEventListener("pointermove", onTouchMove, { passive: true });
      window.addEventListener("pointerup", onTouchEnd, { passive: true });
      window.addEventListener("pointercancel", onTouchEnd, { passive: true });
    }

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camZ = baseZ + (camera.aspect < 1.3 ? 2 : 0);
      camera.position.z = camZ;
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    io.observe(mount);

    const clock = new THREE.Clock();
    let frame = 0;
    let elapsed = 0;

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      // Momentum after a flick, and the cruise motion only while the car is untouched.
      if (!dragging) spin += spinVelocity;
      spinVelocity *= 0.9;
      pitch += pitchVelocity;
      pitchVelocity *= 0.86;
      zoom += (zoomTarget - zoom) * 0.22;
      const idle = performance.now() - lastTouch;
      const engaged = dragging || pointers.size > 0 || idle < 1600;
      engagement += ((engaged ? 0 : 1) - engagement) * Math.min(1, delta * 4);

      if (wire) {
        autoSpin += delta * 0.34 * engagement;
        group.rotation.y = autoSpin + spin;
        group.rotation.x = Math.sin(elapsed * 0.55) * 0.06 * engagement + pitch;
      } else {
        // Cruising: a slow weave along the track, with the body leaning into it
        // while the wheels turn and the asphalt scrolls underneath. The user's
        // drag angle is kept, and the cruise eases back in once they let go.
        const weave = Math.sin(elapsed * 0.36) * engagement;
        const targetY = -0.62 + spin + pointer.x * 0.4 * engagement + weave * 0.12;
        group.rotation.y += (targetY - group.rotation.y) * 0.2;
        group.rotation.x += (pitch - pointer.y * 0.05 * engagement - group.rotation.x) * 0.16;
        group.rotation.z += (-weave * 0.035 - group.rotation.z) * 0.08;
        group.position.x += (weave * 0.55 - group.position.x) * 0.06;
        group.position.y = Math.sin(elapsed * 2.6) * 0.012;
        wheels.forEach((wheel) => {
          wheel.rotation.x += 3.6 * delta * (0.3 + 0.7 * engagement);
        });
        if (track) track.offset.y -= 0.35 * delta * (0.3 + 0.7 * engagement);
        camera.position.x += (pointer.x * 0.4 * engagement - weave * 0.2 - camera.position.x) * 0.04;
        camera.position.y += (1.45 - pointer.y * 0.16 * engagement - camera.position.y) * 0.04;
        camera.lookAt(0, 0.5, 0);
      }

      camera.position.z += (camZ / zoom - camera.position.z) * 0.2;

      renderer.render(scene, camera);
    };

    if (reduce) {
      group.rotation.y = wire ? 0.6 : -0.62;
      renderer.render(scene, camera);
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      if (trackPointer) window.removeEventListener("pointermove", onPointerMove);
      if (!reduce) {
        canvas.removeEventListener("pointerdown", onTouchStart);
        canvas.removeEventListener("pointermove", onTouchMove);
        window.removeEventListener("pointerup", onTouchEnd);
        window.removeEventListener("pointercancel", onTouchEnd);
      }
      Object.values(materials).forEach((material) => material.dispose());
      group.traverse((child) => {
        if (child.isMesh) {
          child.geometry.dispose();
          if (wire && child.material) child.material.dispose();
        }
      });
      if (track) track.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, [variant]);

  return <div ref={mountRef} className={cn("h-full w-full", className)} aria-hidden="true" />;
}