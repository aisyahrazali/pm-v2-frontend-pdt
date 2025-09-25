import {
  Edit3,
  GripVertical,
  Plus,
  Trash2
} from "lucide-react";
import React, { useRef, useState } from "react";
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from "../../../../components/ui/alert-dialog";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../../components/ui/tooltip";
import type { Property } from "../pages/Property.listPage";

interface PropertyLevelUnitsTabProps {
  property: Property;
}

interface Level {
  id: string;
  number: number;
  name: string;
  units: Unit[];
  totalUnits: number;
}

interface Unit {
  id: string;
  number: string;
  type: "Studio" | "1BR" | "2BR" | "3BR" | "Penthouse";
  status: "Unsold" | "Vacant" | "Non-Member" | "Owner" | "Rental";
  area: number; // in sqft
  tenant?: string;
}

const ItemTypes = {
  LEVEL: 'level',
  UNIT: 'unit'
};

// Draggable Level Component
interface DraggableLevelProps {
  level: Level;
  index: number;
  moveLevel: (dragIndex: number, hoverIndex: number) => void;
  children: React.ReactNode;
  isEditMode: boolean;
}

function DraggableLevel({ level, index, moveLevel, children, isEditMode }: DraggableLevelProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LEVEL,
    item: () => ({ id: level.id, index }),
    canDrag: isEditMode,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: ItemTypes.LEVEL,
    hover(item: { id: string; index: number }) {
      if (!isEditMode) return;

      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      moveLevel(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`${isDragging ? 'opacity-50 scale-95' : ''
        } transition-all duration-200 ${isEditMode ? 'hover:bg-blue-50/30 rounded-lg' : ''
        }`}
    >
      {children}
    </div>
  );
}

// Draggable Unit Component
interface DraggableUnitProps {
  unit: Unit;
  unitIndex: number;
  levelId: string;
  moveUnit: (levelId: string, dragIndex: number, hoverIndex: number) => void;
  isEditMode: boolean;
  children: React.ReactNode;
}

function DraggableUnit({ unit, unitIndex, levelId, moveUnit, isEditMode, children }: DraggableUnitProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.UNIT,
    item: () => ({ id: unit.id, unitIndex, levelId }),
    canDrag: isEditMode,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: ItemTypes.UNIT,
    drop: (item: { id: string; unitIndex: number; levelId: string }) => {
      // Only allow dropping within the same level
      if (item.levelId !== levelId || !isEditMode) return;

      const dragIndex = item.unitIndex;
      const hoverIndex = unitIndex;

      if (dragIndex === hoverIndex) {
        return;
      }

      moveUnit(levelId, dragIndex, hoverIndex);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
    hover: (item: { id: string; unitIndex: number; levelId: string }) => {
      if (!ref.current || !isEditMode) {
        return;
      }

      const dragIndex = item.unitIndex;
      const hoverIndex = unitIndex;

      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }

      // Only allow reordering within the same level
      if (item.levelId !== levelId) {
        return;
      }

      moveUnit(levelId, dragIndex, hoverIndex);
      item.unitIndex = hoverIndex;
    }
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`${isDragging ? 'opacity-50 scale-95 shadow-lg z-10' : ''
        } ${isOver && isEditMode ? 'ring-2 ring-blue-400 ring-opacity-50' : ''
        } transition-all duration-200 relative group`}
      style={{
        cursor: isEditMode ? 'grab' : 'pointer',
      }}
    >
      {children}
      {isEditMode && (
        <div className="absolute transition-opacity duration-200 transform -translate-y-1/2 top-1/2 left-1 opacity-40 group-hover:opacity-100">
          <GripVertical className="w-4 h-4 text-gray-500 transition-colors duration-200 group-hover:text-blue-500" />
        </div>
      )}
    </div>
  );
}

