import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox, useGLTF } from "@react-three/drei";
import { EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import modelAsset from "@/assets/models/porsche-gt3rs-final.glb.asset.json";

type Props = { playing: boolean; onReady: () => void; onStage: (stage: number) => void };

function Porsche({ playing, onReady, onStage }: Props) {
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
  const shine = useRef<THREE.PointLight>(null);
  const elapsed = useRef(0);
  const previousStage = useRef(-1);
  const readyFrames = useRef(0);
  const points = useMemo(() => {
    car.updateMatrixWorld(true);
    const ray = new THREE.Raycaster();
    const down = new THREE.Vector3(0, -1, 0);
    const result: { point: THREE.Vector3; normal: THREE.Vector3; radius: number; drift: number }[] = [];
    const meshes: THREE.Mesh[] = [];
    car.traverse((o) => {
      if (o instanceof THREE.Mesh && !/glass|wheel|tire|LED|artwork/i.test(o.name)) meshes.push(o);
    });
    for (let i = 0; i < 64; i++) {
      const x = ((i * 0.6180339) % 1 - 0.5) * 1.7;
      const z = ((i * 0.381966) % 1 - 0.5) * 3.5;
      ray.set(new THREE.Vector3(x, 4, z), down);
      const hit = ray.intersectObjects(meshes, false)[0];
      if (!hit || !hit.face || hit.point.y < 0.65) continue;
      const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
      if (normal.y < 0.35) continue;
      result.push({ point: hit.point.clone().addScaledVector(normal, 0.009), normal, radius: 0.014 + (i % 7) * 0.0027, drift: i % 2 ? 1 : -1 });
    }
    return result;
  }, [car]);
  const padPath = useMemo(() => {
    const ray = new THREE.Raycaster();
    return Array.from({ length: 45 }, (_, i) => {
      const x = -0.48 + i / 44 * 0.96;
      ray.set(new THREE.Vector3(x, 4, 1.35), new THREE.Vector3(0, -1, 0));
      const hit = ray.intersectObject(car, true)[0];
      return hit ? hit.point.clone().add(new THREE.Vector3(0, 0.045, 0)) : new THREE.Vector3(x, 1, 1.35);
    });
  }, [car]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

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
        }
      });
    };
  }, [car]);

  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { __three: { gl, scene, camera } });
    if (import.meta.env.DEV) Object.assign(window, { __coating: { setTime: (seconds: number) => { elapsed.current = seconds; } } });
    return () => {
      if (import.meta.env.DEV) {
        Reflect.deleteProperty(window, "__three");
        Reflect.deleteProperty(window, "__coating");
      }
    };
  }, [gl, scene, camera]);

  useFrame((_, delta) => {
    if (scene.environment && readyFrames.current < 3) {
      readyFrames.current++;
      if (readyFrames.current === 3) onReady();
    }
    if (playing) elapsed.current += Math.min(delta, 0.05);
    const t = elapsed.current % 10;
    const stage = t < 4.5 ? 0 : t < 7.1 ? 1 : 2;
    if (stage !== previousStage.current) { previousStage.current = stage; onStage(stage); }
    const gloss = THREE.MathUtils.smoothstep(t, 0.5, 5.8);
    for (const material of materials.current) {
      material.clearcoat = 0.2 + gloss * 0.8;
      material.clearcoatRoughness = 0.25 - gloss * 0.22;
    }
    if (applicator.current) {
      applicator.current.visible = t > 0.1 && t < 4.4;
      const progress = (Math.sin(t * 2.5 - Math.PI / 2) + 1) / 2;
      const point = padPath[Math.round(progress * 44)];
      if (point) applicator.current.position.copy(point);
    }
    if (shine.current) {
      shine.current.position.set(-2.5 + (t - 4.5) * 2, 2, 0.7);
      shine.current.intensity = t > 4.5 && t < 7.1 ? 6 : 0;
    }
    if (droplets.current) {
      // Keep the material compiled from the first frame; near-zero scale hides the drops until the water stage.
      const appear = THREE.MathUtils.smoothstep(t, 7.1, 7.7);
      const roll = THREE.MathUtils.smoothstep(t, 8.4, 9.8);
      points.forEach(({ point, normal, radius, drift }, i) => {
        dummy.position.copy(point);
        dummy.position.x += drift * roll * (0.08 + (i % 4) * 0.02);
        dummy.position.y -= roll * roll * (0.12 + (i % 5) * 0.025);
        dummy.position.z += roll * (0.1 + (i % 3) * 0.05);
        dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
        const scale = Math.max(0.00001, radius * appear * (1 - THREE.MathUtils.smoothstep(t, 9.5, 10)));
        dummy.scale.set(scale, scale * 0.7, scale);
        dummy.updateMatrix();
        droplets.current?.setMatrixAt(i, dummy.matrix);
      });
      droplets.current.instanceMatrix.needsUpdate = true;
    }
  });

  return <>
    <primitive object={car} />
    <group ref={applicator}>
      <RoundedBox args={[0.27, 0.06, 0.18]} radius={0.015} smoothness={3} position={[0, 0.013, 0]}>
        <meshStandardMaterial color="#65b4e6" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[0.265, 0.025, 0.175]} radius={0.009} smoothness={3} position={[0, -0.028, 0]}>
        <meshStandardMaterial color="#858e96" roughness={0.98} />
      </RoundedBox>
      <RoundedBox args={[0.272, 0.009, 0.182]} radius={0.004} smoothness={2} position={[0, -0.011, 0]}>
        <meshStandardMaterial color="#378dc8" roughness={1} />
      </RoundedBox>
    </group>
    <pointLight ref={shine} distance={5} decay={2} color="#d3eaff" />
    <instancedMesh ref={droplets} args={[undefined, undefined, points.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 16, 10]} />
      <meshPhysicalMaterial color="#d5e9ed" metalness={0.15} roughness={0.025} clearcoat={1} clearcoatRoughness={0} transparent opacity={0.8} envMapIntensity={2} />
    </instancedMesh>
  </>;
}

