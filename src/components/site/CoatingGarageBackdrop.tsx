import { useEffect, useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import logo from "@/assets/photos/revised-detail-shop-crest-4k.png.asset.json";
import wall from "@/assets/photos/vertical-charcoal-shiplap.png.asset.json";

export function CoatingGarageLights() {
  const geometry = useMemo(() => {
    const edges = new Map<string, [THREE.Vector3, THREE.Vector3]>();
    const addEdge = (a: THREE.Vector3, b: THREE.Vector3) => {
      const key = [a, b].map(v => `${v.x.toFixed(3)},${v.z.toFixed(3)}`).sort().join("|");
      edges.set(key, [a, b]);
    };
    const radius = 0.8;
    for (let column = 0; column < 5; column++) {
      for (let row = 0; row < 3; row++) {
        const x = (column - 2) * radius * 1.5;
        const z = (row - 1 + (column % 2) * 0.5 - 0.25) * radius * Math.sqrt(3);
        for (let side = 0; side < 6; side++) {
          const a = side * Math.PI / 3, b = (side + 1) * Math.PI / 3;
          addEdge(new THREE.Vector3(x + radius * Math.cos(a), 0, z + radius * Math.sin(a)), new THREE.Vector3(x + radius * Math.cos(b), 0, z + radius * Math.sin(b)));
        }
      }
    }
    const corners = [new THREE.Vector3(-3.55, 0, -3.05), new THREE.Vector3(3.55, 0, -3.05), new THREE.Vector3(3.55, 0, 3.05), new THREE.Vector3(-3.55, 0, 3.05)];
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i], b = corners[(i + 1) % corners.length];
      if (a && b) addEdge(a, b);
    }
    const positions: number[] = [], normals: number[] = [];
    for (const [a, b] of edges.values()) {
      const direction = b.clone().sub(a);
      const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), direction.clone().normalize());
      const matrix = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), rotation, new THREE.Vector3(1, 1, 1));
      const tube = new THREE.BoxGeometry(direction.length(), 0.045, 0.045);
      const expanded = tube.toNonIndexed();
      expanded.applyMatrix4(matrix);
      positions.push(...expanded.getAttribute("position").array);
      normals.push(...expanded.getAttribute("normal").array);
      tube.dispose(); expanded.dispose();
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    merged.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    return merged;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh name="White honeycomb LED ceiling with rectangular border" geometry={geometry} position={[0, 3.63, -0.15]}>
    <meshStandardMaterial color="#ffffff" emissive="#eef5ff" emissiveIntensity={3} roughness={0.3} />
  </mesh>;
}

