import * as THREE from "three";
import gsap from "gsap";
import { useRef, useMemo, useState, Suspense, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { SphereGeometry, MeshBasicMaterial, Group } from "three";
import { Text, useTexture } from "@react-three/drei";
import { CountryMixedPosition } from "@/types";
import { CountryPoint } from "./CountryPoint";

interface GlobeProps {
  countries: CountryMixedPosition[];
  selectedCountry: CountryMixedPosition | null;
  onCountrySelect: (country: CountryMixedPosition | null) => void;
  theme: "light" | "dark";
}

const GlobeWithTexture: React.FC<GlobeProps> = ({
  countries,
  selectedCountry,
  onCountrySelect,
  theme,
}) => {
  const worldTexture = useTexture("/textures/earthmap.jpeg");
  const globeRef = useRef<Group>(null);
  const { camera } = useThree();
  const [visibleCountries, setVisibleCountries] = useState<Set<string>>(() => {
    return new Set(countries.map((country) => country.cca3));
  });

  const updateVisibleCountries = () => {
    if (!globeRef.current) return;
    const newVisible = new Set<string>();

    const cameraPosition = new THREE.Vector3();
    camera.getWorldPosition(cameraPosition);

    const rotationAngle = -globeRef.current.rotation.y;
    const rotationMatrix = new THREE.Matrix4().makeRotationY(rotationAngle);
    cameraPosition.applyMatrix4(rotationMatrix);

    for (const c of countries) {
      const dot = c.position.dot(cameraPosition);
      if (dot > 0) {
        newVisible.add(c.cca3);
      }
    }
    setVisibleCountries(newVisible);
  };

  const sphereGeometry = useMemo(() => new SphereGeometry(1, 64, 32), []);

  const globeMaterial = useMemo(() => {
    try {
      if (worldTexture) {
        return new MeshBasicMaterial({
          map: worldTexture,
          transparent: false,
        });
      }
    } catch (error) {
      console.log("Error using texture, fallback to color");
    }

    return new MeshBasicMaterial({
      color: theme === "dark" ? "#27391C" : "#1F7D53",
      transparent: false,
    });
  }, [worldTexture, theme]);

  useEffect(() => {
    if (!selectedCountry || !globeRef.current) return;

    const newCameraPos = selectedCountry.position;

    const rotationAngle = globeRef.current.rotation.y;
    const rotationMatrix = new THREE.Matrix4().makeRotationY(rotationAngle);
    newCameraPos.applyMatrix4(rotationMatrix);

    gsap.to(camera.position, {
      x: newCameraPos.x,
      y: newCameraPos.y,
      z: newCameraPos.z,
      duration: 2,
      ease: "power3.inOut",
    });
  }, [selectedCountry]);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.03;
    }
    updateVisibleCountries();
  });

  return (
    <group>
      <group ref={globeRef}>
        <mesh geometry={sphereGeometry}>
          <primitive object={globeMaterial} />
        </mesh>

        {countries.map((country) => (
          <CountryPoint
            isSelected={selectedCountry?.cca3 === country.cca3}
            position={country.position}
            country={country}
            handleCountryClick={onCountrySelect}
            theme={theme}
            isVisible={visibleCountries.has(country.cca3)}
          />
        ))}
      </group>

      <Text
        position={[0, 1.5, 0]}
        fontSize={0.2}
        color={theme === "dark" ? "#ffffff" : "#333333"}
        anchorX="center"
        anchorY="middle"
      >
        Interactive Country Explorer
      </Text>
    </group>
  );
};

export const Globe: React.FC<GlobeProps> = (props) => {
  return (
    <Suspense
      fallback={
        <mesh>
          <sphereGeometry args={[1, 32, 16]} />
          <meshBasicMaterial color="#e3f2fd" />
        </mesh>
      }
    >
      <GlobeWithTexture {...props} />
    </Suspense>
  );
};
