import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EmberParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
}

function EmberSystem({ count = 50 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const particlesRef = useRef<EmberParticle[]>([]);

  // Initialize particles
  const particles = useMemo(() => {
    const arr: EmberParticle[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          Math.random() * 0.03 + 0.01,
          (Math.random() - 0.5) * 0.01
        ),
        life: Math.random() * 100,
        maxLife: 100 + Math.random() * 100,
        size: Math.random() * 0.15 + 0.05
      });
    }
    particlesRef.current = arr;
    return arr;
  }, [count]);

  // Create geometry and material
  const [geometry, material] = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const opacities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = particles[i].position.x;
      positions[i * 3 + 1] = particles[i].position.y;
      positions[i * 3 + 2] = particles[i].position.z;
      sizes[i] = particles[i].size;
      
      // Ember colors: orange to yellow to red
      const colorChoice = Math.random();
      if (colorChoice < 0.33) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0.4 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.1;
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0.6 + Math.random() * 0.4;
        colors[i * 3 + 2] = 0.2;
      } else {
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.1;
      }
      
      opacities[i] = Math.random() * 0.5 + 0.3;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        attribute float opacity;
        varying vec3 vColor;
        varying float vOpacity;
        uniform float uTime;
        uniform float uPixelRatio;
        
        void main() {
          vColor = color;
          vOpacity = opacity;
          
          vec3 pos = position;
          pos.x += sin(uTime * 0.5 + position.y) * 0.1;
          pos.z += cos(uTime * 0.3 + position.x) * 0.05;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = size * uPixelRatio * (300.0 / -mvPosition.z);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vOpacity;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float glow = 1.0 - dist * 2.0;
          glow = pow(glow, 1.5);
          
          gl_FragColor = vec4(vColor, vOpacity * glow);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    return [geo, mat];
  }, [particles, count]);

  // Animation loop
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const opacities = meshRef.current.geometry.attributes.opacity.array as Float32Array;
    
    material.uniforms.uTime.value = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const particle = particlesRef.current[i];
      
      // Update position
      particle.position.add(particle.velocity);
      particle.life += 1;
      
      // Reset particle if it dies or goes too high
      if (particle.life > particle.maxLife || particle.position.y > 12) {
        particle.position.set(
          (Math.random() - 0.5) * 20,
          -10,
          (Math.random() - 0.5) * 10
        );
        particle.life = 0;
        particle.velocity.y = Math.random() * 0.03 + 0.01;
      }
      
      // Update geometry
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
      
      // Flicker effect
      opacities[i] = 0.3 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.2 + Math.random() * 0.1;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.geometry.attributes.opacity.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geometry} material={material} />
  );
}

// Parchment texture background overlay
function ParchmentOverlay() {
  return (
    <div 
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `
          radial-gradient(ellipse at 30% 20%, rgba(212, 175, 55, 0.03) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 80%, rgba(139, 69, 19, 0.02) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%, rgba(245, 230, 200, 0.01) 0%, transparent 70%)
        `,
        mixBlendMode: 'overlay'
      }}
    />
  );
}

export function FloatingEmbersBackground() {
  return (
    <div className="fixed inset-0 z-0">
      {/* Dark base gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, 
              #0f0f14 0%, 
              #1a1a2e 30%, 
              #0f0f14 70%,
              #1a1a2e 100%
            )
          `
        }}
      />
      
      {/* Three.js Canvas */}
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        <EmberSystem count={60} />
      </Canvas>
      
      {/* Parchment overlay */}
      <ParchmentOverlay />
      
      {/* Vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(15, 15, 20, 0.4) 100%)',
          boxShadow: 'inset 0 0 150px rgba(0, 0, 0, 0.5)'
        }}
      />
    </div>
  );
}

// Simpler CSS-based ember fallback for mobile
export function CSSFloatingEmbers() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, 
              #0f0f14 0%, 
              #1a1a2e 30%, 
              #0f0f14 70%,
              #1a1a2e 100%
            )
          `
        }}
      />
      
      {/* CSS Embers */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-ember animate-ember"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '-10px',
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
            opacity: 0.4 + Math.random() * 0.4,
            boxShadow: '0 0 6px 2px rgba(255, 107, 53, 0.6)'
          }}
        />
      ))}
      
      {/* Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(15, 15, 20, 0.4) 100%)',
          boxShadow: 'inset 0 0 150px rgba(0, 0, 0, 0.5)'
        }}
      />
    </div>
  );
}
