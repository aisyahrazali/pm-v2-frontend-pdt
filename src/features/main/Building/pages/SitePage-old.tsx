import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import {
    Building2,
    MapPin,
    Plus,
    Search,
    Edit,
    Trash2,
    Users,
    Home,
    Calendar,
    CheckCircle,
    XCircle,
    AlertTriangle
} from 'lucide-react';
import { mockSites } from '../data/SitePageData.mock';
import { useState } from 'react';

export default function SitePage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('All');

    const filteredSites = mockSites.filter(site => {
        const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            site.address.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType === 'All' || site.type === selectedType;
        return matchesSearch && matchesType;
    });

    const getSiteStats = () => {
        return {
            totalSites: mockSites.length,
            activeSites: mockSites.filter(s => s.status === 'Active').length,
            totalUnits: mockSites.reduce((sum, site) => sum + site.totalUnits, 0),
            totalOccupied: mockSites.reduce((sum, site) => sum + site.occupiedUnits, 0)
        };
    };

    const stats = getSiteStats();

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Active':
                return <CheckCircle className="w-4 h-4 text-green-500" />;
            case 'Maintenance':
                return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
            case 'Under Construction':
                return <XCircle className="w-4 h-4 text-blue-500" />;
            default:
                return <XCircle className="w-4 h-4 text-gray-500" />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Active':
                return <Badge className="text-green-800 bg-green-100 border-green-200">Active</Badge>;
            case 'Maintenance':
                return <Badge className="text-yellow-800 bg-yellow-100 border-yellow-200">Maintenance</Badge>;
            case 'Under Construction':
                return <Badge className="text-blue-800 bg-blue-100 border-blue-200">Under Construction</Badge>;
            default:
                return <Badge variant="outline">Unknown</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl">Site Management</h1>
                    <p className="text-muted-foreground">Manage all building sites and properties in your portfolio</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Site
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                <Card className="bg-white">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-muted-foreground">Total Sites</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl text-blue-600">{stats.totalSites}</div>
                        <p className="text-xs text-muted-foreground">Properties managed</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-muted-foreground">Active Sites</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl text-green-600">{stats.activeSites}</div>
                        <p className="text-xs text-muted-foreground">Operational properties</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-muted-foreground">Total Units</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl text-purple-600">{stats.totalUnits}</div>
                        <p className="text-xs text-muted-foreground">Across all sites</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-muted-foreground">Occupancy Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl text-orange-600">{((stats.totalOccupied / stats.totalUnits) * 100).toFixed(1)}%</div>
                        <p className="text-xs text-muted-foreground">Overall occupancy</p>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card>
                <CardHeader>
                    <CardTitle>Filter Sites</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4 md:flex-row">
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                                <Input
                                    placeholder="Search sites by name or address..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {['All', 'Residential', 'Commercial', 'Mixed-Use'].map((type) => (
                                <Button
                                    key={type}
                                    variant={selectedType === type ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setSelectedType(type)}
                                >
                                    {type}
                                </Button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Sites List */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredSites.map((site) => (
                    <Card key={site.id} className="transition-all duration-200 hover:shadow-lg">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                                        <Building2 className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg">{site.name}</CardTitle>
                                        <p className="flex items-center gap-1 text-sm text-muted-foreground">
                                            <MapPin className="w-3 h-3" />
                                            {site.address}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {getStatusIcon(site.status)}
                                    {getStatusBadge(site.status)}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {/* Key Metrics */}
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-1 text-muted-foreground">
                                            <Home className="w-3 h-3" />
                                            Total Units:
                                        </span>
                                        <span className="font-medium">{site.totalUnits}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-1 text-muted-foreground">
                                            <Users className="w-3 h-3" />
                                            Occupied:
                                        </span>
                                        <span className="font-medium">{site.occupiedUnits}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Blocks:</span>
                                        <span className="font-medium">{site.blocks}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Type:</span>
                                        <span className="font-medium">{site.type}</span>
                                    </div>
                                </div>

                                {/* Additional Info */}
                                <div className="pt-3 space-y-2 text-sm border-t">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Year Built:</span>
                                        <span>{site.yearBuilt}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Site Manager:</span>
                                        <span>{site.manager}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="flex items-center gap-1 text-muted-foreground">
                                            <Calendar className="w-3 h-3" />
                                            Last Inspection:
                                        </span>
                                        <span>{site.lastInspection || 'N/A'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Occupancy Rate:</span>
                                        <span className={`font-medium ${(site.occupiedUnits / site.totalUnits) > 0.9 ? 'text-green-600' :
                                            (site.occupiedUnits / site.totalUnits) > 0.7 ? 'text-yellow-600' : 'text-red-600'
                                            }`}>
                                            {site.totalUnits > 0 ? ((site.occupiedUnits / site.totalUnits) * 100).toFixed(1) : 0}%
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2 pt-2">
                                    <Button variant="outline" size="sm" className="flex-1">
                                        <Edit className="w-3 h-3 mr-1" />
                                        Edit
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Trash2 className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredSites.length === 0 && (
                <Card>
                    <CardContent className="py-8 text-center">
                        <Building2 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <h3 className="mb-2 text-lg font-medium text-gray-900">No sites found</h3>
                        <p className="text-muted-foreground">No sites match your current search criteria.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
