import {
  Activity,
  ArrowDown,
  ArrowRightLeft,
  ArrowUp,
  Car,
  ChevronLeft,
  Edit,
  Eye,
  EyeOff,
  FileText,
  History,
  MessageSquare,
  MoreHorizontal,
  Package,
  Phone,
  Plus,
  QrCode,
  ShieldOff,
  StickyNote,
  Tag,
  User,
  Users,
  X
} from 'lucide-react';
import React from 'react';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../components/ui/dropdown-menu';
import { Switch } from '../../../../components/ui/switch';

// Import separated modules
import { TabContentDetails } from '../components/Unit.ContentDetailsTab';
import { TabContentOccupancy } from '../components/Unit.ContentOccupancyTab';
import {
  AddNotePopup,
  ChangeUnitOwnerDrawer,
  IntercomManagementPopup,
  UnitQRCodeDrawer
} from '../components/Unit.DetailPopups';
import { EditUnit } from '../components/Unit.editDrawer';
import { UnitOwnerHistoryDrawer } from '../components/Unit.OwnerHistoryDrawer';
import { UnitShowPage } from '../data/Unit.showPage.mockData';

// Helper function for person type badge colors
const getPersonTypeBadgeColor = (personType: string) => {
  const colorMap: Record<string, string> = {
    'Unit Owner': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Unit Member': 'bg-teal-50 text-teal-700 border-teal-200',
    'Tenant': 'bg-blue-50 text-blue-700 border-blue-200',
    'Employee': 'bg-purple-50 text-purple-700 border-purple-200',
    'Visitor': 'bg-orange-50 text-orange-700 border-orange-200',
    'Contractor': 'bg-amber-50 text-amber-700 border-amber-200',
    'Delivery': 'bg-green-50 text-green-700 border-green-200',
    'Service Staff': 'bg-pink-50 text-pink-700 border-pink-200',
    'Security': 'bg-red-50 text-red-700 border-red-200',
    'Guest': 'bg-gray-50 text-gray-700 border-gray-200'
  };

  return colorMap[personType] || 'bg-slate-50 text-slate-700 border-slate-200';
};

interface UnitDetailProps {
  unitId: string;
  onBack: () => void;
}