export default function PorscheCoatingScene(props: Props) {
  const floorTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const context = canvas.getContext("2d");
    if (context) {
      const image = context.createImageData(128, 128);
      for (let i = 0; i < image.data.length; i += 4) {
        const value = 110 + ((i * 17) % 29);
        image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
        image.data[i + 3] = 255;
      }
      context.putImageData(image, 0, 0);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(40, 40);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => floorTexture.dispose(), [floorTexture]);
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [5.8, 3.7, 6.3], fov: 36, near: 0.1, far: 45 }} gl={{ antialias: true, alpha: false }}>
    <color attach="background" args={["#0b111a"]} />
    <fog attach="fog" args={["#0b111a", 12, 40]} />
    <Environment resolution={128}>
      <Lightformer intensity={3} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer intensity={2} color="#b8d5ee" position={[-4, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
      <Lightformer intensity={2} position={[4, 3, -2]} rotation-y={-Math.PI / 2} scale={[7, 2, 1]} />
    </Environment>
    <directionalLight position={[3, 7, 5]} intensity={2.5} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.025} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={0.5} shadow-camera-far={18} />
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.015, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} /><meshStandardMaterial color="#202c3c" map={floorTexture} metalness={0.3} roughness={0.5} />
    </mesh>
    <gridHelper args={[20, 40, "#263747", "#192530"]} position={[0, -0.012, 0]} />
    <Suspense fallback={null}><Porsche {...props} /></Suspense>
    <OrbitControls makeDefault target={[0, 0.7, 0]} enablePan={false} minDistance={5} maxDistance={11} minPolarAngle={0.35} maxPolarAngle={Math.PI / 2 - 0.04} zoomSpeed={0.45} />
    <EffectComposer multisampling={0}>
      <Vignette darkness={0.3} offset={0.3} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  </Canvas>;
}
