import React, { ReactNode, FC } from "react";

interface CardStringWithIconProp {
  icon?: ReactNode;
  text: string;
  subText?: string;
}

export const CardStringWithIcon: FC<CardStringWithIconProp> = ({
  icon,
  text,
  subText,
}) => {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <div>
        <p className="font-medium">{text}</p>
        <p className="text-sm text-muted-foreground">{subText || "N/A"}</p>
      </div>
    </div>
  );
};
