import { useEffect, useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import logo from "@/assets/photos/logo.png.asset.json";

export function CoatingGarageBackdrop() {
  const logoTexture = useTexture(logo.url);
  const brickTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#35302d";
    context.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      for (let column = -1; column < 5; column++) {
        const x = column * 128 + (row % 2) * 64;
        const y = row * 64;
        const variation = ((row * 19 + column * 7) % 13 + 13) % 13;
        context.fillStyle = `rgb(${78 + variation},${49 + variation},${39 + variation})`;
        context.fillRect(x + 3, y + 3, 122, 58);
        context.fillStyle = "rgba(170,130,100,0.18)";
        context.fillRect(x + 4, y + 4, 120, 2);
        for (let grain = 0; grain < 85; grain++) {
          context.fillStyle = grain % 2 ? "rgba(0,0,0,0.12)" : "rgba(180,150,120,0.1)";
          context.fillRect(x + 5 + (grain * 37 % 116), y + 6 + (grain * 19 % 50), 3, 2);
        }
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(5, 2.5);
    return texture;
  }, []);
  useEffect(() => () => brickTexture.dispose(), [brickTexture]);
  return <group name="Brick wall and company neon sign" position={[0, 0, -3.6]}>
    <mesh position={[0, 3, 0]} receiveShadow>
      <boxGeometry args={[18, 6, 0.2]} />
      <meshStandardMaterial map={brickTexture} bumpMap={brickTexture} bumpScale={0.035} roughness={0.95} />
    </mesh>
    <mesh position={[0, 2.35, 0.16]}>
      <boxGeometry args={[2.8, 2.4, 0.08]} />
      <meshStandardMaterial color="#080e17" metalness={0.3} roughness={0.4} />
    </mesh>
    <mesh name="The Detail Shop LED neon logo" position={[0, 2.35, 0.21]}>
      <planeGeometry args={[2.55, 2.21]} />
      <meshStandardMaterial map={logoTexture} emissiveMap={logoTexture} emissive="#8acfff" emissiveIntensity={2.2} transparent alphaTest={0.05} roughness={0.4} />
    </mesh>
    <pointLight position={[0, 2.35, 0.6]} color="#389fff" intensity={9} distance={5} decay={2} />
    <pointLight position={[-4, 3.5, 2]} color="#e0d3c1" intensity={12} distance={10} decay={2} />
  </group>;
}