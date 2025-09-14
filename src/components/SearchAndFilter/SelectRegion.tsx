import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FC } from "react";

interface SelectRegionProps {
  handleRegionChange: (v: string) => void;
  regions: string[];
}

export const SelectRegion: FC<SelectRegionProps> = ({
  regions,
  handleRegionChange,
}) => {
  return (
    <Select onValueChange={handleRegionChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a region" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="all">All Regions</SelectItem>
          <SelectLabel>Regions</SelectLabel>
          {regions.map((region) => (
            <SelectItem key={region} value={region}>
              {region}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
