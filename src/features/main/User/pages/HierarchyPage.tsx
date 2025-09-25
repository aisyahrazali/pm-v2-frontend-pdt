
import { Button } from '../../../../components/ui/button';

import {
  TreePine,
  Plus,
  Upload,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  Edit,
  Trash2,
  Copy,
  Users,
  GripVertical,

} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import React, { useState, useRef, useEffect } from 'react';

interface Employee {
  id: string;
  name: string;
  position: string;
  department?: string;
  email: string;
  phone: string;
}

interface OrgEntity {
  id: string;
  name: string;
  parentId: string | null;
  children: OrgEntity[];
  employees: Employee[];
}

export default function HierarchyPage() {
  const [organizations, setOrganizations] = useState<OrgEntity[]>([]);
  const [newEntityName, setNewEntityName] = useState('');
  const [newEntityParent, setNewEntityParent] = useState<string>('root');
  const [expandedEntities, setExpandedEntities] = useState<Set<string>>(new Set());
  const [expandedEmployeeLists, setExpandedEmployeeLists] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);


  // Initialize sample organizational data
  useEffect(() => {
    const sampleData: OrgEntity[] = [
      {
        id: '1',
        name: 'Board of Directors',
        parentId: null,
        children: [],
        employees: [
          {
            id: 'emp-1',
            name: 'Dato\' Sri Ahmad Ibrahim',
            position: 'Chairman',
            email: 'chairman@cloudcity.com.my',
            phone: '+60 3-2234 5678'
          },
          {
            id: 'emp-2',
            name: 'Tan Sri Lim Wei Ming',
            position: 'Independent Director',
            email: 'director1@cloudcity.com.my',
            phone: '+60 3-2234 5679'
          },
          {
            id: 'emp-3',
            name: 'Datuk Siti Nurhaliza',
            position: 'Non-Executive Director',
            email: 'director2@cloudcity.com.my',
            phone: '+60 3-2234 5680'
          }
        ]
      },
      {
        id: '2',
        name: 'Chief Executive Officer (CEO)',
        parentId: '1',
        children: [],
        employees: [
          {
            id: 'emp-4',
            name: 'Muhammad Arif Rahman',
            position: 'Chief Executive Officer',
            email: 'ceo@cloudcity.com.my',
            phone: '+60 3-2234 5681'
          },
          {
            id: 'emp-ceo-2',
            name: 'Sarah Lim Mei Hua',
            position: 'Executive Vice President',
            email: 'evp@cloudcity.com.my',
            phone: '+60 3-2234 5682'
          },
          {
            id: 'emp-ceo-3',
            name: 'Datuk Ahmad Zulkifli',
            position: 'Chief Operating Officer',
            email: 'coo@cloudcity.com.my',
            phone: '+60 3-2234 5683'
          },
          {
            id: 'emp-ceo-4',
            name: 'Dr. Priya Chandran',
            position: 'Chief Financial Officer',
            email: 'cfo@cloudcity.com.my',
            phone: '+60 3-2234 5684'
          }
        ]
      },
      {
        id: '3',
        name: 'Deputy Chief Executive Officer',
        parentId: '1',
        children: [],
        employees: [
          {
            id: 'emp-5',
            name: 'Sarah Lim Mei Hua',
            position: 'Deputy CEO',
            email: 'dceo@cloudcity.com.my',
            phone: '+60 3-2234 5682'
          }
        ]
      },
      {
        id: '4',
        name: 'General Manager of Property Management',
        parentId: '2',
        children: [],
        employees: [
          {
            id: 'emp-6',
            name: 'Abdul Rahman Ismail',
            position: 'General Manager',
            email: 'gm.property@cloudcity.com.my',
            phone: '+60 3-2234 5683'
          }
        ]
      },
      {
        id: '5',
        name: 'General Manager of Finance & Administration',
        parentId: '2',
        children: [],
        employees: [
          {
            id: 'emp-7',
            name: 'Priya Devi Chandran',
            position: 'General Manager',
            email: 'gm.finance@cloudcity.com.my',
            phone: '+60 3-2234 5684'
          }
        ]
      },
      {
        id: '6',
        name: 'Security & Access Manager',
        parentId: '4',
        children: [],
        employees: [
          {
            id: 'emp-8',
            name: 'Rajesh Kumar Sharma',
            position: 'Security Manager',
            email: 'security@cloudcity.com.my',
            phone: '+60 3-2234 5688'
          }
        ]
      }
    ];

    // Build tree structure
    const buildTree = (entities: OrgEntity[]): OrgEntity[] => {
      const entityMap = new Map<string, OrgEntity>();
      const roots: OrgEntity[] = [];

      entities.forEach(entity => {
        entityMap.set(entity.id, { ...entity, children: [], employees: entity.employees || [] });
      });

      entities.forEach(entity => {
        const currentEntity = entityMap.get(entity.id)!;
        if (entity.parentId === null) {
          roots.push(currentEntity);
        } else {
          const parent = entityMap.get(entity.parentId);
          if (parent) {
            parent.children.push(currentEntity);
          }
        }
      });

      return roots;
    };

    setOrganizations(buildTree(sampleData));
    setExpandedEntities(new Set(['1', '2', '3', '4', '5']));
  }, []);

  const getLevelColor = (level: number) => {
    const colors = [
      'bg-blue-50 text-blue-900 border-blue-300 shadow-blue-100/50',
      'bg-orange-50 text-orange-900 border-orange-300 shadow-orange-100/50',
      'bg-emerald-50 text-emerald-900 border-emerald-300 shadow-emerald-100/50',
      'bg-red-50 text-red-900 border-red-300 shadow-red-100/50',
      'bg-purple-50 text-purple-900 border-purple-300 shadow-purple-100/50',
      'bg-yellow-50 text-yellow-900 border-yellow-300 shadow-yellow-100/50',
      'bg-teal-50 text-teal-900 border-teal-300 shadow-teal-100/50',
      'bg-pink-50 text-pink-900 border-pink-300 shadow-pink-100/50'
    ];
    return colors[level % colors.length];
  };

  const toggleEntityExpansion = (entityId: string) => {
    setExpandedEntities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(entityId)) {
        newSet.delete(entityId);
      } else {
        newSet.add(entityId);
      }
      return newSet;
    });
  };

  const toggleEmployeeListExpansion = (entityId: string) => {
    setExpandedEmployeeLists(prev => {
      const newSet = new Set(prev);
      if (newSet.has(entityId)) {
        newSet.delete(entityId);
      } else {
        newSet.add(entityId);
      }
      return newSet;
    });
  };

  const handleAddEntity = () => {
    if (!newEntityName.trim()) return;

    const newEntity: OrgEntity = {
      id: Date.now().toString(),
      name: newEntityName.trim(),
      parentId: newEntityParent === 'root' ? null : newEntityParent,
      children: [],
      employees: []
    };

    const addEntityToTree = (entities: OrgEntity[]): OrgEntity[] => {
      if (newEntity.parentId === null) {
        return [...entities, newEntity];
      }

      return entities.map(entity => ({
        ...entity,
        children: entity.id === newEntity.parentId
          ? [...entity.children, newEntity]
          : addEntityToTree(entity.children)
      }));
    };

    setOrganizations(prev => addEntityToTree(prev));
    setNewEntityName('');
    setNewEntityParent('root');
  };

  const handleAddChildEntity = (parentEntity: OrgEntity) => {
    const childEntity: OrgEntity = {
      id: Date.now().toString(),
      name: `New Department`,
      parentId: parentEntity.id,
      children: [],
      employees: []
    };

    const addChildToTree = (entities: OrgEntity[]): OrgEntity[] => {
      return entities.map(entity => {
        if (entity.id === parentEntity.id) {
          return {
            ...entity,
            children: [...entity.children, childEntity]
          };
        } else if (entity.children.length > 0) {
          return {
            ...entity,
            children: addChildToTree(entity.children)
          };
        }
        return entity;
      });
    };

    setOrganizations(prev => addChildToTree(prev));
    setExpandedEntities(prev => new Set([...prev, parentEntity.id]));
  };

  const handleEditEntity = (entity: OrgEntity) => {
    setNewEntityName(entity.name);
    setNewEntityParent(entity.parentId || 'root');
  };

  const handleDeleteEntity = (entityToDelete: OrgEntity) => {
    const deleteFromTree = (entities: OrgEntity[]): OrgEntity[] => {
      return entities
        .filter(entity => entity.id !== entityToDelete.id)
        .map(entity => ({
          ...entity,
          children: deleteFromTree(entity.children)
        }));
    };

    setOrganizations(prev => deleteFromTree(prev));
    setExpandedEntities(prev => {
      const newSet = new Set(prev);
      newSet.delete(entityToDelete.id);
      return newSet;
    });
  };

  const handleDuplicateEntity = (entity: OrgEntity) => {
    const duplicatedEntity: OrgEntity = {
      id: Date.now().toString(),
      name: `${entity.name} (Copy)`,
      parentId: entity.parentId,
      children: [],
      employees: entity.employees || []
    };

    if (entity.parentId === null) {
      setOrganizations(prev => [...prev, duplicatedEntity]);
    } else {
      const addDuplicateToTree = (entities: OrgEntity[]): OrgEntity[] => {
        return entities.map(e => {
          if (e.id === entity.parentId) {
            return {
              ...e,
              children: [...e.children, duplicatedEntity]
            };
          } else if (e.children.length > 0) {
            return {
              ...e,
              children: addDuplicateToTree(e.children)
            };
          }
          return e;
        });
      };

      setOrganizations(prev => addDuplicateToTree(prev));
    }

    if (entity.parentId) {
      setExpandedEntities(prev => new Set([...prev, entity.parentId!]));
    }
  };

  const handleBulkImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      console.log('Processing files:', Array.from(files).map(f => f.name));
      // Mock processing
      setTimeout(() => {
        console.log('Files processed successfully');
      }, 1000);
    }
  };

  const renderOrgEntity = (entity: OrgEntity, depth: number = 0): React.ReactNode => {
    const isExpanded = expandedEntities.has(entity.id);
    const hasChildren = entity.children.length > 0;
    const paddingLeft = depth * 32;
    const isEmployeeListExpanded = expandedEmployeeLists.has(entity.id);
    const employees = entity.employees || [];
    const maxEmployeesToShow = entity.id === '2' ? 8 : 6;
    const hasMoreEmployees = employees.length > maxEmployeesToShow;
    const displayedEmployees = isEmployeeListExpanded
      ? employees
      : employees.slice(0, maxEmployeesToShow);

    return (
      <div key={entity.id} className="relative">
        <div className="space-y-3">
          <div
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-sm relative z-10 ${getLevelColor(depth)} hover:shadow-md`}
            style={{ marginLeft: `${paddingLeft}px` }}
          >
            <div className="flex items-start gap-2 flex-1">
              <div className="flex items-center">
                <div className="p-0 h-6 w-6 text-gray-400 hover:text-gray-600 transition-colors duration-200 flex items-center justify-center cursor-grab">
                  <GripVertical className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-center">
                {hasChildren ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleEntityExpansion(entity.id)}
                    className="p-0 h-6 w-6 text-gray-500 hover:text-gray-700"
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                ) : (
                  <div className="w-6" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-semibold text-gray-900">
                        {entity.name}
                      </h4>
                      {employees && employees.length > 0 && (
                        <Button
                          variant="ghost"
                          onClick={() => toggleEmployeeListExpansion(entity.id)}
                          className="flex items-center gap-2 px-2 py-1 h-auto text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md"
                        >
                          <Users className="h-3 w-3" />
                          <span className="font-medium">
                            {employees.length} User{employees.length > 1 ? 's' : ''}
                          </span>
                          <ChevronRight
                            className={`h-3 w-3 transition-transform duration-200 ${isEmployeeListExpanded ? 'transform rotate-90' : ''
                              }`}
                          />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAddChildEntity(entity)}
                      className="text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditEntity(entity)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Entity
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicateEntity(entity)}>
                          <Copy className="h-4 w-4 mr-2" />
                          Duplicate Entity
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => handleDeleteEntity(entity)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Entity
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {employees && employees.length > 0 && isEmployeeListExpanded && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                      {displayedEmployees.map((employee) => (
                        <div key={employee.id} className="p-2 bg-gray-50 rounded border text-xs">
                          <div className="font-medium text-gray-900 truncate">{employee.name}</div>
                          <div className="text-gray-600 truncate">{employee.position}</div>
                        </div>
                      ))}
                    </div>

                    {hasMoreEmployees && (
                      <div className="flex justify-center mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleEmployeeListExpansion(entity.id)}
                          className="text-gray-500 hover:text-gray-700 text-xs h-auto py-1 px-2"
                        >
                          {employees.length > maxEmployeesToShow && displayedEmployees.length === maxEmployeesToShow
                            ? `View All (${employees.length})`
                            : `Show Less`
                          }
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {hasChildren && isExpanded && (
            <div className="space-y-3">
              {entity.children.map((child) => (
                <div key={child.id}>
                  {renderOrgEntity(child, depth + 1)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">User Hierarchy</h1>
          <p className="text-muted-foreground">Configure and manage your organizational structure and reporting lines</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={handleBulkImport} className="bg-blue-600 hover:bg-blue-700">
            <Upload className="h-4 w-4 mr-2" />
            Bulk Import
          </Button>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        multiple
        accept=".xlsx,.xls,.csv,image/*"
        className="hidden"
      />
     
          {organizations.length > 0 ? (
            <div className="space-y-4">
              {organizations.map((entity) => renderOrgEntity(entity, 0))}
            </div>
          ) : (
            <div className="text-center py-12">
              <TreePine className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No organizational structure created yet</p>
              <p className="text-sm text-gray-400">Add your first department or role to get started</p>
            </div>
          )}
       
    </div>
  );
}