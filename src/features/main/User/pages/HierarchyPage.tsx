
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
  Check,
  X,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { ConfirmationModal } from '../modal/ConfirmationModal';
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
  parentId?: string | null;
  children: OrgEntity[];
  employees: Employee[];
  isEditing?: boolean;
}

export default function HierarchyPage() {
  const [organizations, setOrganizations] = useState<OrgEntity[]>([]);
  const [newEntityName, setNewEntityName] = useState('');
  const [expandedEntities, setExpandedEntities] = useState<Set<string>>(new Set());
  const [expandedEmployeeLists, setExpandedEmployeeLists] = useState<Set<string>>(new Set());
  const [editingEntity, setEditingEntity] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [newlyCreatedEntities, setNewlyCreatedEntities] = useState<Set<string>>(new Set());
  const [draggedEntity, setDraggedEntity] = useState<string | null>(null);
  const [dragOverEntity, setDragOverEntity] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [entityToDelete, setEntityToDelete] = useState<OrgEntity | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  // Initialize empty organizational structure
  useEffect(() => {
    setOrganizations([]);
    setExpandedEntities(new Set());
  }, []);

  // Validation function to check for duplicate names
  const isDuplicateName = (name: string, currentEntityId: string, parentId: string | null): boolean => {
    const trimmedName = name.trim().toLowerCase();

    // Find siblings (entities with same parent)
    const findSiblings = (entities: OrgEntity[], targetParentId: string | null): OrgEntity[] => {
      let siblings: OrgEntity[] = [];

      if (targetParentId === null) {
        // Root level entities
        siblings = entities.filter(entity => entity.parentId === null);
      } else {
        // Find the parent and get its children
        const findChildren = (entities: OrgEntity[]): OrgEntity[] => {
          for (const entity of entities) {
            if (entity.id === targetParentId) {
              return entity.children;
            }
            const childResult = findChildren(entity.children);
            if (childResult.length > 0) return childResult;
          }
          return [];
        };
        siblings = findChildren(entities);
      }

      return siblings;
    };

    const siblings = findSiblings(organizations, parentId);

    // Check if any sibling has the same name (excluding the current entity being edited)
    return siblings.some(sibling =>
      sibling.id !== currentEntityId &&
      sibling.name.trim().toLowerCase() === trimmedName
    );
  };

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


  const handleCreateFirstEntity = (entityName: string) => {
    // Check for duplicate at root level
    if (isDuplicateName(entityName, '', null)) {
      setNameError('This name already exists');
      return;
    }

    const newEntity: OrgEntity = {
      id: Date.now().toString(),
      name: entityName,
      parentId: null,
      children: [],
      employees: []
    };

    // Create an example child entity with users if it's "Board of Directors"
    let organizationTree = [newEntity];
    let expandedIds = new Set([newEntity.id]);

    if (entityName === 'Board of Directors') {
      const exampleChild: OrgEntity = {
        id: (Date.now() + 1).toString(),
        name: 'Executive Management',
        parentId: newEntity.id,
        children: [],
        employees: [
          {
            id: 'emp-1',
            name: 'Sarah Chen Wei Ming',
            position: 'Chief Executive Officer',
            email: 'sarah.chen@company.com.my',
            phone: '+60 3-2234 5678'
          },
          {
            id: 'emp-2',
            name: 'Ahmad Zulkifli bin Rahman',
            position: 'Chief Financial Officer',
            email: 'ahmad.zulkifli@company.com.my',
            phone: '+60 3-2234 5679'
          },
          {
            id: 'emp-3',
            name: 'Dr. Priya Devi Chandran',
            position: 'Chief Operating Officer',
            email: 'priya.chandran@company.com.my',
            phone: '+60 3-2234 5680'
          }
        ]
      };

      newEntity.children = [exampleChild];
      expandedIds.add(exampleChild.id);
    }

    setOrganizations(organizationTree);
    setExpandedEntities(expandedIds);

    // If creating with placeholder name, immediately start editing
    if (entityName === 'New Department' || entityName === 'New Entity') {
      setEditingEntity(newEntity.id);
      setEditingName(entityName);
    }
  };

  const handleAddChildEntity = (parentEntity: OrgEntity) => {
    // Generate a unique name by checking existing siblings
    const generateUniqueName = (baseName: string, parentId: string): string => {
      let counter = 1;
      let newName = baseName;

      // Keep incrementing until we find a unique name
      while (isDuplicateName(newName, '', parentId)) {
        counter++;
        newName = `${baseName} ${counter}`;
      }

      return newName;
    };

    const uniqueName = generateUniqueName('New Department', parentEntity.id);

    const childEntity: OrgEntity = {
      id: Date.now().toString(),
      name: uniqueName,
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

    // Mark as newly created and immediately start editing
    setNewlyCreatedEntities(prev => new Set([...prev, childEntity.id]));
    setEditingEntity(childEntity.id);
    setEditingName(childEntity.name);
  };

  const handleEditEntity = (entity: OrgEntity) => {
    setEditingEntity(entity.id);
    setEditingName(entity.name);
  };

  const handleSaveEdit = (entityId: string) => {
    if (!editingName.trim()) {
      setNameError('Name cannot be empty');
      return;
    }

    // Find the entity to get its parent ID
    const findEntity = (entities: OrgEntity[], id: string): OrgEntity | null => {
      for (const entity of entities) {
        if (entity.id === id) return entity;
        const found = findEntity(entity.children, id);
        if (found) return found;
      }
      return null;
    };

    const currentEntity = findEntity(organizations, entityId);
    if (!currentEntity) return;

    // Check for duplicate name
    if (isDuplicateName(editingName, entityId, currentEntity.parentId || null)) {
      setNameError('This name already exists at the same level');
      return;
    }

    const updateEntityInTree = (entities: OrgEntity[]): OrgEntity[] => {
      return entities.map(entity => {
        if (entity.id === entityId) {
          return { ...entity, name: editingName.trim() };
        } else if (entity.children.length > 0) {
          return {
            ...entity,
            children: updateEntityInTree(entity.children)
          };
        }
        return entity;
      });
    };

    setOrganizations(prev => updateEntityInTree(prev));
    setEditingEntity(null);
    setEditingName('');
    setNameError(null);

    // Remove from newly created entities as it's now confirmed
    setNewlyCreatedEntities(prev => {
      const newSet = new Set(prev);
      newSet.delete(entityId);
      return newSet;
    });
  };

  const handleCancelEdit = () => {
    const entityId = editingEntity;
    setEditingEntity(null);
    setEditingName('');
    setNameError(null);

    // If this was a newly created entity, delete it on cancel
    if (entityId && newlyCreatedEntities.has(entityId)) {
      const findAndDelete = (entities: OrgEntity[]): OrgEntity[] => {
        return entities
          .filter(entity => entity.id !== entityId)
          .map(entity => ({
            ...entity,
            children: findAndDelete(entity.children)
          }));
      };

      setOrganizations(prev => findAndDelete(prev));
      setNewlyCreatedEntities(prev => {
        const newSet = new Set(prev);
        newSet.delete(entityId);
        return newSet;
      });
    }
  };

  const handleDeleteEntity = (entity: OrgEntity) => {
    setEntityToDelete(entity);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteEntity = () => {
    if (!entityToDelete) return;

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

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setEntityToDelete(null);
  };

  const handleDuplicateEntity = (entity: OrgEntity) => {
    // Generate unique name for duplicate
    const generateUniqueDuplicateName = (baseName: string, parentId: string | null): string => {
      let counter = 1;
      let newName = `${baseName} (Copy)`;

      // Keep incrementing until we find a unique name
      while (isDuplicateName(newName, '', parentId)) {
        counter++;
        newName = counter === 2 ? `${baseName} (Copy 2)` : `${baseName} (Copy ${counter})`;
      }

      return newName;
    };

    const uniqueName = generateUniqueDuplicateName(entity.name, entity.parentId || null);

    const duplicatedEntity: OrgEntity = {
      id: Date.now().toString(),
      name: uniqueName,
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

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, entityId: string) => {
    setDraggedEntity(entityId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', entityId);
  };

  const handleDragOver = (e: React.DragEvent, entityId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverEntity(entityId);
  };

  const handleDragLeave = () => {
    setDragOverEntity(null);
  };

  const handleDrop = (e: React.DragEvent, targetEntityId: string) => {
    e.preventDefault();

    if (!draggedEntity || draggedEntity === targetEntityId) {
      setDraggedEntity(null);
      setDragOverEntity(null);
      return;
    }

    // Prevent dropping an entity onto its own descendant
    const isDescendant = (parentId: string, childId: string, entities: OrgEntity[]): boolean => {
      for (const entity of entities) {
        if (entity.id === childId) {
          if (entity.parentId === parentId) return true;
          if (entity.parentId && isDescendant(parentId, entity.parentId, entities)) return true;
        }
        if (entity.children.length > 0) {
          if (isDescendant(parentId, childId, entity.children)) return true;
        }
      }
      return false;
    };

    const flattenEntities = (entities: OrgEntity[]): OrgEntity[] => {
      const flat: OrgEntity[] = [];
      const traverse = (entities: OrgEntity[]) => {
        entities.forEach(entity => {
          flat.push(entity);
          if (entity.children.length > 0) {
            traverse(entity.children);
          }
        });
      };
      traverse(entities);
      return flat;
    };

    const allEntities = flattenEntities(organizations);

    if (isDescendant(draggedEntity, targetEntityId, allEntities)) {
      setDraggedEntity(null);
      setDragOverEntity(null);
      return;
    }

    // Move the entity
    moveEntity(draggedEntity, targetEntityId);
    setDraggedEntity(null);
    setDragOverEntity(null);
  };

  const moveEntity = (entityId: string, newParentId: string) => {
    // Find the entity to move first
    const findEntityRecursively = (entities: OrgEntity[]): OrgEntity | null => {
      for (const entity of entities) {
        if (entity.id === entityId) {
          return entity;
        }
        const found = findEntityRecursively(entity.children);
        if (found) return found;
      }
      return null;
    };

    const entityToMove = findEntityRecursively(organizations);
    if (!entityToMove) return;

    // Remove the entity from its current position
    const removeEntity = (entities: OrgEntity[]): OrgEntity[] => {
      return entities
        .filter(entity => entity.id !== entityId)
        .map(entity => ({
          ...entity,
          children: removeEntity(entity.children)
        }));
    };

    // Add the entity to its new parent
    const addEntityToParent = (entities: OrgEntity[]): OrgEntity[] => {
      return entities.map(entity => {
        if (entity.id === newParentId) {
          const movedEntity: OrgEntity = {
            id: entityToMove.id,
            name: entityToMove.name,
            parentId: newParentId,
            children: entityToMove.children,
            employees: entityToMove.employees,
            isEditing: entityToMove.isEditing
          };
          return {
            ...entity,
            children: [...entity.children, movedEntity]
          };
        }
        return {
          ...entity,
          children: addEntityToParent(entity.children)
        };
      });
    };

    // If moving to root level
    if (newParentId === 'root') {
      const updatedTree = removeEntity(organizations);
      const movedEntity: OrgEntity = {
        id: entityToMove.id,
        name: entityToMove.name,
        parentId: null,
        children: entityToMove.children,
        employees: entityToMove.employees,
        isEditing: entityToMove.isEditing
      };
      setOrganizations([...updatedTree, movedEntity]);
    } else {
      const updatedTree = removeEntity(organizations);
      const finalTree = addEntityToParent(updatedTree);
      setOrganizations(finalTree);
    }

    // Ensure target parent is expanded
    setExpandedEntities(prev => new Set([...prev, newParentId]));
  };

  const renderOrgEntity = (entity: OrgEntity, depth: number = 0, isLastChild: boolean = false): React.ReactNode => {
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
        {/* Hierarchy connection lines */}
        {depth > 0 && (
          <>
            {/* Vertical line continuing from parent */}
            <div
              className="absolute w-0.5 bg-gray-300"
              style={{
                left: `${paddingLeft - 16}px`,
                top: '0px',
                height: isLastChild ? '28px' : '100%'
              }}
            />
            {/* Horizontal line connecting to card */}
            <div
              className="absolute w-4 h-0.5 bg-gray-300"
              style={{
                left: `${paddingLeft - 16}px`,
                top: '28px'
              }}
            />
          </>
        )}

        <div className="space-y-3">
          <div
            draggable={!editingEntity}
            onDragStart={(e) => handleDragStart(e, entity.id)}
            onDragOver={(e) => handleDragOver(e, entity.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, entity.id)}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-sm relative z-10 ${getLevelColor(depth)} hover:shadow-md ${
              draggedEntity === entity.id ? 'opacity-50 scale-95' : ''
            } ${
              dragOverEntity === entity.id && draggedEntity && draggedEntity !== entity.id
                ? 'ring-2 ring-blue-400 border-blue-400 transform scale-105'
                : ''
            }`}
            style={{ marginLeft: `${paddingLeft}px` }}
          >
            <div className="flex items-start gap-2 flex-1">
              <div className="flex items-center">
                <div className="p-0 h-6 w-6 text-gray-400 hover:text-gray-600 transition-colors duration-200 flex items-center justify-center cursor-grab active:cursor-grabbing">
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
                      {editingEntity === entity.id ? (
                        <div className="flex flex-col gap-1 flex-1">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => {
                                setEditingName(e.target.value);
                                setNameError(null); // Clear error on typing
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleSaveEdit(entity.id);
                                } else if (e.key === 'Escape') {
                                  handleCancelEdit();
                                }
                              }}
                              className={`flex-1 px-2 py-1 text-sm font-semibold text-gray-900 bg-white border rounded focus:outline-none focus:ring-2 ${
                                nameError
                                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                                  : 'border-blue-300 focus:ring-blue-500 focus:border-blue-500'
                              }`}
                              autoFocus
                            />
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleSaveEdit(entity.id)}
                                className="h-6 w-6 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleCancelEdit}
                                className="h-6 w-6 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          {nameError && (
                            <div className="text-xs text-red-600 px-2">
                              {nameError}
                            </div>
                          )}
                        </div>
                      ) : (
                        <h4 className="font-semibold text-gray-900">
                          {entity.name}
                        </h4>
                      )}
                      {employees && employees.length > 0 && !editingEntity && (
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
            <div className="space-y-3 relative">
              {/* Vertical line for children */}
              {entity.children.length > 0 && (
                <div
                  className="absolute w-0.5 bg-gray-300"
                  style={{
                    left: `${paddingLeft + 16}px`,
                    top: '-28px',
                    height: `${entity.children.length * 90 + 28}px`
                  }}
                />
              )}
              {entity.children.map((child, index) => (
                <div key={child.id}>
                  {renderOrgEntity(child, depth + 1, index === entity.children.length - 1)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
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
              {organizations.map((entity, index) => renderOrgEntity(entity, 0, index === organizations.length - 1))}

              {/* Drop zone for root level */}
              {draggedEntity && (
                <div
                  onDragOver={(e) => handleDragOver(e, 'root')}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, 'root')}
                  className={`min-h-16 border-2 border-dashed rounded-lg flex items-center justify-center transition-all duration-200 ${
                    dragOverEntity === 'root'
                      ? 'border-blue-400 bg-blue-50 text-blue-600'
                      : 'border-gray-300 text-gray-400'
                  }`}
                >
                  <div className="text-sm font-medium">
                    Drop here to move to root level
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="text-center py-12 px-6">
                <div className="mb-6">
                  <TreePine className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No organizational structure created yet</h3>
                  <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                    Build your organizational hierarchy by starting with your top-level department or executive role.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="text-left max-w-md mx-auto">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Create your first organizational entity
                    </label>
                    <div className="space-y-2">
                      <div className="flex gap-3">
                        <input
                          type="text"
                          value={newEntityName}
                          onChange={(e) => {
                            setNewEntityName(e.target.value);
                            setNameError(null); // Clear error on typing
                          }}
                          placeholder="e.g., Board of Directors, Executive Team..."
                          className={`flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 ${
                            nameError
                              ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                              : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
                          }`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && newEntityName.trim()) {
                              handleCreateFirstEntity(newEntityName.trim());
                            }
                          }}
                        />
                        <Button
                          onClick={() => {
                            if (newEntityName.trim()) {
                              handleCreateFirstEntity(newEntityName.trim());
                            }
                          }}
                          disabled={!newEntityName.trim()}
                          className="bg-blue-600 hover:bg-blue-700 px-4"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Create
                        </Button>
                      </div>
                      {nameError && (
                        <div className="text-xs text-red-600 px-1">
                          {nameError}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-xs text-gray-500 mb-4">Quick start with common structures:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {[
                        'Board of Directors',
                        'Executive Team',
                        'Management',
                        'Corporate Structure'
                      ].map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => {
                            setNewEntityName(suggestion);
                            handleCreateFirstEntity(suggestion);
                          }}
                          className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <Button
                      onClick={handleBulkImport}
                      variant="outline"
                      className="text-gray-600 border-gray-300"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Or import existing structure
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

    </div>

    {/* Delete Confirmation Modal */}
    <ConfirmationModal
      isOpen={isDeleteModalOpen}
      onClose={handleCloseDeleteModal}
      onConfirm={confirmDeleteEntity}
      title="Delete Hierarchy Entity"
      description={
        entityToDelete ? (
          <div className="space-y-2">
            <p>
              Are you sure you want to delete "<strong>{entityToDelete.name}</strong>"?
            </p>
            {entityToDelete.children && entityToDelete.children.length > 0 && (
              <p className="text-red-600 text-sm">
                <strong>Warning:</strong> This will also delete {entityToDelete.children.length} child entit{entityToDelete.children.length === 1 ? 'y' : 'ies'}.
              </p>
            )}
            {entityToDelete.employees && entityToDelete.employees.length > 0 && (
              <p className="text-orange-600 text-sm">
                This entity contains {entityToDelete.employees.length} user{entityToDelete.employees.length === 1 ? '' : 's'}.
              </p>
            )}
            <p className="text-gray-600 text-sm">
              This action cannot be undone.
            </p>
          </div>
        ) : (
          "Are you sure you want to delete this entity?"
        )
      }
      confirmText="Delete"
      cancelText="Cancel"
      confirmVariant="destructive"
      showSuccessToast={true}
      successToastTitle="Hierarchy entity deleted"
      successToastDescription={entityToDelete ? `"${entityToDelete.name}" has been successfully removed from the hierarchy.` : "Entity has been successfully removed from the hierarchy."}
    />
    </>
  );
}