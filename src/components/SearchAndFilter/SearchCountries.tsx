import React, { FC } from "react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CountryMixedPosition } from "@/types";

interface SearchComboboxProps {
  onSearchChange: (query: string) => void;
  onSelect: (value: CountryMixedPosition | null) => void;
  countries: CountryMixedPosition[];
}

export const SearchCountries: FC<SearchComboboxProps> = ({
  onSearchChange,
  onSelect,
  countries,
}) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? countries.find((country) => country.cca3 === value)?.name.common
            : "Select country..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput
            placeholder="Search country..."
            className="h-9"
            onValueChange={(v) => onSearchChange(v)}
          />
          <CommandList>
            <CommandEmpty>No countries found.</CommandEmpty>
            <CommandGroup>
              {countries.map((country) => (
                <CommandItem
                  key={country.cca3}
                  value={country.cca3}
                  onSelect={(currentValue) => {
                    if (currentValue === value) {
                      onSelect(null);
                      setValue("");
                    } else {
                      onSelect(country);
                      setValue(currentValue);
                    }
                    onSearchChange("");
                    setOpen(false);
                  }}
                >
                  {country.name.common}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === country.cca3 ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