export function CoatingGarageBackdrop() {
  const logoTexture = useTexture(logo.url);
  useEffect(() => { logoTexture.colorSpace = THREE.SRGBColorSpace; logoTexture.anisotropy = 8; logoTexture.needsUpdate = true; }, [logoTexture]);
  const sourceTexture = useTexture(wall.url);
  const brickTexture = useMemo(() => {
    const texture = sourceTexture.clone();
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    // Eight vertical boards per tile keep each board about 20 cm wide.
    texture.repeat.set(6.5, 1.9);
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }, [sourceTexture]);
  const sideBrickTexture = useMemo(() => {
    const texture = brickTexture.clone();
    texture.repeat.set(7.25, 1.9);
    texture.needsUpdate = true;
    return texture;
  }, [brickTexture]);
  useEffect(() => () => { brickTexture.dispose(); sideBrickTexture.dispose(); }, [brickTexture, sideBrickTexture]);
  return <group name="Fully enclosed box-shaped garage" position={[0, 0, -5.0]}>
    <mesh name="Garage back wall" position={[0, 1.9, 0]} receiveShadow>
      <boxGeometry args={[10.4, 3.8, 0.2]} />
      <meshStandardMaterial map={brickTexture} bumpMap={brickTexture} bumpScale={0.008} roughness={0.95} />
    </mesh>
    <mesh name="Garage front wall" position={[0, 1.9, 11.4]} rotation-y={Math.PI} receiveShadow>
      <boxGeometry args={[10.4, 3.8, 0.2]} />
      <meshStandardMaterial map={brickTexture} bumpMap={brickTexture} bumpScale={0.008} roughness={0.95} />
    </mesh>
    <mesh name="Garage left wall" position={[-5.2, 1.9, 5.7]} rotation-y={Math.PI / 2} receiveShadow>
      <boxGeometry args={[11.6, 3.8, 0.2]} />
      <meshStandardMaterial map={sideBrickTexture} bumpMap={sideBrickTexture} bumpScale={0.008} roughness={0.95} />
    </mesh>
    <mesh name="Garage right wall" position={[5.2, 1.9, 5.7]} rotation-y={-Math.PI / 2} receiveShadow>
      <boxGeometry args={[11.6, 3.8, 0.2]} />
      <meshStandardMaterial map={sideBrickTexture} bumpMap={sideBrickTexture} bumpScale={0.008} roughness={0.95} />
    </mesh>
    {[0.125, 11.275].map((z, index) => <mesh key={z} name={index === 0 ? "Garage back baseboard" : "Garage front baseboard"} position={[0, 0.07, z]} receiveShadow>
      <boxGeometry args={[10.2, 0.16, 0.06]} />
      <meshStandardMaterial color="#303233" roughness={0.95} />
    </mesh>)}
    {[-5.065, 5.065].map((x, index) => <mesh key={x} name={index === 0 ? "Garage left baseboard" : "Garage right baseboard"} position={[x, 0.07, 5.7]} receiveShadow>
      <boxGeometry args={[0.06, 0.16, 11.09]} />
      <meshStandardMaterial color="#303233" roughness={0.95} />
    </mesh>)}
    <mesh name="Garage ceiling" position={[0, 3.8, 5.7]} rotation-x={Math.PI / 2} receiveShadow>
      <boxGeometry args={[10.4, 11.6, 0.2]} />
      <meshStandardMaterial color="#222c38" roughnessMap={brickTexture} bumpMap={brickTexture} bumpScale={0.015} metalness={0.35} roughness={0.7} />
    </mesh>
    {[0.5, 2.6, 4.7, 6.8].map(z => <mesh key={z} position={[0, 3.75, z]}>
      <boxGeometry args={[10.4, 0.16, 0.12]} />
      <meshStandardMaterial color="#121c29" metalness={0.5} roughness={0.55} />
    </mesh>)}
    {[-5.2, 5.2].map(x => <group key={x}>
      <mesh position={[x, 1.9, 11.4]} rotation-y={x < 0 ? Math.PI / 2 : -Math.PI / 2}>
        <planeGeometry args={[0.18, 3.8]} />
        <meshStandardMaterial color="#273649" metalness={0.6} roughness={0.4} polygonOffset polygonOffsetFactor={-1} polygonOffsetUnits={-1} />
      </mesh>
    </group>)}
    <group position={[0, 0, 5.0]}><CoatingGarageLights /></group>
    <mesh name="Garage front lintel" position={[0, 3.8, 11.4]}>
      <boxGeometry args={[10.54, 0.2, 0.18]} />
      <meshStandardMaterial color="#273649" metalness={0.6} roughness={0.4} />
    </mesh>
    <mesh name="The Detail Shop printed sign" position={[0, 2.35, 0.21]}>
      <planeGeometry args={[2.55, 1.89]} />
      <meshBasicMaterial map={logoTexture} transparent alphaTest={0.05} toneMapped={false} />
    </mesh>
    <pointLight position={[-2.4, 3.5, 3.45]} color="#eef5ff" intensity={16} distance={10} decay={2} />
    <pointLight position={[2.4, 3.5, 3.45]} color="#eef5ff" intensity={16} distance={10} decay={2} />
  </group>;
}