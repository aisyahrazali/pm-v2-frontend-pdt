import { Building2, Car, Home, Zap } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog";
import { ImageWithFallback } from "../../../../components/ui/ImageWithFallback";
import type { Property } from "../pages/Property.listPage";

interface PropertyOverviewTabProps {
  property: Property;
}

export function PropertyOverviewTab({
  property,
}: PropertyOverviewTabProps) {
  // Use property in a void context to avoid TypeScript error about unused prop
  // This preserves the component structure for future implementation
  React.useEffect(() => {
    void (property);
  }, [property]);

  const [imagePreviewOpen, setImagePreviewOpen] =
    React.useState(false);
  const [accordionValue, setAccordionValue] =
    React.useState("parking-level");

  return (
    <div className="space-y-6">
      {/* Main Content - 3 Cards in a Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Property Information */}
        <Card className="border-blue-100">
          <CardHeader className="mb-0 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3>Property Information</h3>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-0">
            <div className="p-6 space-y-4">
              {/* Property Image */}
              <div className="w-full">
                <Dialog
                  open={imagePreviewOpen}
                  onOpenChange={setImagePreviewOpen}
                >
                  <DialogTrigger asChild>
                    <div className="relative overflow-hidden border border-gray-200 rounded-lg cursor-pointer group">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&auto=format"
                        alt="Pavilion Residences property view"
                        className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center transition-colors duration-300 bg-black/0 group-hover:bg-black/10">
                        <div className="p-3 transition-opacity duration-300 rounded-full shadow-lg opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-sm">
                          <svg
                            className="w-6 h-6 text-gray-700"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="w-full h-auto max-w-4xl p-0 bg-transparent border-0 shadow-none">
                    <DialogTitle className="sr-only">
                      Pavilion Residences Property Image Preview
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                      Full-size view of the Pavilion Residences
                      property image with detailed overlay
                      information
                    </DialogDescription>
                    <div className="relative overflow-hidden bg-black rounded-lg">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop&auto=format"
                        alt="Pavilion Residences property view - Full view"
                        className="w-full h-auto max-h-[80vh] object-contain"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <h3 className="text-white">
                          Pavilion Residences
                        </h3>
                        <p className="mt-1 text-sm text-gray-200">
                          Property Overview
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Property Name
                </label>
                <p className="text-base text-foreground">
                  Pavilion Residences
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Property Type
                </label>
                <p className="text-base text-foreground">
                  Residential – High-Rise
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Level & Unit Structure */}
        <Card className="border-blue-100">
          <CardHeader className="mb-0 border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 rounded-t-xl">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3>Level & Unit Structure</h3>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-0">
            <Accordion
              type="single"
              value={accordionValue}
              onValueChange={setAccordionValue}
              className="w-full"
            >
              {/* Parking Level Section */}
              <AccordionItem
                value="parking-level"
                className="relative border-b-0"
              >
                <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-orange-100 rounded-lg">
                      <Car className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-semibold text-foreground">
                        Parking – 3 Levels (B2, B1, LG)
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        300 Total Units
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-3 pl-11">
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Level B2 - Parking Lot
                      </span>
                      <span className="text-base font-medium text-foreground">
                        100 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Level B1 - Parking Lot
                      </span>
                      <span className="text-base font-medium text-foreground">
                        100 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Level LG - Parking Lot
                      </span>
                      <span className="text-base font-medium text-foreground">
                        100 Units
                      </span>
                    </div>
                  </div>
                </AccordionContent>
                <div className="mx-6 border-b border-gray-200"></div>
              </AccordionItem>

              {/* Residential Level Section */}
              <AccordionItem
                value="residential-level"
                className="relative border-b-0"
              >
                <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                      <Building2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-semibold text-foreground">
                        Residential – High-Rise – 20 Levels
                        (2–21)
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        200 Total Units
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-3 pl-11">
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Type A - 2 Bedroom
                      </span>
                      <span className="text-base font-medium text-foreground">
                        80 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Type B - 3 Bedroom
                      </span>
                      <span className="text-base font-medium text-foreground">
                        60 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Type C - 3 Bedroom + Study
                      </span>
                      <span className="text-base font-medium text-foreground">
                        40 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Type D - 4 Bedroom Penthouse
                      </span>
                      <span className="text-base font-medium text-foreground">
                        20 Units
                      </span>
                    </div>
                  </div>
                </AccordionContent>
                <div className="mx-6 border-b border-gray-200"></div>
              </AccordionItem>

              {/* Commercial Level Section */}
              <AccordionItem
                value="commercial-level"
                className="relative border-b-0"
              >
                <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                      <Building2 className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-semibold text-foreground">
                        Commercial – Retail – 2 Levels (G, 1)
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        45 Total Units
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-3 pl-11">
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Ground Floor - Shop Lot
                      </span>
                      <span className="text-base font-medium text-foreground">
                        25 Units
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Level 1 - Shop Lot
                      </span>
                      <span className="text-base font-medium text-foreground">
                        20 Units
                      </span>
                    </div>
                  </div>
                </AccordionContent>
                <div className="mx-6 border-b border-gray-200"></div>
              </AccordionItem>

              {/* Facility Level Section */}
              <AccordionItem
                value="facility-level"
                className="relative border-b-0"
              >
                <AccordionTrigger className="px-6 py-4 transition-colors duration-200 hover:no-underline hover:bg-gray-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg">
                      <Zap className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-semibold text-foreground">
                        Facility – 1 Level (LGF)
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        2 Total Units
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-3 pl-11">
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Gymnasium
                      </span>
                      <span className="text-base font-medium text-foreground">
                        1 Unit
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-foreground">
                        Swimming Pool
                      </span>
                      <span className="text-base font-medium text-foreground">
                        1 Unit
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Occupancy & Account */}

      </div>
    </div>
  );
}