export function PropertyLevelUnitsTab({ property }: PropertyLevelUnitsTabProps) {
  // Generate mock level and unit data
  const generateMockData = (): Level[] => {
    const levels: Level[] = [];
    const unitsPerLevel = Math.ceil(property.units / property.levels);

    for (let i = property.levels; i >= 1; i--) {
      const units: Unit[] = [];
      const levelUnits = i === 1 ? (property.units - (unitsPerLevel * (property.levels - 1))) : unitsPerLevel;

      for (let j = 1; j <= levelUnits; j++) {
        const unitTypes: Unit['type'][] = ["Studio", "1BR", "2BR", "3BR", "Penthouse"];
        const statuses: Unit['status'][] = ["Unsold", "Vacant", "Non-Member", "Owner", "Rental"];

        units.push({
          id: `${i}-${j}`,
          number: `${i.toString().padStart(2, '0')}-${j.toString().padStart(2, '0')}`,
          type: unitTypes[Math.floor(Math.random() * unitTypes.length)],
          status: statuses[Math.floor(Math.random() * statuses.length)],
          area: Math.floor(Math.random() * 800) + 400, // 400-1200 sqft
          tenant: Math.random() > 0.4 ? `Tenant ${i}-${j}` : undefined,
        });
      }

      levels.push({
        id: i.toString(),
        number: i,
        name: `Level ${i.toString().padStart(2, '0')}`,
        units,
        totalUnits: levelUnits,
      });
    }

    return levels;
  };

  const [levels, setLevels] = useState<Level[]>(generateMockData());
  // These state variables are kept for future implementation
  const [_editingLevel, setEditingLevel] = useState<Level | null>(null);
  const [_editingUnit, setEditingUnit] = useState<Unit | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [countdown, setCountdown] = useState(0);

  // Edit mode state for backup/restore functionality
  const [originalLevelsOrder, setOriginalLevelsOrder] = useState<Level[]>([]);

  // These utility functions are defined but not currently used
  // Kept for future implementation
  // Functions that will be used in future implementation
  // Just declaring them to preserve structure for now

  // @ts-ignore - Intentionally unused for future implementation
  function unusedFunctionsForFutureUse() {
    // Status color mapping function
    const getStatusColor = (status: Unit['status']) => {
      switch (status) {
        case "Unsold":
          return "bg-lime-500";
        case "Owner":
          return "bg-red-500";
        default:
          return "bg-gray-400";
      }
    };

    // Type color mapping function
    const getTypeColor = (type: Unit['type']) => {
      switch (type) {
        case "Studio":
          return "bg-blue-500";
        case "Penthouse":
          return "bg-amber-500";
        default:
          return "bg-purple-500";
      }
    };

    // Prevent "declared but never read" warnings
    console.log({ getStatusColor, getTypeColor });
  }

  // These update functions are defined for future implementation
  // Code commented out for future reference
  // @ts-ignore - Intentionally unused - functions for future implementation
  const unusedEditFunctions = () => {
    // These functions will be used when edit functionality is implemented
    const handleUpdateLevel = (updatedLevel: Level) => {
      setLevels(levels.map(level =>
        level.id === updatedLevel.id ? updatedLevel : level
      ));
      setEditingLevel(null);
    };

    const handleUpdateUnit = (levelId: string, updatedUnit: Unit) => {
      setLevels(levels.map(level =>
        level.id === levelId
          ? { ...level, units: level.units.map(unit => unit.id === updatedUnit.id ? updatedUnit : unit) }
          : level
      ));
      setEditingUnit(null);
    };

    return { handleUpdateLevel, handleUpdateUnit };
  };

  const handleAddLevel = () => {
    const newLevelNumber = Math.max(...levels.map(l => l.number)) + 1;
    const newLevel: Level = {
      id: newLevelNumber.toString(),
      number: newLevelNumber,
      name: `Level ${newLevelNumber.toString().padStart(2, '0')}`,
      units: [],
      totalUnits: 0,
    };
    setLevels([...levels, newLevel].sort((a, b) => b.number - a.number));
  };

  const handleDeleteLevel = (levelId: string) => {
    setLevels(levels.filter(level => level.id !== levelId));
  };

  // @ts-ignore - Intentionally unused - Movement and stats functions for future implementation
  const unusedMovementAndStatsCode = () => {
    // Level movement functions
    const moveLevelUp = (levelId: string) => {
      const levelIndex = levels.findIndex(l => l.id === levelId);
      if (levelIndex > 0) {
        const newLevels = [...levels];
        [newLevels[levelIndex - 1], newLevels[levelIndex]] = [newLevels[levelIndex], newLevels[levelIndex - 1]];
        setLevels(newLevels);
      }
    };

    const moveLevelDown = (levelId: string) => {
      const levelIndex = levels.findIndex(l => l.id === levelId);
      if (levelIndex < levels.length - 1) {
        const newLevels = [...levels];
        [newLevels[levelIndex], newLevels[levelIndex + 1]] = [newLevels[levelIndex + 1], newLevels[levelIndex]];
        setLevels(newLevels);
      }
    };

    // Unit statistics - to be used in future UI components
    const totalUnits = levels.reduce((sum, level) => sum + level.totalUnits, 0);
    const soldUnits = levels.reduce((sum, level) =>
      sum + level.units.filter(unit => unit.status === "Owner" || unit.status === "Rental").length, 0
    );

    return { moveLevelUp, moveLevelDown, totalUnits, soldUnits };
  };

  // Drag and drop handlers
  const moveLevel = (dragIndex: number, hoverIndex: number) => {
    const newLevels = [...levels];
    const draggedLevel = newLevels[dragIndex];

    newLevels.splice(dragIndex, 1);
    newLevels.splice(hoverIndex, 0, draggedLevel);

    setLevels(newLevels);
  };

  const moveUnit = (levelId: string, dragIndex: number, hoverIndex: number) => {
    setLevels(prevLevels => prevLevels.map(level => {
      if (level.id !== levelId) return level;

      const newUnits = [...level.units];
      const draggedUnit = newUnits[dragIndex];

      newUnits.splice(dragIndex, 1);
      newUnits.splice(hoverIndex, 0, draggedUnit);

      return { ...level, units: newUnits };
    }));
  };

  // Count of all enabled units - defined for future use
  const enabledUnitsCount = levels.reduce((count, level) => count + level.units.length, 0);
  // Using this in a void context to avoid TypeScript's unused variable warning
  void (enabledUnitsCount);

  // Edit mode button handlers
  const handleEnterEditMode = () => {
    setOriginalLevelsOrder([...levels]);
    setIsEditMode(true);
  };

  const handleExitEditMode = () => {
    setLevels(originalLevelsOrder);
    setIsEditMode(false);
    setOriginalLevelsOrder([]);
  };

  const handleResetLayout = () => {
    setLevels([...originalLevelsOrder]);
  };

  const handleSaveLayout = async () => {
    // Start saving process
    setSaveStatus('saving');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Save the current levels order as the new permanent state
      setIsEditMode(false);
      setOriginalLevelsOrder([]);

      // Show success state
      setSaveStatus('saved');
      setCountdown(3);

      // Start countdown
      const countdownInterval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            setSaveStatus('idle');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Here you would typically save to backend
      console.log('Saved new level ordering:', levels);
    } catch (error) {
      // Handle error case
      setSaveStatus('idle');
      console.error('Failed to save level ordering:', error);
    }
  };

  // Function to detect if there are changes
  const hasChanges = () => {
    if (!isEditMode || originalLevelsOrder.length === 0) return false;

    // Compare current levels with original order
    return JSON.stringify(levels) !== JSON.stringify(originalLevelsOrder);
  };

  // Function to analyze and categorize changes
  const getChangesSummary = () => {
    if (!isEditMode || originalLevelsOrder.length === 0) return null;

    const changes: {
      renamedLevels: Array<{ oldName: string; newName: string; id: string }>;
      reorderedLevels: Array<{ name: string; oldPosition: number; newPosition: number }>;
      deletedLevels: Array<{ name: string; id: string }>;
      reorderedUnits: Array<{ levelName: string; changes: string }>;
    } = {
      renamedLevels: [],
      reorderedLevels: [],
      deletedLevels: [],
      reorderedUnits: []
    };

    // Check for deleted levels
    originalLevelsOrder.forEach(originalLevel => {
      const currentLevel = levels.find(l => l.id === originalLevel.id);
      if (!currentLevel) {
        changes.deletedLevels.push({
          name: originalLevel.name,
          id: originalLevel.id
        });
      }
    });

    // Check for renamed levels and reordered units
    levels.forEach((currentLevel, currentIndex) => {
      // currentIndex will be used in future implementation
      void (currentIndex);
      const originalLevel = originalLevelsOrder.find(l => l.id === currentLevel.id);
      if (originalLevel) {
        // Check for renamed levels
        if (originalLevel.name !== currentLevel.name) {
          changes.renamedLevels.push({
            oldName: originalLevel.name,
            newName: currentLevel.name,
            id: currentLevel.id
          });
        }

        // Check for reordered units within the level
        const originalUnitOrder = originalLevel.units.map(u => u.id).join(',');
        const currentUnitOrder = currentLevel.units.map(u => u.id).join(',');
        if (originalUnitOrder !== currentUnitOrder && currentLevel.units.length > 1) {
          changes.reorderedUnits.push({
            levelName: currentLevel.name,
            changes: `${currentLevel.units.length} units reordered`
          });
        }
      }
    });

    // Check for reordered levels
    const originalLevelOrder = originalLevelsOrder.map(l => l.id).join(',');
    const currentLevelOrder = levels.map(l => l.id).join(',');
    if (originalLevelOrder !== currentLevelOrder) {
      levels.forEach((currentLevel, currentIndex) => {
        const originalIndex = originalLevelsOrder.findIndex(l => l.id === currentLevel.id);
        if (originalIndex !== -1 && originalIndex !== currentIndex) {
          changes.reorderedLevels.push({
            name: currentLevel.name,
            oldPosition: originalIndex + 1,
            newPosition: currentIndex + 1
          });
        }
      });
    }

    // Only return changes if there are any
    const hasAnyChanges = changes.renamedLevels.length > 0 ||
      changes.reorderedLevels.length > 0 ||
      changes.deletedLevels.length > 0 ||
      changes.reorderedUnits.length > 0;

    return hasAnyChanges ? changes : null;
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Enhanced Action Buttons for Edit Mode */}
            <div
              className="p-6 rounded-lg bg-module-building"
              style={{
                background: 'linear-gradient(135deg, var(--color-bg-building) 0%, rgba(59, 130, 246, 0.08) 100%)',
              }}
            >
              <div className="flex items-center justify-between gap-6">
                <div>
                  <h2 className="text-xl font-semibold text-module-building">
                    Level & Unit Management
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: 'rgba(59, 130, 246, 0.8)' }}>
                    {isEditMode
                      ? 'Drag and drop to reorder levels and units. Save your changes when ready.'
                      : 'Organize and manage building levels with their associated units and layout.'
                    }
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  {isEditMode ? (
                    // Edit mode buttons - Reset and Save (conditional), and X (right side)
                    <>
                      {hasChanges() && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleResetLayout}
                            className="transition-all duration-200 bg-white text-module-building border-module-building hover:bg-blue-50"
                          >
                            Reset
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSaveLayout}
                            disabled={saveStatus === 'saving'}
                            className={`transition-all duration-200 ${saveStatus === 'saved'
                              ? 'bg-green-500 hover:bg-green-600 text-white'
                              : 'bg-module-building hover:bg-blue-600 text-white'
                              }`}
                          >
                            {saveStatus === 'saving' && 'Saving...'}
                            {saveStatus === 'saved' && `Saved! (${countdown})`}
                            {saveStatus === 'idle' && 'Save'}
                          </Button>
                        </>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleExitEditMode}
                        className="transition-all duration-200 bg-white text-slate-600 border-slate-300 hover:bg-slate-50 hover:text-slate-800"
                        title="Cancel changes and exit edit mode"
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    // Normal mode buttons
                    <Button
                      variant="outline"
                      onClick={handleEnterEditMode}
                      className="flex items-center gap-2 transition-all duration-200 bg-white text-module-building border-module-building hover:bg-blue-50"
                    >
                      <Edit3 className="w-4 h-4" />
                      Reorder
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Changes Summary - Only show in edit mode when there are changes */}
            {(() => {
              const changesSummary = getChangesSummary();
              if (!changesSummary) return null;

              return (
                <div className="p-4 border rounded-lg bg-amber-50 border-amber-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                    <h3 className="font-medium text-amber-800">Changes Summary</h3>
                  </div>

                  <div className="space-y-2 text-sm">
                    {/* Deleted Levels */}
                    {changesSummary.deletedLevels.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-red-600">Deleted:</span>
                        <span className="text-red-700">
                          {changesSummary.deletedLevels.map(level => level.name).join(', ')}
                        </span>
                      </div>
                    )}

                    {/* Renamed Levels */}
                    {changesSummary.renamedLevels.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-blue-600">Renamed:</span>
                        <span className="text-blue-700">
                          {changesSummary.renamedLevels.map(level =>
                            `"${level.oldName}" → "${level.newName}"`
                          ).join(', ')}
                        </span>
                      </div>
                    )}

                    {/* Reordered Levels */}
                    {changesSummary.reorderedLevels.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-purple-600">Reordered:</span>
                        <span className="text-purple-700">
                          {changesSummary.reorderedLevels.map(level =>
                            `${level.name} (${level.oldPosition} → ${level.newPosition})`
                          ).join(', ')}
                        </span>
                      </div>
                    )}

                    {/* Reordered Units */}
                    {changesSummary.reorderedUnits.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-green-600">Units:</span>
                        <span className="text-green-700">
                          {changesSummary.reorderedUnits.map(item =>
                            `${item.levelName} (${item.changes})`
                          ).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-3 border-t border-amber-200">
                    <p className="text-xs text-amber-700">
                      Review these changes carefully before saving. Click "Reset" to undo all changes.
                    </p>
                  </div>
                </div>
              );
            })()}

            {/* Unit Type Legend */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "#fef3c7" }}></div>
                  <span className="text-sm text-gray-600">Studio ({levels.reduce((sum, level) => sum + level.units.filter(unit => unit.type === "Studio").length, 0)})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "#bbf7d0" }}></div>
                  <span className="text-sm text-gray-600">1BR ({levels.reduce((sum, level) => sum + level.units.filter(unit => unit.type === "1BR").length, 0)})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "#bfdbfe" }}></div>
                  <span className="text-sm text-gray-600">2BR ({levels.reduce((sum, level) => sum + level.units.filter(unit => unit.type === "2BR").length, 0)})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "#e0e7ff" }}></div>
                  <span className="text-sm text-gray-600">3BR ({levels.reduce((sum, level) => sum + level.units.filter(unit => unit.type === "3BR").length, 0)})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "#fdf2f8" }}></div>
                  <span className="text-sm text-gray-600">Penthouse ({levels.reduce((sum, level) => sum + level.units.filter(unit => unit.type === "Penthouse").length, 0)})</span>
                </div>
              </div>
            </div>

            {/* Enhanced Levels List with Drag and Drop */}
            <TooltipProvider>
              <div className="space-y-3 overflow-y-auto max-h-96">
                {levels.map((level, levelIndex) => {
                  const unitsPerFloor = level.units.length;

                  // Format tooltip content
                  const formatTooltipContent = (unit: Unit, index: number) => {
                    // index will be used in future implementation
                    void (index);
                    return [
                      { label: "Unit No.", value: unit.number },
                      { label: "Unit Type", value: unit.type },
                      { label: "Status", value: unit.status },
                    ];
                  };

                  return (
                    <DraggableLevel
                      key={`floor-${level.number}`}
                      level={level}
                      index={levelIndex}
                      moveLevel={moveLevel}
                      isEditMode={isEditMode}
                    >
                      <div className={`space-y-2 ${isEditMode ? 'p-3 rounded-lg border border-gray-300 border-dashed' : 'p-1'}`}>
                        <div className="flex items-center gap-4">
                          {/* Drag Handle for Level */}
                          {isEditMode && (
                            <div className="flex items-center justify-center w-6 h-6 text-gray-400 transition-colors rounded cursor-grab hover:bg-gray-100 hover:text-gray-600">
                              <GripVertical className="w-4 h-4" />
                            </div>
                          )}

                          {/* Level Name - Editable in Edit Mode */}
                          {isEditMode ? (
                            <div className="flex items-center gap-2">
                              <Input
                                value={level.name}
                                onChange={(e) => {
                                  const updatedName = e.target.value;
                                  setLevels(prevLevels =>
                                    prevLevels.map(l =>
                                      l.id === level.id ? { ...l, name: updatedName } : l
                                    )
                                  );
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.currentTarget.blur();
                                  }
                                }}
                                className="w-24 px-2 py-1 text-sm font-medium text-left text-gray-700 transition-all duration-200 bg-white border border-gray-300 rounded h-7 hover:border-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                                placeholder="Level name"
                              />
                              {/* Delete Button - Only show for empty levels */}
                              {level.units.length === 0 && (
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="p-0 text-red-500 transition-colors h-7 w-7 hover:text-red-700 hover:bg-red-50"
                                      title="Delete empty level"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Level</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete "{level.name}"? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteLevel(level.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              )}
                            </div>
                          ) : (
                            <h4 className="w-16 text-sm font-medium text-right text-gray-600">
                              {level.name}
                            </h4>
                          )}

                          {/* Units Grid */}
                          <div className="flex-1 space-y-1">
                            <div
                              className="grid gap-1"
                              style={{
                                gridTemplateColumns: `repeat(${Math.min(unitsPerFloor, 32)}, minmax(24px, 1fr))`,
                              }}
                            >
                              {level.units.map((unit, unitIndex) => {
                                const tooltipInfo = formatTooltipContent(unit, unitIndex);
                                return (
                                  <DraggableUnit
                                    key={`floor-${level.number}-unit-${unitIndex}`}
                                    unit={unit}
                                    unitIndex={unitIndex}
                                    levelId={level.id}
                                    moveUnit={moveUnit}
                                    isEditMode={isEditMode}
                                  >
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <div
                                          className="h-[32px] text-center text-xs rounded-sm cursor-pointer border flex items-center justify-center hover:ring-2 hover:ring-blue-400 hover:ring-opacity-50"
                                          style={{
                                            backgroundColor: unit.type === 'Studio' ? '#fef3c7' :
                                              unit.type === '1BR' ? '#bbf7d0' :
                                                unit.type === '2BR' ? '#bfdbfe' :
                                                  unit.type === '3BR' ? '#e0e7ff' :
                                                    unit.type === 'Penthouse' ? '#fdf2f8' : '#f3f4f6',
                                            color: unit.type === 'Studio' ? '#b45309' :
                                              unit.type === '1BR' ? '#065f46' :
                                                unit.type === '2BR' ? '#1e40af' :
                                                  unit.type === '3BR' ? '#4338ca' :
                                                    unit.type === 'Penthouse' ? '#be185d' : '#334155',
                                            borderColor: "#ffffff",
                                          }}
                                        >
                                          <span className="font-medium">
                                            {unitIndex + 1}
                                          </span>
                                        </div>
                                      </TooltipTrigger>
                                      <TooltipContent className="max-w-xs text-white border-0 shadow-xl bg-gradient-to-br from-blue-600 to-purple-600">
                                        <div className="space-y-1">
                                          <div className="pb-1 mb-2 text-sm font-semibold border-b border-white/20">
                                            Unit Information
                                          </div>
                                          {tooltipInfo.map((info, idx) => (
                                            <div
                                              key={idx}
                                              className="flex items-center justify-between text-xs"
                                            >
                                              <span className="text-blue-100">
                                                {info.label}:
                                              </span>
                                              <span className="font-medium">
                                                {info.value}
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </TooltipContent>
                                    </Tooltip>
                                  </DraggableUnit>
                                );
                              })}
                            </div>
                          </div>
                          <div className="w-12 text-xs text-gray-400">
                            {level.units.length}/{unitsPerFloor}
                          </div>
                        </div>
                      </div>
                    </DraggableLevel>
                  );
                })}
              </div>
            </TooltipProvider>

            {/* Add Level Button */}
            {isEditMode && (
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={handleAddLevel}
                  className="flex items-center gap-2 text-blue-600 border-blue-300 hover:bg-blue-50"
                >
                  <Plus className="w-4 h-4" />
                  Add Level
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </DndProvider>
  );
}