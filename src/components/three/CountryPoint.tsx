import { CountryMixedPosition } from "@/types";
import { ThreeEvent } from "@react-three/fiber";
import { FC, useCallback, useMemo, useState } from "react";
import * as THREE from "three";

interface CountryProps {
  country: CountryMixedPosition;
  handleCountryClick: (country: CountryMixedPosition) => void;
  theme: string;
  isVisible: boolean;
  isSelected: boolean;
  position: THREE.Vector3;
}

const dark = ["#F4CE14", "#495E57", "#45474B"],
  light = ["#6A2C70", "#B83B5E", "#F08A5D"];

export const CountryPoint: FC<CountryProps> = ({
  country,
  handleCountryClick,
  theme,
  isVisible,
  position,
  isSelected,
}) => {
  const [hovered, setHovered] = useState(false);

  const colorIndex = useMemo(() => {
    if (isSelected) return 0;
    if (hovered) return 1;
    return 2;
  }, [hovered, isSelected]);

  const onPointerOut = useCallback(() => {
    if (!isVisible) {
      return;
    }
    setHovered(false);
    document.body.style.cursor = "auto";
  }, []);

  const onClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    handleCountryClick(country);
  }, []);

  const onPointerOver = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (!isVisible) return;
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  }, []);

  return (
    <mesh
      key={country.cca3}
      position={position}
      onClick={onClick}
      onPointerOut={onPointerOut}
      onPointerOver={onPointerOver}
      visible={isVisible}
    >
      <sphereGeometry args={[0.02, 5, 5]} />
      <meshBasicMaterial
        color={theme === "dark" ? dark[colorIndex] : light[colorIndex]}
        visible={isVisible}
      />
    </mesh>
  );
};