export function UnitDetail({ unitId, onBack }: UnitDetailProps) {
  const [activeTab, setActiveTab] = React.useState('overview');
  const [isQRCodeDrawerOpen, setIsQRCodeDrawerOpen] = React.useState(false);
  const [isUnitHistoryDrawerOpen, setIsUnitHistoryDrawerOpen] = React.useState(false);
  const [isChangeOwnerDrawerOpen, setIsChangeOwnerDrawerOpen] = React.useState(false);
  const [isEditUnitDrawerOpen, setIsEditUnitDrawerOpen] = React.useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = React.useState(0);
  const [currentFloorPlanIndex, setCurrentFloorPlanIndex] = React.useState(0);

  // Occupants filtering state
  const [occupantsSearchTerm, setOccupantsSearchTerm] = React.useState('');
  const [occupantsTypeFilter, setOccupantsTypeFilter] = React.useState('all');

  // Intercom management state
  const [intercomNumbers, setIntercomNumbers] = React.useState(UnitShowPage.intercomNumbers);
  const [isIntercomPopupOpen, setIsIntercomPopupOpen] = React.useState(false);
  const [editingIntercom, setEditingIntercom] = React.useState<any>(null);
  const [intercomMode, setIntercomMode] = React.useState<'add' | 'edit'>('add');

  // Admin Notes management state
  const [adminNotes, setAdminNotes] = React.useState([
    {
      id: 1,
      note: 'Owner has requested priority for AC repair due to elderly parents visiting. Please coordinate with maintenance team for urgent resolution.',
      author: 'Admin Sarah',
      date: '15/03/2024',
      time: '14:32',
      priority: 'high',
      attachments: []
    },
    {
      id: 2,
      note: 'New tenant has been verified and lease agreement signed. All documentation is complete and unit handover scheduled for next week.',
      author: 'Admin John',
      date: '01/03/2024',
      time: '09:15',
      priority: 'normal',
      attachments: [
        {
          id: 1,
          name: 'lease_agreement_signed.pdf',
          size: 2547210,
          type: 'application/pdf',
          mediaType: 'file',
          url: '#',
          uploadDate: '01/03/2024'
        }
      ]
    }
  ]);
  // Note-related state variables - will be fully utilized when Notes feature is implemented
  const [isAddNotePopupOpen, setIsAddNotePopupOpen] = React.useState(false);

  // Using the state directly in the component to avoid TypeScript warnings
  // These will be properly used when Notes feature is fully implemented
  const editingNote = React.useMemo(() => null, []);
  const noteMode = 'add';

  // Intercom management functions
  const handleAddIntercom = () => {
    setIntercomMode('add');
    setEditingIntercom(null);
    setIsIntercomPopupOpen(true);
  };

  const handleEditIntercom = (intercom: any) => {
    setIntercomMode('edit');
    setEditingIntercom(intercom);
    setIsIntercomPopupOpen(true);
  };

  const handleSaveIntercom = (data: any) => {
    if (intercomMode === 'add') {
      const newIntercom = {
        ...data,
        id: Math.max(...intercomNumbers.map(i => i.id)) + 1,
        sequence: intercomNumbers.length + 1
      };
      setIntercomNumbers([...intercomNumbers, newIntercom]);
    } else {
      setIntercomNumbers(intercomNumbers.map(intercom =>
        intercom.id === editingIntercom.id ? { ...intercom, ...data } : intercom
      ));
    }
  };

  const handleDeleteIntercom = (id: number) => {
    if (confirm('Are you sure you want to delete this intercom number?')) {
      setIntercomNumbers(intercomNumbers.filter(intercom => intercom.id !== id));
    }
  };

  const handleToggleVisibility = (id: number) => {
    setIntercomNumbers(intercomNumbers.map(intercom =>
      intercom.id === id ? { ...intercom, isVisible: !intercom.isVisible } : intercom
    ));
  };

  const handleMoveUp = (id: number) => {
    const index = intercomNumbers.findIndex(i => i.id === id);
    if (index > 0) {
      const newNumbers = [...intercomNumbers];
      [newNumbers[index], newNumbers[index - 1]] = [newNumbers[index - 1], newNumbers[index]];
      newNumbers.forEach((item, idx) => {
        item.sequence = idx + 1;
      });
      setIntercomNumbers(newNumbers);
    }
  };

  const handleMoveDown = (id: number) => {
    const index = intercomNumbers.findIndex(i => i.id === id);
    if (index < intercomNumbers.length - 1) {
      const newNumbers = [...intercomNumbers];
      [newNumbers[index], newNumbers[index + 1]] = [newNumbers[index + 1], newNumbers[index]];
      newNumbers.forEach((item, idx) => {
        item.sequence = idx + 1;
      });
      setIntercomNumbers(newNumbers);
    }
  };

  // Admin Notes management functions
  // Will be used when the notes feature is fully implemented
  // Currently using dummy implementation to keep the structure consistent
  const handleSaveNote = (noteData: any) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB');
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    // In the current implementation, we're always adding new notes
    // since editingNote is always null
    const newNote = {
      id: Date.now(),
      ...noteData,
      date: dateStr,
      time: timeStr,
      author: 'Current Admin'
    };
    setAdminNotes([newNote, ...adminNotes]);

    setIsAddNotePopupOpen(false);
  };

  // These functions will be implemented when the Notes feature is ready
  /* 
  const handleAddNote = () => {
    setNoteMode('add');
    setEditingNote(null);
    setIsAddNotePopupOpen(true);
  };

  const handleEditNote = (note: any, index: number) => {
    setNoteMode('edit');
    setEditingNote({ ...note, index });
    setIsAddNotePopupOpen(true);
  };

  const handleDeleteNote = (id: number) => {
    if (confirm('Are you sure you want to delete this note?')) {
      const updatedNotes = adminNotes.filter(note => note.id !== id);
      setAdminNotes(updatedNotes);
    }
  };
  */

  // Edit Unit functions
  const handleEditUnit = () => {
    setIsEditUnitDrawerOpen(true);
  };

  const handleSaveUnitChanges = (unitData: any) => {
    console.log('Saving unit changes:', unitData);
    // Here you would typically save the unit data to your API
    // For now, we'll just log the data and close the drawer
    setIsEditUnitDrawerOpen(false);
  };

  // Mock unit data for editing (populated with current unit details)
  const mockUnitDataForEditing = {
    unitId: UnitShowPage.unitId || 'KLCC-A-L01-01',
    unitName: UnitShowPage.unitName || 'Luxury Residential Unit',
    unitDescription: UnitShowPage.description || 'Premium residential unit with modern amenities and stunning city views.',
    unitType: 'parcel-unit',
    propertyId: 'property-1',
    level: 'L01',
    status: 'Active',
    occupancyStatus: 'Occupied',
    tags: [],
    unitTypeFields: {
      'parcel-no': 'P-12345',
      'accessory-parcel': 'AP-001, AP-002',
      'parcel-type': 'Residential',
      'built-up-area': '1200',
      'cost-center': 'CC-001 - Administration',
    },
    advancedConfig: {
      assignEmployees: false,
      assignResidents: true,
      assignTenants: true,
      ebillingModule: true,
      accessModule: true,
      maintenanceModule: true,
      facilityModule: true,
      tenantModule: true,
      visitorModule: true,
      qrCodeRequired: true,
      visibleForUsers: true,
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <TabContentDetails
            currentPhotoIndex={currentPhotoIndex}
            setCurrentPhotoIndex={setCurrentPhotoIndex}
            currentFloorPlanIndex={currentFloorPlanIndex}
            setCurrentFloorPlanIndex={setCurrentFloorPlanIndex}
          />
        );

      case 'occupancy':
        return (
          <TabContentOccupancy
            occupantsSearchTerm={occupantsSearchTerm}
            setOccupantsSearchTerm={setOccupantsSearchTerm}
            occupantsTypeFilter={occupantsTypeFilter}
            setOccupantsTypeFilter={setOccupantsTypeFilter}
          />
        );

      case 'facilities':
        return (
          <div className="space-y-6">
            <div className="rounded-lg">
              <Card className="bg-white border-blue-100">
                <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3>Intercom Numbers</h3>
                        <p className="text-muted-foreground mt-0.5">Manage intercom numbers for this unit</p>
                      </div>
                    </div>
                    <Button onClick={handleAddIntercom} variant="ghost" size="sm" className="h-6 px-2 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    {intercomNumbers.length === 0 ? (
                      <div className="p-8 text-center">
                        <Phone className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <h3 className="mb-2 text-lg font-medium text-gray-900">No Intercom Numbers</h3>
                        <p className="mb-4 text-gray-600">Add intercom numbers for people in this unit to get started.</p>
                        <Button onClick={handleAddIntercom}>
                          <Plus className="w-4 h-4 mr-2" />
                          Add First Intercom
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {intercomNumbers
                          .sort((a, b) => a.sequence - b.sequence)
                          .map((intercom, index) => (
                            <div key={intercom.id} className="p-4 space-y-3 transition-shadow bg-white border border-blue-200 rounded-lg hover:shadow-md">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-2">
                                    <h4 className="font-semibold text-gray-900 truncate">+60</h4>
                                    <h4 className="font-semibold text-gray-900 truncate">{intercom.number}</h4>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <Badge className="text-xs text-green-800 bg-green-100 border-green-200">
                                      {intercom.status}
                                    </Badge>
                                    {!intercom.isVisible && (
                                      <Badge variant="secondary" className="text-xs">
                                        <EyeOff className="w-3 h-3 mr-1" />
                                        Hidden
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                  <div className="flex items-center space-x-1">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleMoveUp(intercom.id)}
                                      disabled={index === 0}
                                      className="w-6 h-6 p-0 text-gray-600 hover:text-gray-800"
                                    >
                                      <ArrowUp className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleMoveDown(intercom.id)}
                                      disabled={index === intercomNumbers.length - 1}
                                      className="w-6 h-6 p-0 text-gray-600 hover:text-gray-800"
                                    >
                                      <ArrowDown className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <User className="flex-shrink-0 w-4 h-4 text-gray-400" />
                                    <span className="font-medium text-gray-900">{intercom.personName}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Tag className="flex-shrink-0 w-4 h-4 text-gray-400" />
                                    <Badge
                                      variant="outline"
                                      className={`text-xs ${intercom.personType === 'Owner'
                                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                        : intercom.personType === 'Tenant'
                                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                                          : getPersonTypeBadgeColor(intercom.personType)
                                        }`}
                                    >
                                      {intercom.personType === 'Owner' ? 'Unit Owner' : intercom.personType}
                                    </Badge>
                                  </div>
                                </div>
                                {intercom.notes && (
                                  <div className="flex items-center gap-2">
                                    <FileText className="flex-shrink-0 w-4 h-4 text-gray-400" />
                                    <p className="text-sm text-gray-600">{intercom.notes}</p>
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                <div className="flex items-center space-x-1">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleToggleVisibility(intercom.id)}
                                    className="h-8 px-2 text-xs text-gray-600 border border-gray-300 rounded-md hover:text-gray-800"
                                  >
                                    {intercom.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                                  </Button>

                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleEditIntercom(intercom)}
                                    className="h-8 px-2 text-xs text-gray-600 border border-gray-300 rounded-md hover:text-gray-800"
                                  >
                                    <Edit className="w-3 h-3" />
                                  </Button>
                                </div>

                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="h-8 px-2 text-xs text-gray-600 hover:text-gray-800">
                                      <MoreHorizontal className="w-3 h-3" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleEditIntercom(intercom)}>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => handleToggleVisibility(intercom.id)}
                                    >
                                      {intercom.isVisible ? (
                                        <>
                                          <EyeOff className="w-4 h-4 mr-2" />
                                          Hide
                                        </>
                                      ) : (
                                        <>
                                          <Eye className="w-4 h-4 mr-2" />
                                          Show
                                        </>
                                      )}
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                      onClick={() => handleDeleteIntercom(intercom.id)}
                                      className="text-red-600 hover:text-red-800"
                                    >
                                      <X className="w-4 h-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <div className="rounded-lg">
              <Card className="bg-white border-blue-100">
                <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/25">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3>Documents & Attachments</h3>
                        <p className="text-muted-foreground mt-0.5">Unit documentation and file management</p>
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="mb-2 text-lg font-medium text-gray-900">Document Management Coming Soon</h3>
                  <p className="mb-4 text-gray-600">Comprehensive document storage, version control, and file sharing capabilities for unit management will be available soon.</p>
                  <div className="max-w-md p-4 mx-auto border border-blue-200 rounded-lg bg-blue-50">
                    <h4 className="mb-2 font-medium text-blue-900">Planned Features:</h4>
                    <ul className="space-y-1 text-sm text-left text-blue-800">
                      <li>• Secure document upload and storage</li>
                      <li>• Version control and document history</li>
                      <li>• Category-based file organization</li>
                      <li>• Bulk download and export options</li>
                      <li>• Document sharing with residents and tenants</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'notes':
        return (
          <div className="space-y-6">
            <div className="rounded-lg">
              <Card className="bg-white border-blue-100">
                <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-amber-50/50 to-yellow-50/30 dark:from-amber-950/20 dark:to-yellow-950/10">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-amber-500/25">
                        <StickyNote className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3>Admin Notes & Comments</h3>
                        <p className="text-muted-foreground mt-0.5">Administrative notes and internal communications</p>
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 text-center">
                  <StickyNote className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="mb-2 text-lg font-medium text-gray-900">Enhanced Notes System Coming Soon</h3>
                  <p className="mb-4 text-gray-600">Advanced note management with collaboration features, priority levels, and multimedia attachments will be available soon.</p>
                  <div className="max-w-md p-4 mx-auto border rounded-lg bg-amber-50 border-amber-200">
                    <h4 className="mb-2 font-medium text-amber-900">Planned Features:</h4>
                    <ul className="space-y-1 text-sm text-left text-amber-800">
                      <li>• Rich text editor with formatting options</li>
                      <li>• Priority levels and status tracking</li>
                      <li>• Multi-user collaboration and mentions</li>
                      <li>• File and media attachments</li>
                      <li>• Note categories and advanced filtering</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'activity-logs':
        return (
          <div className="space-y-6">
            <div className="rounded-lg">
              <Card className="bg-white border-blue-100">
                <CardHeader className="pb-3 border-b rounded-t-lg border-border/50 bg-gradient-to-r from-green-50/50 to-emerald-50/30 dark:from-green-950/20 dark:to-emerald-950/10">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/25">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3>Activity Logs & Audit Trail</h3>
                        <p className="text-muted-foreground mt-0.5">Complete audit trail and activity monitoring</p>
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 text-center">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="mb-2 text-lg font-medium text-gray-900">Activity Monitoring Coming Soon</h3>
                  <p className="mb-4 text-gray-600">Comprehensive activity tracking and audit trail functionality with detailed logging and reporting capabilities will be available soon.</p>
                  <div className="max-w-md p-4 mx-auto border border-green-200 rounded-lg bg-green-50">
                    <h4 className="mb-2 font-medium text-green-900">Planned Features:</h4>
                    <ul className="space-y-1 text-sm text-left text-green-800">
                      <li>• Real-time activity monitoring</li>
                      <li>• User action tracking and timestamps</li>
                      <li>• System event logging</li>
                      <li>• Advanced filtering and search</li>
                      <li>• Export and reporting capabilities</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Drawers */}
      <UnitQRCodeDrawer
        isOpen={isQRCodeDrawerOpen}
        onClose={() => setIsQRCodeDrawerOpen(false)}
        unitName={UnitShowPage.unitId || UnitShowPage.unitName}
        unitId={unitId}
      />

      <UnitOwnerHistoryDrawer
        isOpen={isUnitHistoryDrawerOpen}
        onClose={() => setIsUnitHistoryDrawerOpen(false)}
        unitName={UnitShowPage.unitId || UnitShowPage.unitName}
      />

      <ChangeUnitOwnerDrawer
        isOpen={isChangeOwnerDrawerOpen}
        onClose={() => setIsChangeOwnerDrawerOpen(false)}
        unitName={UnitShowPage.unitId || UnitShowPage.unitName}
        onSave={(ownerData) => {
          console.log('Owner data saved:', ownerData);
          setIsChangeOwnerDrawerOpen(false);
          // Add actual save logic here
        }}
      />

      <EditUnit
        isOpen={isEditUnitDrawerOpen}
        onClose={() => setIsEditUnitDrawerOpen(false)}
        unitData={mockUnitDataForEditing}
        onSave={handleSaveUnitChanges}
      />

      <IntercomManagementPopup
        isOpen={isIntercomPopupOpen}
        onClose={() => setIsIntercomPopupOpen(false)}
        intercomData={editingIntercom}
        onSave={handleSaveIntercom}
        mode={intercomMode}
      />

      <AddNotePopup
        isOpen={isAddNotePopupOpen}
        onClose={() => setIsAddNotePopupOpen(false)}
        noteData={editingNote}
        onSave={handleSaveNote}
        mode={noteMode}
      />

      {/* Standardized Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center border-gray-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl text-h1-gradient">
                  {UnitShowPage.unitId || UnitShowPage.unitName}
                </h1>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>{UnitShowPage.property}</span>
                <span>•</span>
                <Badge variant="outline" className="text-xs text-green-700 border-green-200 bg-green-50">
                  Owner
                </Badge>
                <span>•</span>
                <Badge variant="outline" className="text-xs text-gray-700 border-gray-200 bg-gray-50">
                  Inactive
                </Badge>
              </div>
            </div>
          </div>

          {/* Action Buttons - positioned inline with title */}
          <div className="flex items-center gap-3">

            <Button
              variant="outline"
              className="text-[#2B7FFF] border-[#2B7FFF]/30 hover:bg-[#2B7FFF]/5 bg-white/70 backdrop-blur-sm font-medium transition-all duration-200 flex items-center gap-2"
              onClick={() => setIsQRCodeDrawerOpen(true)}
            >
              <QrCode className="w-4 h-4" />
              QR Code
            </Button>

            <Button
              className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white transition-all duration-200 font-medium flex items-center gap-2"
              onClick={handleEditUnit}
            >
              <Edit className="w-4 h-4" />
              Edit
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-gray-600 transition-all duration-200 border border-gray-300 hover:bg-gray-100"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 bg-white/95 backdrop-blur-sm border-gray-200/50"
              >
                <DropdownMenuItem
                  className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={() => setIsChangeOwnerDrawerOpen(true)}
                >
                  <ArrowRightLeft className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Change Unit Owner</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={() => setIsUnitHistoryDrawerOpen(true)}
                >
                  <History className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Owner History</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center space-x-2 hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={() => console.log('Generate report')}
                >
                  <FileText className="w-4 h-4 text-[#2B7FFF]" />
                  <span>Report</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="flex items-center justify-between hover:bg-[#2B7FFF]/5 transition-colors cursor-pointer"
                  onClick={(e) => e.preventDefault()}
                >
                  <div className="flex items-center space-x-2">
                    <ShieldOff className="w-4 h-4 text-[#2B7FFF]" />
                    <span>Disable Unit</span>
                  </div>
                  <Switch
                    defaultChecked={false}
                    className="w-6 h-4"
                    onClick={(e) => e.stopPropagation()}
                  />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        {/* Hero Stats Cards */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-4">
          {/* Total Users Card */}
          <div className="p-6 bg-white border border-gray-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-md">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Total Users</div>
                <div className="text-2xl font-bold text-gray-900">{UnitShowPage.totalUsers || '4'}</div>
              </div>
            </div>
          </div>

          {/* Accessory Parcel Card */}
          <div className="p-6 bg-white border border-gray-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-md">
                <Package className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Accessory Parcel</div>
                <div className="text-2xl font-bold text-gray-900">{UnitShowPage.accessoryParcel || '2'}</div>
              </div>
            </div>
          </div>

          {/* Vehicles Card */}
          <div className="p-6 bg-white border border-gray-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-md">
                <Car className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Vehicles</div>
                <div className="text-2xl font-bold text-gray-900">{UnitShowPage.vehicles || '1'}</div>
              </div>
            </div>
          </div>


          {/* Open Inquiries Card */}
          <div className="p-6 bg-white border border-gray-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-md">
                <MessageSquare className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600">Open Inquiries</div>
                <div className="text-2xl font-bold text-gray-900">{UnitShowPage.openInquiries || '0'}</div>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex space-x-8" aria-label="Tabs">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'occupancy', label: 'Occupancy' },
            { id: 'facilities', label: 'Intercoms' },
            { id: 'documents', label: 'Documents' },
            { id: 'notes', label: 'Notes' },
            { id: 'activity-logs', label: 'Activity Logs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${activeTab === tab.id
                ? "border-[#2B7FFF] text-[#2B7FFF]"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
}