import { FC } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Globe } from "./Globe";
import { CountryMixedPosition } from "@/types";

interface GlobeSceneProps {
  countries: CountryMixedPosition[];
  selectedCountry: CountryMixedPosition | null;
  onCountrySelect: (country: CountryMixedPosition | null) => void;
  theme: "light" | "dark";
}

export const GlobeScene: FC<GlobeSceneProps> = ({
  countries,
  selectedCountry,
  onCountrySelect,
  theme,
}) => {
  return (
    <div
      className="w-full h-full relative"
      style={{ background: theme === "dark" ? "#0a0a0a" : "#f0f9ff" }}
    >
      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 0, 5], fov: 75 }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        {theme === "dark" && (
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
        )}

        <Globe
          countries={countries}
          selectedCountry={selectedCountry}
          onCountrySelect={onCountrySelect}
          theme={theme}
        />

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1.7}
          maxDistance={8}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};
