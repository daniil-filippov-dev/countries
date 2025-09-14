import React from "react";
import { Switch } from "@/components/ui/switch";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  theme,
  onThemeChange,
}) => {
  return (
    <div className="flex items-center space-x-2">
      <Sun
        className={`h-4 w-4 ${theme === "light" ? "text-yellow-500" : "text-muted-foreground"}`}
      />
      <Switch
        checked={theme === "dark"}
        onCheckedChange={(checked) => onThemeChange(checked ? "dark" : "light")}
      />
      <Moon
        className={`h-4 w-4 ${theme === "dark" ? "text-blue-400" : "text-muted-foreground"}`}
      />
    </div>
  );
};
