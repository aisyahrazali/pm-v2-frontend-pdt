import React, { useState } from 'react';
import { Button } from '../../../../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../../../../components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../../../components/ui/dropdown-menu';
import {
  StickyNote,
  MoreHorizontal,
  Edit,
  X,
  User,
  FileText
} from 'lucide-react';
import { FloatingTextarea } from '../../../../components/ui/floating-textarea';

interface UserData {
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  siteId?: string;
  site?: string;
  employeeName?: string;
  employeeId?: string;
  role?: string;
  department?: string;
  createdAt?: string;
  joinDate?: string;
  residentName?: string;
  residentId?: string;
  relationship?: string;
  unitNumber?: string;
  moveInDate?: string;
  blockTower?: string;
  tenantName?: string;
  tenantId?: string;
  leaseType?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  occupantName?: string;
  occupantId?: string;
  category?: string;
  registrationDate?: string;
}

interface NotesProps {
  userData: UserData;
  userType: 'employee' | 'resident' | 'tenant' | 'occupant';
}

// Mock notes data
const mockNotes = [
  {
    id: 'note-001',
    content: 'Successfully completed all onboarding requirements including documentation review, security briefing, and system access setup. Employee showed great enthusiasm during orientation.',
    author: 'Sarah Chen',
    createdAt: '2024-01-15T10:30:00Z',
    attachments: [
      { name: 'onboarding_checklist.pdf', size: '1.2MB' },
      { name: 'security_briefing_notes.docx', size: '856KB' }
    ]
  },
  {
    id: 'note-002',
    content: 'Excellent performance in Q4 2023. Consistently meets targets and shows initiative in taking on additional responsibilities. Recommended for advancement consideration.',
    author: 'John Smith',
    createdAt: '2024-01-12T14:15:00Z',
    attachments: []
  },
  {
    id: 'note-003',
    content: 'Medical certificate submitted for 3-day leave from Jan 8-10. HR approved and coverage arranged with team members. Follow-up required upon return.',
    author: 'Maria Rodriguez',
    createdAt: '2024-01-08T09:20:00Z',
    attachments: [
      { name: 'medical_certificate.pdf', size: '2.1MB' }
    ]
  },
  {
    id: 'note-004',
    content: 'Completed fire safety training and obtained certification valid until Dec 2024. Certificate uploaded to employee file. Next training due in 11 months.',
    author: 'David Wilson',
    createdAt: '2024-01-05T11:00:00Z',
    attachments: []
  },
  {
    id: 'note-005',
    content: 'Assigned new laptop (Asset ID: LP-2024-001) and access card (ID: AC-789). Equipment signed for and in good condition. User manual provided.',
    author: 'Lisa Zhang',
    createdAt: '2024-01-03T13:30:00Z',
    attachments: [
      { name: 'equipment_assignment_form.pdf', size: '945KB' }
    ]
  },
];

export function Notes({}: NotesProps) {
  const [addNoteOpen, setAddNoteOpen] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [filteredNotes] = useState(mockNotes);

  const handleEditNote = (note: typeof mockNotes[0]) => {
    console.log('Edit note:', note.id);
    // Implementation for editing note
  };

  const handleDeleteNote = (noteId: string) => {
    console.log('Delete note:', noteId);
    // Implementation for deleting note
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      console.log('Adding note:', newNote);
      // Implementation for adding note
      setNewNote('');
      setAddNoteOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-blue-100 bg-white">
        <CardHeader className="border-b border-border/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/30 dark:from-blue-950/20 dark:to-indigo-950/10 pb-3 rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25">
                <StickyNote className="h-4 w-4 text-white" />
              </div>
              <div>
                <h3>Admin Notes</h3>
                <p className="text-muted-foreground mt-0.5">Internal remarks and attachments</p>
              </div>
            </div>
            <Button 
              onClick={() => setAddNoteOpen(true)}
              size="sm"
              className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90 text-white"
            >
              <StickyNote className="w-4 h-4 mr-2" />
              Add Note
            </Button>
          </CardTitle>
        </CardHeader>

        <CardContent className="p-4">
          {/* Add Note Form */}
          {addNoteOpen && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="space-y-4">
                <FloatingTextarea
                  id="new-note"
                  label="Note Content"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Enter your note here..."
                  rows={4}
                  required
                />
                
                <div className="flex justify-end gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setAddNoteOpen(false);
                      setNewNote('');
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleAddNote}
                    className="bg-[#2B7FFF] hover:bg-[#2B7FFF]/90"
                    disabled={!newNote.trim()}
                  >
                    Add Note
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Notes List */}
          <div className="space-y-4">
            {filteredNotes.length === 0 ? (
              <div className="text-center py-8">
                <StickyNote className="h-10 w-10 mx-auto text-gray-400 mb-3" />
                <h4 className="font-medium text-gray-900 mb-2">No notes yet</h4>
                <p className="text-gray-600 mb-4">Add your first administrative note for this user.</p>
                <Button 
                  onClick={() => setAddNoteOpen(true)}
                  variant="outline"
                  size="sm"
                  className="text-[#2B7FFF] border-blue-300 hover:bg-blue-50"
                >
                  <StickyNote className="w-4 h-4 mr-2" />
                  Add Note
                </Button>
              </div>
            ) : (
              filteredNotes.map((note, index) => (
                <div key={note.id} className={`pb-4 ${index < filteredNotes.length - 1 ? 'border-b border-gray-200 mb-4' : ''}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span>{(() => {
                        const date = new Date(note.createdAt);
                        const day = date.getDate();
                        const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                        const year = date.getFullYear();
                        const time = date.toLocaleTimeString('en-US', { 
                          hour: 'numeric', 
                          minute: '2-digit', 
                          hour12: true 
                        });
                        return `${day} ${month} ${year}, ${time}`;
                      })()}</span>
                      <span className="text-gray-400">•</span>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{note.author}</span>
                      </div>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600">
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem onClick={() => handleEditNote(note)}>
                          <Edit className="w-3 h-3 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="w-3 h-3 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mb-3">
                    <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">{note.content}</p>
                  </div>

                  {note.attachments && note.attachments.length > 0 && (
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-2">
                        {note.attachments.map((attachment, index) => (
                          <div key={index} className="flex items-center gap-1 bg-gray-50 rounded px-2 py-1 text-xs">
                            <FileText className="w-3 h-3 text-gray-500" />
                            <span className="text-gray-700">{attachment.name}</span>
                            <span className="text-gray-500">({attachment.size})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}