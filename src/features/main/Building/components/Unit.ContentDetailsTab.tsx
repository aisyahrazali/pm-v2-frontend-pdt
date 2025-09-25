import {
  Activity,
  AlertTriangle,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Edit,
  FileText,
  Home,
  Maximize2,
  UserCheck,
  Users,
  Wrench,
  X
} from 'lucide-react';
import React from 'react';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../../components/ui/dialog';
import { Separator } from '../../../../components/ui/separator';
import unitFloorPlan from '../../Assets/photo-1586023492125-27b2c045efd7.jpeg';
import { ImageWithFallback } from '../../../../components/ui/ImageWithFallback';
import { getOccupancyStatusBadge } from '../assets/Unit.helpers';
import { UnitShowPage } from '../data/Unit.showPage.mockData';

interface TabContentDetailsProps {
  currentPhotoIndex: number;
  setCurrentPhotoIndex: (index: number) => void;
  currentFloorPlanIndex: number;
  setCurrentFloorPlanIndex: (index: number) => void;
}

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  fileName: string;
  imageType: 'photo' | 'floorplan';
}

function ImageModal({ isOpen, onClose, imageUrl, fileName, imageType }: ImageModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[80vh] p-0">
        <DialogTitle className="sr-only">
          {fileName || (imageType === 'photo' ? 'Unit Photo' : 'Floor Plan')}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {imageType === 'photo' ? 'Full size view of unit photography' : 'Full size view of floor plan layout'}
        </DialogDescription>

        <div className="relative w-full h-full overflow-hidden bg-black rounded-lg">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="absolute z-50 flex items-center justify-center w-10 h-10 text-white transition-all rounded-full top-4 right-4 bg-black/50 hover:bg-black/70"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-center w-full h-full p-4">
            <ImageWithFallback
              src={imageUrl}
              alt={fileName}
              className="object-contain max-w-full max-h-full"
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-lg font-medium text-white">{fileName}</h3>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TabContentDetails({
  currentPhotoIndex,
  setCurrentPhotoIndex,
  currentFloorPlanIndex,
  setCurrentFloorPlanIndex
}: TabContentDetailsProps) {
  const [imageModalOpen, setImageModalOpen] = React.useState(false);
  const [modalImage, setModalImage] = React.useState({ url: '', fileName: '', type: 'photo' as 'photo' | 'floorplan' });

  const handleViewFullImage = (url: string, fileName: string, type: 'photo' | 'floorplan') => {
    setModalImage({ url, fileName, type });
    setImageModalOpen(true);
  };

  const handlePreviousPhoto = () => {
    const newIndex = currentPhotoIndex === 0 ? UnitShowPage.unitPhotos.length - 1 : currentPhotoIndex - 1;
    setCurrentPhotoIndex(newIndex);
  };

  const handleNextPhoto = () => {
    const newIndex = currentPhotoIndex === UnitShowPage.unitPhotos.length - 1 ? 0 : currentPhotoIndex + 1;
    setCurrentPhotoIndex(newIndex);
  };

  const handlePreviousFloorPlan = () => {
    const newIndex = currentFloorPlanIndex === 0 ? UnitShowPage.floorPlans.length - 1 : currentFloorPlanIndex - 1;
    setCurrentFloorPlanIndex(newIndex);
  };

  const handleNextFloorPlan = () => {
    const newIndex = currentFloorPlanIndex === UnitShowPage.floorPlans.length - 1 ? 0 : currentFloorPlanIndex + 1;
    setCurrentFloorPlanIndex(newIndex);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Unit Visual Card */}
        <Card className="border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
            <CardTitle className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3>Unit Visual</h3>
                <p className="text-muted-foreground mt-0.5">Photos and floor plan layouts</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="space-y-8">
              {/* Unit Photo Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg dark:bg-blue-950">
                    <Camera className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 dark:text-gray-100">Unit Photo</h5>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Current visual documentation</p>
                  </div>
                </div>
                <div className="relative w-full h-64 overflow-hidden transition-all duration-300 border border-gray-200 shadow-lg cursor-pointer rounded-xl dark:border-gray-700 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 group hover:shadow-xl">
                  <ImageWithFallback
                    src={UnitShowPage.unitPhotos[currentPhotoIndex]?.url || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"}
                    alt={`${UnitShowPage.unitName} - ${UnitShowPage.unitPhotos[currentPhotoIndex]?.title || 'Unit Photo'}`}
                    className="object-cover w-full h-full transition-all duration-300 cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      handleViewFullImage(
                        UnitShowPage.unitPhotos[currentPhotoIndex]?.url || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                        UnitShowPage.unitPhotos[currentPhotoIndex]?.fileName || `${UnitShowPage.unitName}.jpg`,
                        'photo'
                      );
                    }}
                  />

                  {/* Navigation Controls Inside Image */}
                  <div className="absolute inset-0 z-20 flex items-center justify-between px-4 transition-opacity opacity-0 group-hover:opacity-100">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-10 h-10 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handlePreviousPhoto();
                      }}
                      disabled={UnitShowPage.unitPhotos.length <= 1}
                      title="Previous Photo"
                      type="button"
                    >
                      <ChevronLeft className="w-4 h-4 text-gray-700" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-10 h-10 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleNextPhoto();
                      }}
                      disabled={UnitShowPage.unitPhotos.length <= 1}
                      title="Next Photo"
                      type="button"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-700" />
                    </Button>
                  </div>

                  {/* View Full Image Button */}
                  <div className="absolute z-20 transition-opacity opacity-0 top-4 right-4 group-hover:opacity-100">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-8 h-8 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleViewFullImage(
                          UnitShowPage.unitPhotos[currentPhotoIndex]?.url || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                          UnitShowPage.unitPhotos[currentPhotoIndex]?.fileName || `${UnitShowPage.unitName}.jpg`,
                          'photo'
                        );
                      }}
                      title="View Full Size"
                      type="button"
                    >
                      <Maximize2 className="w-3 h-3 text-gray-700" />
                    </Button>
                  </div>

                  {/* Image Counter */}
                  <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm shadow-lg z-20">
                    {currentPhotoIndex + 1} / {UnitShowPage.unitPhotos.length}
                  </div>

                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent z-5" />
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-4 pointer-events-none bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center justify-between text-white">
                      <div>
                        <span className="font-medium text-white">{UnitShowPage.unitPhotos[currentPhotoIndex]?.fileName || `${UnitShowPage.unitName}.jpg`}</span>

                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="bg-gray-200 dark:bg-gray-700" />

              {/* Floor Plan Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg dark:bg-green-950">
                      <FileText className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-gray-100">Floor Plan</h5>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Architectural drawings and measurements</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Button
                      size="sm"
                      variant="outline"
                      className="px-3 text-gray-600 border-gray-300 h-7 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-800"
                      onClick={() => {
                        console.log('Edit floor plan clicked');
                      }}
                    >
                      <Edit className="h-3 w-3 mr-1.5" />
                      Edit
                    </Button>
                  </div>
                </div>
                <div className="relative w-full h-64 overflow-hidden transition-all duration-300 border border-gray-200 shadow-lg cursor-pointer rounded-xl dark:border-gray-700 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 group hover:shadow-xl">
                  <ImageWithFallback
                    src={UnitShowPage.floorPlans[currentFloorPlanIndex]?.url || unitFloorPlan}
                    alt={`${UnitShowPage.unitName} - ${UnitShowPage.floorPlans[currentFloorPlanIndex]?.title || 'Floor Plan'}`}
                    className="object-cover w-full h-full transition-all duration-300 cursor-pointer opacity-90"
                    onClick={(e) => {
                      e.preventDefault();
                      handleViewFullImage(
                        UnitShowPage.floorPlans[currentFloorPlanIndex]?.url || unitFloorPlan,
                        UnitShowPage.floorPlans[currentFloorPlanIndex]?.fileName || 'Floor_Plan.pdf',
                        'floorplan'
                      );
                    }}
                  />

                  {/* Navigation Controls Inside Image */}
                  <div className="absolute inset-0 z-20 flex items-center justify-between px-4 transition-opacity opacity-0 group-hover:opacity-100">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-10 h-10 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handlePreviousFloorPlan();
                      }}
                      disabled={UnitShowPage.floorPlans.length <= 1}
                      title="Previous Floor Plan"
                      type="button"
                    >
                      <ChevronLeft className="w-4 h-4 text-gray-700" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-10 h-10 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleNextFloorPlan();
                      }}
                      disabled={UnitShowPage.floorPlans.length <= 1}
                      title="Next Floor Plan"
                      type="button"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-700" />
                    </Button>
                  </div>

                  {/* View Full Image Button */}
                  <div className="absolute z-20 transition-opacity opacity-0 top-4 right-4 group-hover:opacity-100">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-8 h-8 p-0 transition-all border-white shadow-lg bg-white/90 hover:bg-white hover:scale-110 backdrop-blur-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleViewFullImage(
                          UnitShowPage.floorPlans[currentFloorPlanIndex]?.url || unitFloorPlan,
                          UnitShowPage.floorPlans[currentFloorPlanIndex]?.fileName || 'Floor_Plan.pdf',
                          'floorplan'
                        );
                      }}
                      title="View Full Size"
                      type="button"
                    >
                      <Maximize2 className="w-3 h-3 text-gray-700" />
                    </Button>
                  </div>

                  {/* Image Counter */}
                  <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm shadow-lg z-20">
                    {currentFloorPlanIndex + 1} / {UnitShowPage.floorPlans.length}
                  </div>

                  {/* Floor Plan Markers */}
                  <div className="absolute inset-0 z-15">
                    <div
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-15"
                      style={{ top: '50%', left: '45%' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewFullImage(
                          UnitShowPage.floorPlans[currentFloorPlanIndex]?.url || unitFloorPlan,
                          UnitShowPage.floorPlans[currentFloorPlanIndex]?.fileName || 'Floor_Plan.pdf',
                          'floorplan'
                        );
                      }}
                    >
                      <div className="relative">
                        <div className="flex items-center justify-center transition-transform bg-blue-500 border-2 border-white rounded-full shadow-lg w-7 h-7 hover:scale-110">
                          <Home className="h-3.5 w-3.5 text-white" />
                        </div>
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900/95 text-white px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-25">
                          <span className="font-medium">{UnitShowPage.unitName}</span>
                          <div className="absolute transform -translate-x-1/2 border-4 border-transparent top-full left-1/2 border-t-gray-900/95"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 z-10 p-4 pointer-events-none bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center justify-between text-white">
                      <div>
                        <span className="font-medium text-white">{UnitShowPage.floorPlans[currentFloorPlanIndex]?.fileName || 'Floor_Plan.pdf'}</span>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Unit Information Card */}
        <Card className="border-blue-100">
          <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
            <CardTitle className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3>Unit Information</h3>
                <p className="text-muted-foreground mt-0.5">General details and unit type data</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* General Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                  <Building2 className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-left">
                  <h4 className="text-[14px] font-semibold text-gray-900">General Information</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Core identification and classification</p>
                </div>
              </div>
              <div className="space-y-4 ml-11">
                {/* Grid layout for main fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Unit ID</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.unitId}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Unit Name</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.unitName}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Unit Type</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.unitType}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Property</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.property}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Site</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.site}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Level / Floor</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">Level {UnitShowPage.level}</p>
                    </div>
                  </div>
                </div>

                {/* Full-width Tags */}
                <div className="pt-2">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Tags</label>
                  </div>
                  <div className="mt-2">
                    <div className="flex flex-wrap gap-2">
                      {UnitShowPage.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-blue-800 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full-width Description */}
                <div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Description</label>
                  </div>
                  <div>
                    <p className="text-base leading-relaxed text-gray-900">Residential units within a building complex for residents and tenants</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Separator line with horizontal spacing */}
            <div className="border-b border-gray-200"></div>

            {/* Unit Type Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                  <FileText className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-left">
                  <h4 className="text-[14px] font-semibold text-gray-900">Unit Type Information</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Specifications and compliance details</p>
                </div>
              </div>
              <div className="ml-11">
                {/* Grid layout for all Unit Type fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Lot Number</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.unitId}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Area Size</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.unitSize}</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Share Unit</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">0.15</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">VP Start Date</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">15/01/2024</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Defect Liability Date</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">15/01/2025</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Home/Office Number</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">+60 12-345 6789</p>
                    </div>
                  </div>
                  <div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Cost Center</label>
                    </div>
                    <div>
                      <p className="text-base text-gray-900">{UnitShowPage.costCenter}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        imageUrl={modalImage.url}
        fileName={modalImage.fileName}
        imageType={modalImage.type}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5 md:gap-6">
        {/* Unit Occupancy Overview Card */}
        <Card className="border-blue-100">
          <CardHeader className="pb-4 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-teal-50/50 to-cyan-50/30 dark:from-teal-950/20 dark:to-cyan-950/10">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 shadow-teal-500/25">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold">Occupancy Overview</h4>
                <p className="text-muted-foreground mt-0.5">Resident and occupancy data</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-green-600" />
                    <span className="text-gray-600">Primary Owner</span>
                  </div>
                  <span className="font-medium text-gray-900">{UnitShowPage.owners[0]?.name.split(' ')[0] || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-600">Total Occupants</span>
                  </div>
                  <span className="font-medium text-gray-900">5 People</span>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status</span>
                  <Badge variant="outline" className={getOccupancyStatusBadge(UnitShowPage.occupancyStatus).className}>
                    {getOccupancyStatusBadge(UnitShowPage.occupancyStatus).label}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Billing Summary Widget */}
        <Card className="border-blue-100">
          <CardHeader className="pb-4 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-green-50/50 to-emerald-50/30 dark:from-green-950/20 dark:to-emerald-950/10">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/25">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold">Billing Summary</h4>
                <p className="text-muted-foreground mt-0.5">Payment and billing status</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Outstanding Balance</span>
                  <span className="font-medium text-red-600">RM 505.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Payment</span>
                  <span className="font-medium text-green-600">RM 505.00</span>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Next Due Date</span>
                  <span className="font-medium text-gray-900">31/03/2024</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Health Indicator */}
        <Card className="border-blue-100">
          <CardHeader className="pb-4 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-orange-50/50 to-amber-50/30 dark:from-orange-950/20 dark:to-amber-950/10">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-orange-500/25">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold">Maintenance Health</h4>
                <p className="text-muted-foreground mt-0.5">Issues and maintenance status</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-gray-600">Active Issues</span>
                  </div>
                  <span className="font-medium text-red-600">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-yellow-600" />
                    <span className="text-gray-600">High Priority</span>
                  </div>
                  <span className="font-medium text-yellow-600">1</span>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Overall Status</span>
                  <Badge variant="destructive">Attention Needed</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visitor Activity Widget */}
        <Card className="border-blue-100">
          <CardHeader className="pb-4 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-purple-50/50 to-violet-50/30 dark:from-purple-950/20 dark:to-violet-950/10">
            <CardTitle className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-500/25">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold">Recent Activity</h4>
                <p className="text-muted-foreground mt-0.5">Latest visitor and access activity</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600">Last Visitor</span>
                    <span className="text-gray-500">20/03/2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Shopee Express</span>
                    <span className="text-gray-500">14:30</span>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-600">Last Access</span>
                    <span className="text-gray-500">21/03/2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Ahmad Ibrahim</span>
                    <span className="text-gray-500">08:15</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>


      {/* Image Modal for Full View */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        imageUrl={modalImage.url}
        fileName={modalImage.fileName}
        imageType={modalImage.type}
      />
    </div>
  );
}