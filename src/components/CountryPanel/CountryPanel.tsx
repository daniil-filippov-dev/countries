import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Country } from "@/types";
import { MapPin, Users, Globe, Calendar } from "lucide-react";
import { formatNumber, getLanguages, getCurrencies } from "./utils";
import { CardStringWithIcon } from "./CardStringWithIcon";
import { CardString } from "./CardString";

interface CountryPanelProps {
  country: Country | null;
}

export const CountryPanel: React.FC<CountryPanelProps> = ({ country }) => {
  if (!country) {
    return (
      <Card className="pt-4">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center text-muted-foreground">
            <Globe className="mx-auto h-12 w-12 mb-4" />
            <p className="text-lg">Select a country to view details</p>
            <p className="text-sm">Click on any marker on the globe</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full overflow-y-auto">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          {country.flags?.png && (
            <Image
              src={country.flags.png}
              alt={`${country.name.common} flag`}
              width={64}
              height={48}
              className="object-cover rounded border"
            />
          )}
          <div>
            <CardTitle className="text-2xl">{country.name.common}</CardTitle>
            <CardDescription>
              {country.name.official} ({country.cca3})
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <CardStringWithIcon
              icon={<MapPin className="h-5 w-5 text-muted-foreground" />}
              text="Capital"
              subText={country.capital?.join(", ") || "N/A"}
            />

            <CardStringWithIcon
              icon={<Globe className="h-5 w-5 text-muted-foreground" />}
              text="Region"
              subText={country.region}
            />

            <CardStringWithIcon
              icon={<Users className="h-5 w-5 text-muted-foreground" />}
              text="Population"
              subText={formatNumber(country.population)}
            />

            <CardStringWithIcon
              icon={<Calendar className="h-5 w-5 text-muted-foreground" />}
              text="Area"
              subText={`${formatNumber(country.area)} km²`}
            />
          </div>
        </div>

        <CardString text="Languages" subText={getLanguages(country)} />

        <CardString text="Currencies" subText={getCurrencies(country)} />

        <CardString
          text="Coordinates"
          subText={`${country.latlng[0]}°N, ${country.latlng[1]}°`}
        />
      </CardContent>
    </Card>
  );
};
