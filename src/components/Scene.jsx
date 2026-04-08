import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, Float, Sparkles, Center } from '@react-three/drei';
import * as THREE from 'three';

const ToothModel = () => {
  const group = useRef();
  const scroll = useScroll();
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;

  // Create a perfectly seamless, stylized 2D Tooth Shape to be extruded
  const toothShape = useMemo(() => {
    const shape = new THREE.Shape();
    // Top Left Cusp
    shape.moveTo(-1.0, 1.0);
    // Dip down to top center
    shape.bezierCurveTo(-0.5, 1.3, -0.2, 0.6, 0, 0.6);
    // Up to Top Right Cusp
    shape.bezierCurveTo(0.2, 0.6, 0.5, 1.3, 1.0, 1.0);
    // Right wall curving down to waist
    shape.bezierCurveTo(1.4, 0.5, 1.1, -0.2, 0.8, -0.5);
    // Down to tip of right root
    shape.bezierCurveTo(1.0, -1.8, 0.8, -2.2, 0.5, -2.2);
    // Curve into the root "crotch"
    shape.bezierCurveTo(0.3, -2.2, 0.2, -1.2, 0, -1.2);
    // Curve down to tip of left root
    shape.bezierCurveTo(-0.2, -1.2, -0.3, -2.2, -0.5, -2.2);
    // Up to waist from left root
    shape.bezierCurveTo(-0.8, -2.2, -1.0, -1.8, -0.8, -0.5);
    // Left wall curving up to Top Left Cusp
    shape.bezierCurveTo(-1.1, -0.2, -1.4, 0.5, -1.0, 1.0);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.6,
    bevelEnabled: true,
    bevelSegments: 24, // High segments for perfectly smooth curves
    steps: 2,
    bevelSize: 0.4,    // Puffs out the shape to make it look like a 3D pill/cushion
    bevelThickness: 0.4,
  }), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const offset = scroll.offset;

    // Continuous elegant rotation
    group.current.rotation.y += delta * 0.2;
    // Add dynamic interactive pitch and roll based on scroll
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, Math.sin(offset * Math.PI * 2) * 0.2, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, Math.cos(offset * Math.PI * 2) * 0.1, 0.05);

    // Responsive boundaries for X position
    const rightX = isMobile ? 1.0 : 2.8;
    const leftX = isMobile ? -1.0 : -2.8;

    let targetX = 0;
    let targetY = 0;
    let targetScale = isMobile ? 0.4 : 0.6; // Shape is large, so base scale down

    // Map scroll offset to precise coordinates
    if (offset < 0.15) {
      // Page 1: Hero
      targetX = rightX;
      targetY = isMobile ? 2.5 : 0.5;
      targetScale = isMobile ? 0.45 : 0.7;
    } else if (offset < 0.4) {
      // Page 2: Services
      targetX = leftX;
      targetY = isMobile ? 1.0 : -0.5;
      targetScale = isMobile ? 0.35 : 0.6;
    } else if (offset < 0.65) {
      // Page 3: About
      targetX = rightX;
      targetY = isMobile ? 2.0 : 0.0;
      targetScale = isMobile ? 0.35 : 0.6;
    } else if (offset < 0.85) {
      // Page 4: Location
      targetX = leftX;
      targetY = isMobile ? 1.5 : -1.0;
      targetScale = isMobile ? 0.35 : 0.5;
    } else {
      // Page 5: CTA
      targetX = 0;
      targetY = isMobile ? 1.0 : 0;
      targetScale = isMobile ? 0.5 : 0.8;
    }

    // Smooth physics dampening for butter-smooth movement
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 3, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 3, delta);
    
    group.current.scale.x = THREE.MathUtils.damp(group.current.scale.x, targetScale, 4, delta);
    group.current.scale.y = THREE.MathUtils.damp(group.current.scale.y, targetScale, 4, delta);
    group.current.scale.z = THREE.MathUtils.damp(group.current.scale.z, targetScale, 4, delta);
  });

  return (
    <group ref={group}>
      <Center>
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[toothShape, extrudeSettings]} />
          {/* Glassy, glossy ceramic material */}
          <meshPhysicalMaterial 
            color="#ffffff"
            roughness={0.05}        // Very smooth
            metalness={0.1}         // Slight metallic shine
            clearcoat={1.0}         // Deep ceramic glaze reflection
            clearcoatRoughness={0.05}
            envMapIntensity={2.0}   // Reflect the environment beautifully
          />
        </mesh>
      </Center>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <Float
        speed={1.5} 
        rotationIntensity={0.5} 
        floatIntensity={1.5}
        floatingRange={[-0.3, 0.3]}
      >
        <ToothModel />
      </Float>

      {/* Floating particles to emphasize the premium feel */}
      <Sparkles 
        count={80} 
        scale={8} 
        size={3} 
        speed={0.3} 
        opacity={0.3} 
        color="#e91e63"
      />
    </>
  );
};

export default Scene;
