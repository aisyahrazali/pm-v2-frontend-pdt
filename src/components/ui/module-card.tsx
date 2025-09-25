import React, { useState, useMemo } from 'react';
import { Button } from './button';
import { Switch } from './switch';
import { Checkbox } from './checkbox';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';
import { ChevronRight, CheckSquare, Square, Minus } from 'lucide-react';

interface ModuleCardProps {
  module: {
    key: string;
    name: string;
    description: string;
    icon: React.ComponentType<any>;
    bgClass: string;
    borderClass: string;
    colorClass: string;
    subModules: Array<{
      name: string;
      tooltip: string;
      group?: string; // Optional group for e-billing module
    }>;
  };
  isEnabled: boolean;
  isExpanded: boolean;
  permissions: Record<string, boolean>;
  onModuleToggle: (moduleKey: string, enabled: boolean) => void;
  onExpansionToggle: (moduleKey: string) => void;
  onPermissionChange: (moduleKey: string, subModule: any, action: string, enabled: boolean) => void;
  onModulePermissionToggle: (moduleKey: string, action: string, enabled: boolean) => void;
}

const isPermissionEnabled = (moduleKey: string, subModule: any, action: string, permissions: Record<string, boolean>): boolean => {
  const subModuleName = typeof subModule === 'object' ? subModule.name : subModule;
  return permissions[`${moduleKey}-${subModuleName}-${action}`] || false;
};

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  isEnabled,
  isExpanded,
  permissions,
  onModuleToggle,
  onExpansionToggle,
  onPermissionChange,
  onModulePermissionToggle
}) => {
  // State for managing accordion groups (for modules with groups) - only one open at a time
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => {
    // Check if any submodules have groups
    const hasGroups = module.subModules.some(subModule => subModule.group);

    if (hasGroups && module.subModules.length > 0) {
      // For building module, initialize with "General" group expanded if it exists
      if (module.key === 'building') {
        const ungroupedExists = module.subModules.some(subModule => !subModule.group);
        if (ungroupedExists) {
          return new Set(['General']);
        }
      }

      // For other modules, initialize with the first group expanded
      const firstGroup = module.subModules.find(subModule => subModule.group)?.group || 'Other';
      return new Set([firstGroup]);
    }
    return new Set();
  });

  const handleEnhancedModuleToggle = (moduleKey: string, checked: boolean) => {
    onModuleToggle(moduleKey, checked);
    if (checked) {
      onExpansionToggle(moduleKey);
    }
  };

  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev => {
      // For single accordion behavior: if clicking the same group, close it, otherwise open only the clicked group
      if (prev.has(groupName)) {
        return new Set(); // Close the currently open group
      } else {
        return new Set([groupName]); // Open only the clicked group
      }
    });
  };

  // Group submodules for modules that have grouped submodules
  const groupedSubModules = useMemo(() => {
    // Check if any submodules have a group property
    const hasGroups = module.subModules.some(subModule => subModule.group);

    if (!hasGroups) {
      return null;
    }

    const groups: Record<string, Array<{ name: string; tooltip: string; group?: string }>> = {};
    const ungrouped: Array<{ name: string; tooltip: string; group?: string }> = [];

    module.subModules.forEach(subModule => {
      if (subModule.group) {
        const groupName = subModule.group;
        if (!groups[groupName]) {
          groups[groupName] = [];
        }
        groups[groupName].push(subModule);
      } else {
        ungrouped.push(subModule);
      }
    });

    // Add ungrouped items first if any exist
    const result: Record<string, Array<{ name: string; tooltip: string; group?: string }>> = {};

    if (ungrouped.length > 0) {
      result['General'] = ungrouped;
    }

    // Add grouped items
    Object.entries(groups).forEach(([groupName, groupItems]) => {
      result[groupName] = groupItems;
    });

    return result;
  }, [module.subModules]);

  return (
    <TooltipProvider>
      <div
        key={module.key}
        className={`rounded-lg border-2 transition-all duration-200 ${
          (isEnabled || module.key === 'general-configuration')
            ? `${module.bgClass} ${module.borderClass}`
            : 'bg-gray-50 border-gray-200'
        }`}
      >
        <div
          className={`p-4 ${module.key === 'general-configuration' ? '' : 'cursor-pointer'}`}
          onClick={module.key === 'general-configuration' ? undefined : () => handleEnhancedModuleToggle(module.key, !isEnabled)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-md ${
                (isEnabled || module.key === 'general-configuration')
                  ? 'bg-white/50'
                  : 'bg-gray-100'
              }`}>
                <module.icon className={`w-5 h-5 ${
                  (isEnabled || module.key === 'general-configuration')
                    ? module.colorClass
                    : 'text-gray-400'
                }`} />
              </div>
              <div>
                <div className={`font-medium ${
                  (isEnabled || module.key === 'general-configuration') ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {module.name}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {module.description}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {module.subModules.length} {module.key === 'general-configuration' ? 'information types' : 'sub-modules'}
                </div>
              </div>
            </div>
            {module.key !== 'general-configuration' && (
              <div className="flex items-center space-x-3">
                <Switch
                  checked={isEnabled}
                  onCheckedChange={(checked) => handleEnhancedModuleToggle(module.key, checked)}
                  onClick={(e) => e.stopPropagation()}
                  className={`data-[state=checked]:${module.key === 'general-configuration' ? 'bg-purple-600' : 'bg-blue-600'}`}
                />
                {isEnabled && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExpansionToggle(module.key);
                    }}
                    className="p-2"
                  >
                    <ChevronRight className={`w-4 h-4 transition-transform ${
                      isExpanded ? 'rotate-90' : ''
                    }`} />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Permission Configuration */}
        {((isEnabled && isExpanded) || module.key === 'general-configuration') && (
          <div className="border-t border-gray-200 bg-white rounded-b-lg">
            <div className="px-4 py-3 bg-white border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">Permission Configuration</h4>
                  <p className="text-xs text-gray-600 mt-1">Configure access levels for {module.name} {module.key === 'general-configuration' ? 'information types' : 'sub-modules'}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      module.subModules.forEach(subModule => {
                        ['view', 'edit', 'add', 'delete'].forEach(action => {
                          onPermissionChange(module.key, subModule, action, true);
                        });
                      });
                    }}
                    className="text-xs px-2 py-1 h-7 border-gray-300"
                  >
                    All
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      module.subModules.forEach(subModule => {
                        ['view', 'edit', 'add', 'delete'].forEach(action => {
                          onPermissionChange(module.key, subModule, action, false);
                        });
                      });
                    }}
                    className="text-xs px-2 py-1 h-7 border-gray-300"
                  >
                    None
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="overflow-hidden border border-gray-200 rounded-md rounded-b-lg">
                {groupedSubModules ? (
                  // Module with grouped accordion structure
                  <div className="space-y-0">
                    {Object.entries(groupedSubModules).map(([groupName, groupSubModules], groupIndex) => (
                      <div key={groupName} className={`${groupIndex > 0 ? 'border-t border-gray-200' : ''}`}>
                        {/* Group Header */}
                        <div
                          className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                          onClick={() => toggleGroup(groupName)}
                        >
                          <div className="flex items-center justify-between px-4 py-3">
                            <div className="flex items-center space-x-2">
                              <ChevronRight
                                className={`w-4 h-4 text-gray-500 transition-transform ${
                                  expandedGroups.has(groupName) ? 'rotate-90' : ''
                                }`}
                              />
                              <span className="font-medium text-gray-700 text-sm">{groupName}</span>
                              <span className="text-xs text-gray-500">({groupSubModules.length} items)</span>
                            </div>
                          </div>
                        </div>

                        {/* Group Content - Accordion */}
                        {expandedGroups.has(groupName) && (
                          <div className="bg-white">
                            <table className="w-full text-sm table-fixed">
                              <colgroup>
                                <col className="w-[40%]" />
                                <col className="w-[15%]" />
                                <col className="w-[15%]" />
                                <col className="w-[15%]" />
                                <col className="w-[15%]" />
                              </colgroup>
                              <thead>
                                <tr className="border-b border-gray-200 bg-white">
                                  <th className="text-left py-2 px-3 font-medium text-gray-600 w-[40%]">
                                    {groupName === 'Shared Settings' ? 'Features' : 'Sub-Modules'}
                                  </th>
                                  {(module.key === 'reports' ? ['view', 'generate', 'export'] : ['view', 'edit', 'add', 'delete']).map((action) => (
                                    <th key={action} className="text-center py-2 px-2 font-medium text-gray-600 w-[15%]">
                                      <div className="flex items-center justify-center space-x-1">
                                        <span className="capitalize text-xs">{action}</span>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            const allEnabled = groupSubModules.every(subModule =>
                                              isPermissionEnabled(module.key, subModule, action, permissions)
                                            );
                                            groupSubModules.forEach(subModule => {
                                              onPermissionChange(module.key, subModule, action, !allEnabled);
                                            });
                                          }}
                                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                                        >
                                          {(() => {
                                            const enabledCount = groupSubModules.filter(subModule =>
                                              isPermissionEnabled(module.key, subModule, action, permissions)
                                            ).length;

                                            if (enabledCount === 0) {
                                              return <Square className="w-3 h-3 text-gray-400" />;
                                            } else if (enabledCount === groupSubModules.length) {
                                              return <CheckSquare className="w-3 h-3 text-blue-600" />;
                                            } else {
                                              return <Minus className="w-3 h-3 text-blue-600" />;
                                            }
                                          })()}
                                        </button>
                                      </div>
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {groupSubModules.map((subModule, subIndex) => {
                                  const subModuleName = typeof subModule === 'object' ? subModule.name : subModule;
                                  const tooltip = typeof subModule === 'object' ? subModule.tooltip : null;

                                  return (
                                    <tr key={`${module.key}-${groupName}-${subIndex}`} className="border-b border-gray-100 last:border-b-0 bg-white hover:bg-gray-25">
                                      <td className="py-2 px-3 w-[40%]">
                                        {tooltip ? (
                                          <Tooltip>
                                            <TooltipTrigger asChild>
                                              <span className="text-sm text-gray-900 cursor-pointer hover:text-blue-600 transition-colors">
                                                {subModuleName}
                                              </span>
                                            </TooltipTrigger>
                                            <TooltipContent side="right" className="max-w-xs" sideOffset={5}>
                                              <p className="text-xs">{tooltip}</p>
                                            </TooltipContent>
                                          </Tooltip>
                                        ) : (
                                          <span className="text-sm text-gray-900">{subModuleName}</span>
                                        )}
                                      </td>
                                      {(module.key === 'reports' ? ['view', 'generate', 'export'] : ['view', 'edit', 'add', 'delete']).map((action) => (
                                        <td key={action} className="py-2 px-2 text-center w-[15%]">
                                          <Checkbox
                                            checked={isPermissionEnabled(module.key, subModule, action, permissions)}
                                            onCheckedChange={(checked) =>
                                              onPermissionChange(module.key, subModule, action, checked === true)
                                            }
                                            className="h-4 w-4 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                                          />
                                        </td>
                                      ))}
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  // Regular table structure for all other modules
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-white rounded-b">
                        <th className="text-left py-2 px-3 font-medium text-gray-600">
                          {module.key === 'general-configuration' ? 'Information Type' : 'Sub-Modules'}
                        </th>
                        {(module.key === 'reports' ? ['view', 'generate', 'export'] : ['view', 'edit', 'add', 'delete']).map((action) => (
                          <th key={action} className="text-center py-2 px-2 font-medium text-gray-600">
                            <div className="flex items-center justify-center space-x-1">
                              <span className="capitalize text-xs">{action}</span>
                              <button
                                onClick={() => {
                                  const allEnabled = module.subModules.every(subModule =>
                                    isPermissionEnabled(module.key, subModule, action, permissions)
                                  );
                                  onModulePermissionToggle(module.key, action, !allEnabled);
                                }}
                                className="p-1 hover:bg-gray-200 rounded transition-colors"
                              >
                                {(() => {
                                  const enabledCount = module.subModules.filter(subModule =>
                                    isPermissionEnabled(module.key, subModule, action, permissions)
                                  ).length;

                                  if (enabledCount === 0) {
                                    return <Square className="w-3 h-3 text-gray-400" />;
                                  } else if (enabledCount === module.subModules.length) {
                                    return <CheckSquare className="w-3 h-3 text-blue-600" />;
                                  } else {
                                    return <Minus className="w-3 h-3 text-blue-600" />;
                                  }
                                })()}
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {module.subModules.map((subModule, subIndex) => {
                        const subModuleName = typeof subModule === 'object' ? subModule.name : subModule;
                        const tooltip = typeof subModule === 'object' ? subModule.tooltip : null;

                        return (
                          <tr key={`${module.key}-${subIndex}`} className="border-b border-gray-100 last:border-b-0 bg-white hover:bg-gray-25">
                            <td className="py-2 px-3">
                              {tooltip ? (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="text-sm text-gray-900 cursor-pointer hover:text-blue-600 transition-colors">
                                      {subModuleName}
                                    </span>
                                  </TooltipTrigger>
                                  <TooltipContent side="right" className="max-w-xs" sideOffset={5}>
                                    <p className="text-xs">{tooltip}</p>
                                  </TooltipContent>
                                </Tooltip>
                              ) : (
                                <span className="text-sm text-gray-900">{subModuleName}</span>
                              )}
                            </td>
                            {(module.key === 'reports' ? ['view', 'generate', 'export'] : ['view', 'edit', 'add', 'delete']).map((action) => (
                              <td key={action} className="py-2 px-2 text-center">
                                <Checkbox
                                  checked={isPermissionEnabled(module.key, subModule, action, permissions)}
                                  onCheckedChange={(checked) =>
                                    onPermissionChange(module.key, subModule, action, checked === true)
                                  }
                                  className="h-4 w-4 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                                />
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
};

ModuleCard.displayName = "ModuleCard";