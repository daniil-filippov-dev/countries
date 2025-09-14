import React, { FC } from "react";

interface CardStringProp {
  text: string;
  subText?: string;
}

export const CardString: FC<CardStringProp> = ({ text, subText }) => {
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">{text}</h3>
      <p className="text-sm text-muted-foreground">{subText}</p>
    </div>
  );
};
