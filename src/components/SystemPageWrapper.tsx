import type { ReactNode } from "react";
import NoiseOverlay from "./NoiseOverlay";
import BlueprintGrid from "./BlueprintGrid";
import BlueprintMarks from "./BlueprintMarks";

export default function SystemPageWrapper({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <NoiseOverlay />
      <BlueprintGrid />
      <BlueprintMarks />
      {children}
    </>
  );
}
