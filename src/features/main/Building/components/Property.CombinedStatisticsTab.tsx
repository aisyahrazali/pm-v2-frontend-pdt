import type { Property } from "../pages/Property.listPage";
import { PropertyBuildingTab } from "./Property.BuildingTab";

interface PropertyCombinedStatisticsTabProps {
  property: Property;
}

export function PropertyCombinedStatisticsTab({ property }: PropertyCombinedStatisticsTabProps) {
  return (
    <PropertyBuildingTab property={property} />
  );
}