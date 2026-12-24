import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox, useGLTF, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { acceleratedRaycast, computeBoundsTree } from "three-mesh-bvh";
import woodAsset from "@/assets/photos/dark-gray-plank-floor.png.asset.json";
import modelAsset from "@/assets/models/porsche-gt3rs-final.glb.asset.json";
import { coatingTiming } from "@/lib/coating-timing";
import { RAIN_FALL_SECONDS, waterCycle } from "@/lib/coating-water";
import { CoatingGarageBackdrop, CoatingGarageLights } from "./CoatingGarageBackdrop";

export interface PorscheCoatingSceneProps { playing: boolean; seek: { seconds: number; revision: number }; onReady: () => void; onStage: (stage: number) => void }

const RAIN_LAYERS = 4;
const SURROUNDING_RAIN = 360;
const BEAD_LAYERS = 3;
const IMPACT_SECONDS = 0.1;

function Porsche({ playing, seek, onReady, onStage }: PorscheCoatingSceneProps) {
  const { scene: source } = useGLTF(modelAsset.url, false, true);
  const { gl, scene, camera } = useThree();
  const car = useMemo(() => {
    const clone = source.clone(true);
    clone.rotation.y = 0;
    const originalSize = new THREE.Box3().setFromObject(clone).getSize(new THREE.Vector3());
    clone.scale.setScalar(4.6 / Math.max(originalSize.x, originalSize.z));
    const box = new THREE.Box3().setFromObject(clone);
    const center = box.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -box.min.y, -center.z);
    clone.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry = object.geometry.clone();
      computeBoundsTree.call(object.geometry);
      object.raycast = acceleratedRaycast;
      const copyMaterial = (material: THREE.Material) => {
        if (material instanceof THREE.MeshStandardMaterial && /carPaint|carbon_roof/i.test(material.name)) {
          const physical = new THREE.MeshPhysicalMaterial();
          THREE.MeshStandardMaterial.prototype.copy.call(physical, material);
          physical.clearcoat = 0.2;
          physical.clearcoatRoughness = 0.25;
          return physical;
        }
        return material.clone();
      };
      object.material = Array.isArray(object.material) ? object.material.map(copyMaterial) : copyMaterial(object.material);
      object.castShadow = /carPaint|carbon_roof/i.test(Array.isArray(object.material) ? object.material.map((m) => m.name).join(" ") : object.material.name);
      object.receiveShadow = true;
    });
    return clone;
  }, [source]);
  const materials = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const applicator = useRef<THREE.Group>(null);
  const droplets = useRef<THREE.InstancedMesh>(null);
  const rain = useRef<THREE.InstancedMesh>(null);
  const impacts = useRef<THREE.InstancedMesh>(null);
  const shine = useRef<THREE.PointLight>(null);
  const coatingLayer = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  useLayoutEffect(() => { elapsed.current = seek.seconds; }, [seek]);
  const previousStage = useRef(-1);
  const readyFrames = useRef(0);
  const waterPaths = useMemo(() => {
    car.updateMatrixWorld(true);
    const ray = new THREE.Raycaster();
    const down = new THREE.Vector3(0, -1, 0);
    const meshes: THREE.Mesh[] = [];
    car.traverse((o) => {
      if (o instanceof THREE.Mesh && !/wheel|tire|LED/i.test(o.name)) meshes.push(o);
    });
    const hitAt = (x: number, z: number) => {
      ray.set(new THREE.Vector3(x, 4, z), down);
      return ray.intersectObjects(meshes, false)[0];
    };
    const paths: { points: THREE.Vector3[]; normals: THREE.Vector3[]; radius: number; phase: number }[] = [];
    for (let i = 0; i < 280; i++) {
      const x = ((i * 0.6180339) % 1 - 0.5) * 2.05;
      const z = ((i * 0.4142136) % 1 - 0.5) * 4.35;
      const hit = hitAt(x, z);
      if (!hit?.face || hit.point.y < 0.5) continue;
      const points = [hit.point.clone()];
      const normals = [hit.face.normal.clone().transformDirection(hit.object.matrixWorld)];
      let detached = false;
      const direction = new THREE.Vector3(x < 0 ? -0.5 : 0.5, 0, z < 0 ? -1 : 1).normalize();
      let fallSpeed = 0.02;
      for (let j = 1; j < 90; j++) {
        const previous = points[j - 1]!;
        const normal = normals[j - 1]!;
        // Gravity projected onto the paint; a gentle bias drains nearly flat panels.
        const slope = new THREE.Vector3(normal.x, 0, normal.z);
        if (!detached && slope.lengthSq() > 0.008) direction.lerp(slope.normalize(), 0.18).normalize();
        const next = previous.clone().addScaledVector(direction, 0.025);
        const contact = detached ? undefined : hitAt(next.x, next.z);
        if (contact?.face && contact.point.y <= previous.y + 0.006 && contact.point.y > 0.2 && previous.y - contact.point.y < 0.09) {
          points.push(contact.point.clone());
          normals.push(contact.face.normal.clone().transformDirection(contact.object.matrixWorld));
        } else {
          // Once a bead leaves an edge it falls, rather than travelling through the body.
          detached = true;
          fallSpeed += 0.008;
          next.y = Math.max(0.02, previous.y - fallSpeed);
          points.push(next);
          normals.push(normal.clone());
        }
      }
      paths.push({ points, normals, radius: 0.007 + (i % 9) * 0.0012, phase: (i * 0.6180339) % 1 });
    }
    return paths;
  }, [car]);
  const carRainCount = waterPaths.length * RAIN_LAYERS;
  const rainCount = carRainCount + SURROUNDING_RAIN;
  const padGeometry = useMemo(() => {
    const geometry = new THREE.BoxGeometry(0.265, 0.025, 0.175, 4, 1, 3);
    geometry.translate(0, -0.028, 0);
    return geometry;
  }, []);
  useEffect(() => () => padGeometry.dispose(), [padGeometry]);
  const padPath = useMemo(() => {
    car.updateMatrixWorld(true);
    const ray = new THREE.Raycaster();
    const surfaces: THREE.Mesh[] = [];
    car.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      if (list.some((m) => /carPaint|carbon_roof/i.test(m.name))) surfaces.push(o);
    });
    const samples = Array.from({ length: 161 }, (_, i) => {
      const progress = i / 160;
      // Three overlapping passes, slowing gently at each change of direction.
      const x = -0.28 * Math.cos(progress * Math.PI * 3);
      const z = 1.05 + progress * 0.27;
      ray.set(new THREE.Vector3(x, 4, z), new THREE.Vector3(0, -1, 0));
      const hit = ray.intersectObjects(surfaces, false)[0];
      if (!hit?.face) return null;
      return {
        point: hit.point.clone(),
        normal: hit.face.normal.clone().transformDirection(hit.object.matrixWorld),
      };
    });
    return samples.filter((sample) => sample !== null).map((sample, index, valid) => {
      const normal = new THREE.Vector3();
      for (let j = Math.max(0, index - 3); j <= Math.min(valid.length - 1, index + 3); j++) {
        const neighbor = valid[j];
        if (neighbor) normal.add(neighbor.normal);
      }
      normal.normalize();
      const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      const point = sample.point.clone().addScaledVector(normal, 0.0324 - 0.0015);
      const inverse = rotation.clone().invert();
      const original = padGeometry.getAttribute("position");
      const contactVertices = new Float32Array(original.count * 3);
      const heights = new Map<string, number>();
      // The soft grey face conforms to the actual hood, not a tangent plane.
      for (let i = 0; i < original.count; i++) {
        const vertex = new THREE.Vector3().fromBufferAttribute(original, i);
        if (vertex.y < -0.028) {
          const world = vertex.clone().multiplyScalar(0.8).applyQuaternion(rotation).add(point);
          const key = `${vertex.x}:${vertex.z}`;
          let height = heights.get(key);
          if (height === undefined) {
            ray.set(new THREE.Vector3(world.x, 4, world.z), new THREE.Vector3(0, -1, 0));
            const hit = ray.intersectObjects(surfaces, false)[0];
            if (hit) { height = hit.point.y; heights.set(key, height); }
          }
          if (height !== undefined) {
            world.y = height - 0.002;
            vertex.copy(world.sub(point).applyQuaternion(inverse).multiplyScalar(1 / 0.8));
          }
        }
        vertex.toArray(contactVertices, i * 3);
      }
      return { point, normal, rotation, contactVertices };
    });
  }, [car, padGeometry]);
  const coatingGeometry = useMemo(() => {
    car.updateMatrixWorld(true);
    const positions: number[] = [];
    const normals: number[] = [];
    const vertex = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const normalMatrix = new THREE.Matrix3();
    // Copy only painted triangles, including roof, doors, fenders and bumpers.
    // Glass, tires and trim must remain uncovered, even in mixed-material meshes.
    car.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const geometry = object.geometry;
      const position = geometry.getAttribute("position");
      const sourceNormal = geometry.getAttribute("normal");
      const index = geometry.index;
      const list = Array.isArray(object.material) ? object.material : [object.material];
      normalMatrix.getNormalMatrix(object.matrixWorld);
      const groups = Array.isArray(object.material) ? geometry.groups : [{ start: 0, count: index?.count ?? position.count, materialIndex: 0 }];
      for (const group of groups) {
        if (!/carPaint|carbon_roof/i.test(list[group.materialIndex ?? 0]?.name ?? "")) continue;
        for (let i = group.start; i < group.start + group.count; i++) {
          const sourceIndex = index ? index.getX(i) : i;
          vertex.fromBufferAttribute(position, sourceIndex).applyMatrix4(object.matrixWorld);
          positions.push(vertex.x, vertex.y, vertex.z);
          if (sourceNormal) normal.fromBufferAttribute(sourceNormal, sourceIndex).applyNormalMatrix(normalMatrix);
          else normal.set(0, 1, 0);
          normals.push(normal.x, normal.y, normal.z);
        }
      }
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geometry.computeBoundingBox();
    return geometry;
  }, [car]);
  const coatingUniforms = useMemo(() => ({
    progress: { value: 0 },
    front: { value: coatingGeometry.boundingBox?.max.z ?? 2.3 },
    length: { value: (coatingGeometry.boundingBox?.max.z ?? 2.3) - (coatingGeometry.boundingBox?.min.z ?? -2.3) },
  }), [coatingGeometry]);
  const coatingMaterial = useMemo(() => {
    const material = new THREE.MeshPhysicalMaterial({
      color: "#9ecfe6", roughness: 0.08, metalness: 0.1, clearcoat: 1,
      transparent: true, opacity: 0.34, depthWrite: false,
      side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    material.onBeforeCompile = (shader) => {
      shader.uniforms["coatingProgress"] = coatingUniforms.progress;
      shader.uniforms["coatingFront"] = coatingUniforms.front;
      shader.uniforms["coatingLength"] = coatingUniforms.length;
      shader.vertexShader = "varying float vCoatingZ;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvCoatingZ = position.z;");
      shader.fragmentShader = "uniform float coatingProgress; uniform float coatingFront; uniform float coatingLength; varying float vCoatingZ;\n" + shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        float panelPosition = (coatingFront - vCoatingZ) / coatingLength;
        float coverage = 1.0 - smoothstep(coatingProgress - 0.06, coatingProgress, panelPosition);
        diffuseColor.a *= coverage;
        if (diffuseColor.a < 0.001) discard;
      `);
    };
    material.customProgramCacheKey = () => "whole-car-coating-v1";
    return material;
  }, [coatingUniforms]);
  useEffect(() => () => { coatingGeometry.dispose(); coatingMaterial.dispose(); }, [coatingGeometry, coatingMaterial]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const beadGeometry = useMemo(() => {
    const geometry = new THREE.SphereGeometry(1, 12, 8);
    const positions = geometry.getAttribute("position");
    for (let i = 0; i < positions.count; i++) {
      const z = positions.getZ(i);
      // Rounded leading end and a tapered trailing end, resting flat on the paint.
      const taper = 0.72 + 0.28 * z;
      positions.setXYZ(i, positions.getX(i) * taper, positions.getY(i) * 0.48 * taper, z * 1.35);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);
  useEffect(() => () => beadGeometry.dispose(), [beadGeometry]);
  const beadForward = useMemo(() => new THREE.Vector3(), []);
  const beadRight = useMemo(() => new THREE.Vector3(), []);
  const beadMatrix = useMemo(() => new THREE.Matrix4(), []);
  const waterNormal = useMemo(() => new THREE.Vector3(), []);
  const rainTarget = useMemo(() => new THREE.Vector3(), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const rainDirection = useMemo(() => new THREE.Vector3(0.08, 2.8, 0).normalize(), []);
  const billboardRight = useMemo(() => new THREE.Vector3(), []);
  const billboardNormal = useMemo(() => new THREE.Vector3(), []);
  const billboardMatrix = useMemo(() => new THREE.Matrix4(), []);

  useLayoutEffect(() => {
    const targets: THREE.MeshPhysicalMaterial[] = [];
    car.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const list = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of list) {
        if (material instanceof THREE.MeshPhysicalMaterial && /carPaint|carbon_roof/i.test(material.name)) targets.push(material);
      }
    });
    materials.current = targets;
    return () => {
      car.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          const list = Array.isArray(object.material) ? object.material : [object.material];
          list.forEach((m) => m.dispose());
          object.geometry.dispose();
        }
      });
    };
  }, [car]);

  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { __three: { gl, scene, camera } });
    if (import.meta.env.DEV) Object.assign(window, { __coating: {
      setTime: (seconds: number) => { elapsed.current = seconds; },
      getApplicator: () => ({ position: applicator.current?.position.toArray(), rotation: applicator.current?.quaternion.toArray(), visible: applicator.current?.visible, samples: padPath.length, scale: applicator.current?.scale.x, contactVertices: padGeometry.getAttribute("position").count }),
      getWater: () => ({ paths: waterPaths.length, rainCount: rain.current?.count, beads: droplets.current?.count, carRainCount, impacts: impacts.current?.count }),
      getLayer: () => ({ visible: coatingLayer.current?.visible, count: coatingGeometry.getAttribute("position").count, progress: coatingUniforms.progress.value, bounds: coatingGeometry.boundingBox, opacity: coatingMaterial.opacity }),
      getContact: () => {
        if (!applicator.current) return null;
        applicator.current.updateMatrixWorld(true);
        const surfaces: THREE.Mesh[] = [];
        car.traverse((o) => {
          if (o instanceof THREE.Mesh && (Array.isArray(o.material) ? o.material : [o.material]).some((m) => /carPaint|carbon_roof/i.test(m.name))) surfaces.push(o);
        });
        const ray = new THREE.Raycaster();
        const position = padGeometry.getAttribute("position");
        const gaps: number[] = [];
        for (let i = 0; i < position.count; i++) {
          if (position.getY(i) >= -0.028) continue;
          const vertex = new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(applicator.current.matrixWorld);
          ray.set(new THREE.Vector3(vertex.x, 4, vertex.z), new THREE.Vector3(0, -1, 0));
          const hit = ray.intersectObjects(surfaces, false)[0];
          if (hit) gaps.push(vertex.y - hit.point.y);
        }
        return { maxGap: Math.max(...gaps), minGap: Math.min(...gaps), count: gaps.length };
      },
    } });
    return () => {
      if (import.meta.env.DEV) {
        Reflect.deleteProperty(window, "__three");
        Reflect.deleteProperty(window, "__coating");
      }
    };
  }, [gl, scene, camera, padPath, padGeometry, waterPaths, carRainCount, coatingGeometry, coatingUniforms, coatingMaterial]);

  useFrame((_, delta) => {
    if (scene.environment && readyFrames.current < 3) {
      readyFrames.current++;
      if (readyFrames.current === 3) onReady();
    }
    if (playing) elapsed.current += Math.min(delta, 0.05);
    const { visualTime: t, stage, waterTime } = coatingTiming(elapsed.current);
    if (stage !== previousStage.current) { previousStage.current = stage; onStage(stage); }
    const gloss = THREE.MathUtils.smoothstep(t, 0.5, 5.8);
    if (coatingLayer.current) {
      coatingLayer.current.visible = stage === 0;
      const progress = THREE.MathUtils.smootherstep(t, 0, 4.4);
      // The soft leading edge wraps every painted panel from front to rear.
      coatingUniforms.progress.value = progress * 1.06;
      coatingMaterial.opacity = 0.34 * (1 - THREE.MathUtils.smoothstep(t, 4.35, 4.5));
    }
    for (const material of materials.current) {
      material.clearcoat = 0.2 + gloss * 0.8;
      material.clearcoatRoughness = 0.25 - gloss * 0.22;
    }
    if (applicator.current) {
      applicator.current.visible = t < 4.4 && padPath.length > 1;
      const progress = THREE.MathUtils.smootherstep(t, 0, 4.4);
      const index = progress * (padPath.length - 1);
      const a = padPath[Math.floor(index)];
      const b = padPath[Math.min(Math.floor(index) + 1, padPath.length - 1)];
      if (a && b) {
        const blend = index - Math.floor(index);
        applicator.current.position.lerpVectors(a.point, b.point, blend);
        applicator.current.quaternion.slerpQuaternions(a.rotation, b.rotation, blend);
        const position = padGeometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < position.array.length; i++) {
          position.array[i] = THREE.MathUtils.lerp(a.contactVertices[i]!, b.contactVertices[i]!, blend);
        }
        position.needsUpdate = true;
        padGeometry.computeVertexNormals();
      }
    }
    if (shine.current) {
      shine.current.position.set(-2.5 + (t - 4.5) * 2, 2, 0.7);
      shine.current.intensity = t > 4.5 && t < 7.1 ? 6 : 0;
    }
    const wet = stage === 2 ? THREE.MathUtils.smoothstep(waterTime, 0, 0.35) * (1 - THREE.MathUtils.smoothstep(waterTime, 4.6, 4.9)) : 0;
    if (droplets.current) {
      for (let i = 0; i < waterPaths.length * BEAD_LAYERS; i++) {
        const { points, normals, radius, phase } = waterPaths[i % waterPaths.length]!;
        // Several staggered beads share each drain path, matching the incoming rain.
        const offset = Math.floor(i / waterPaths.length) * (2.2 + phase * 0.6) / RAIN_LAYERS;
        const { age, runoff: progress } = waterCycle(waterTime + offset, phase);
        const index = (0.3 * progress + 0.7 * progress * progress) * (points.length - 1);
        const a = Math.floor(index), b = Math.min(a + 1, points.length - 1);
        dummy.position.lerpVectors(points[a]!, points[b]!, index - a);
        const normal = waterNormal.lerpVectors(normals[a]!, normals[b]!, index - a).normalize();
        dummy.position.addScaledVector(normal, radius * 0.3);
        beadForward.subVectors(points[Math.min(a + 1, points.length - 1)]!, points[Math.max(0, a - 1)]!);
        beadForward.addScaledVector(normal, -beadForward.dot(normal)).normalize();
        if (beadForward.lengthSq() < 0.001) beadForward.set(0, 0, 1).addScaledVector(normal, -normal.z).normalize();
        beadRight.crossVectors(normal, beadForward).normalize();
        beadForward.crossVectors(beadRight, normal).normalize();
        beadMatrix.makeBasis(beadRight, normal, beadForward);
        dummy.quaternion.setFromRotationMatrix(beadMatrix);
        const floorFade = THREE.MathUtils.smoothstep(dummy.position.y, 0.03, 0.2);
        const birth = THREE.MathUtils.smoothstep(age, RAIN_FALL_SECONDS, RAIN_FALL_SECONDS + 0.12);
        // Keep beads visible through edge release, fading only near the floor or cycle end.
        const size = Math.max(0.00001, radius * 1.25 * wet * birth * floorFade * (1 - THREE.MathUtils.smoothstep(progress, 0.96, 1)));
        dummy.scale.set(size, size, size * (1 + progress * 0.25));
        dummy.updateMatrix();
        droplets.current?.setMatrixAt(i, dummy.matrix);
      }
      droplets.current.instanceMatrix.needsUpdate = true;
    }
    if (rain.current) {
      for (let i = 0; i < rainCount; i++) {
        const path = waterPaths[i % waterPaths.length];
        const isCar = i < carRainCount && path;
        // Stagger multiple incoming drops at every sampled panel, not just around the car.
        const phase = isCar ? path.phase : (i * 0.6180339) % 1;
        const layerOffset = isCar ? Math.floor(i / waterPaths.length) * (2.2 + phase * 0.6) / RAIN_LAYERS : 0;
        const cycle = waterCycle(waterTime + layerOffset, phase);
        const target = isCar ? path.points[0]! : rainTarget.set((i % 2 ? -1 : 1) * (1.4 + ((i * 0.754877) % 1) * 1.4), 0, ((i * 0.56984) % 1 - 0.5) * 6);
        const falling = isCar ? cycle.falling : true;
        const fall = isCar ? cycle.fall : ((waterTime / RAIN_FALL_SECONDS + phase) % 1);
        dummy.position.copy(target);
        dummy.position.y += (1 - fall) * 2.8;
        dummy.position.x += (1 - fall) * 0.08;
        // Face the viewer without rotating the rain away from world gravity.
        billboardNormal.copy(camera.position).sub(dummy.position).normalize();
        billboardRight.crossVectors(rainDirection, billboardNormal).normalize();
        billboardNormal.crossVectors(billboardRight, rainDirection).normalize();
        billboardMatrix.makeBasis(billboardRight, rainDirection, billboardNormal);
        dummy.quaternion.setFromRotationMatrix(billboardMatrix);
        const fade = THREE.MathUtils.smoothstep(fall, 0, 0.06) * (1 - THREE.MathUtils.smoothstep(fall, 0.98, 1));
        const scale = falling ? Math.max(0.00001, wet * fade) : 0.00001;
        dummy.scale.set((0.006 + (i % 3) * 0.001) * scale, (0.09 + (i % 7) * 0.012) * scale, 1);
        dummy.updateMatrix();
        rain.current.setMatrixAt(i, dummy.matrix);
        if (isCar && impacts.current) {
          const impactAge = cycle.age - RAIN_FALL_SECONDS;
          const progress = Math.max(0, Math.min(impactAge / IMPACT_SECONDS, 1));
          const strength = impactAge >= 0 && impactAge < IMPACT_SECONDS ? wet * Math.sin(progress * Math.PI) : 0;
          const normal = path.normals[0]!;
          dummy.position.copy(target).addScaledVector(normal, 0.004);
          // Brief, tiny expanding crowns sit directly on the struck panel.
          dummy.quaternion.setFromUnitVectors(up, normal);
          const radius = (0.006 + progress * 0.015) * Math.max(strength, 0.00001);
          dummy.scale.set(radius, radius, radius);
          dummy.updateMatrix();
          impacts.current.setMatrixAt(i, dummy.matrix);
        }
      }
      rain.current.instanceMatrix.needsUpdate = true;
      if (impacts.current) impacts.current.instanceMatrix.needsUpdate = true;
    }
  });

  return <>
    <primitive object={car} />
    <mesh name="Whole-car coating film" ref={coatingLayer} geometry={coatingGeometry} material={coatingMaterial} renderOrder={1} />
    <group ref={applicator} scale={0.8}>
      <RoundedBox args={[0.27, 0.06, 0.18]} radius={0.015} smoothness={3} position={[0, 0.013, 0]}>
        <meshStandardMaterial color="#65b4e6" roughness={0.95} />
      </RoundedBox>
      <mesh geometry={padGeometry}>
        <meshStandardMaterial color="#858e96" roughness={0.98} />
      </mesh>
      <RoundedBox args={[0.272, 0.009, 0.182]} radius={0.004} smoothness={2} position={[0, -0.011, 0]}>
        <meshStandardMaterial color="#378dc8" roughness={1} />
      </RoundedBox>
    </group>
    <pointLight ref={shine} distance={5} decay={2} color="#d3eaff" />
    <instancedMesh ref={droplets} args={[beadGeometry, undefined, waterPaths.length * BEAD_LAYERS]} frustumCulled={false}>
      <meshPhysicalMaterial color="#8fc9ef" metalness={0} roughness={0.065} clearcoat={1} clearcoatRoughness={0.03} transparent opacity={0.72} depthWrite={false} envMapIntensity={1.3} />
    </instancedMesh>
    <instancedMesh ref={impacts} args={[undefined, undefined, carRainCount]} frustumCulled={false} renderOrder={1}>
      <sphereGeometry args={[1, 10, 6, 0, Math.PI * 2, Math.PI * 0.32, Math.PI * 0.18]} />
      <meshBasicMaterial color="#79bbee" transparent opacity={0.08} depthWrite={false} side={THREE.DoubleSide} />
    </instancedMesh>
    <instancedMesh ref={rain} args={[undefined, undefined, rainCount]} frustumCulled={false} renderOrder={2}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial transparent depthWrite={false} side={THREE.DoubleSide}
        vertexShader={`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`}
        fragmentShader={`varying vec2 vUv; void main() { float width = mix(0.25, 0.08, vUv.y); float edge = 1.0 - smoothstep(0.0, width, abs(vUv.x - 0.5)); float head = smoothstep(0.0, 0.12, vUv.y); float tail = 1.0 - smoothstep(0.18, 1.0, vUv.y); gl_FragColor = vec4(0.28, 0.57, 0.82, edge * head * tail * 0.3); }`}
      />
    </instancedMesh>
  </>;
}

function CameraFraming() {
  const { camera, size } = useThree();
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      // Keep the close-up car inside the narrower phone frame without enabling zoom.
      camera.fov = size.width / size.height < 1.6 ? 68 : 46;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.width, size.height]);
  return null;
}

function WoodenGarageFloor() {
  const sourceTexture = useTexture(woodAsset.url);
  const floorTexture = useMemo(() => {
    const texture = sourceTexture.clone();
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(10.4, 5.8);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }, [sourceTexture]);
  useEffect(() => () => floorTexture.dispose(), [floorTexture]);
  return <mesh rotation-x={-Math.PI / 2} name="Enclosed garage floor" position={[0, -0.015, 0.7]} receiveShadow>
    <planeGeometry args={[10.4, 11.6]} />
    <meshStandardMaterial map={floorTexture} bumpMap={floorTexture} bumpScale={0.004} metalness={0} roughness={0.65} />
  </mesh>;
}

export default function PorscheCoatingScene(props: PorscheCoatingSceneProps) {
  return <Canvas key="full-car-interior-camera" shadows dpr={[1, 1.5]} camera={{ position: [0, 1.65, 4.7], fov: 46, near: 0.1, far: 45 }} gl={{ antialias: true, alpha: false }}>
    <CameraFraming />
    <color attach="background" args={["#0b111a"]} />
    <fog attach="fog" args={["#0b111a", 12, 40]} />
    <Environment resolution={128}>
      <CoatingGarageLights />
      <Lightformer intensity={3} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer intensity={2} color="#b8d5ee" position={[-4, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
      <Lightformer intensity={2} position={[4, 3, -2]} rotation-y={-Math.PI / 2} scale={[7, 2, 1]} />
    </Environment>
    <directionalLight position={[3, 7, 5]} intensity={2.5} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.025} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={0.5} shadow-camera-far={18} />
    <Suspense fallback={null}><WoodenGarageFloor /></Suspense>
    <Suspense fallback={null}><CoatingGarageBackdrop /></Suspense>
    <Suspense fallback={null}><Porsche {...props} /></Suspense>
    <OrbitControls key="unrestricted-full-orbit" makeDefault target={[0, 0.8, 0.35]} enablePan={false} enableZoom={false} minAzimuthAngle={-Infinity} maxAzimuthAngle={Infinity} minPolarAngle={1.12} maxPolarAngle={1.48} />
    <EffectComposer multisampling={0}>
      <Bloom luminanceThreshold={2} luminanceSmoothing={0.2} intensity={0.18} mipmapBlur />
      <Vignette darkness={0.3} offset={0.3} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  </Canvas>;
}
