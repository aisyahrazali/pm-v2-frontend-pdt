import React from "react";
import type { BlockProps } from "../types/Block.types";
import { blocksData } from "../data/BlockPageData.mock";
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import {
    Building2,
    Search,
    Plus,
    MoreHorizontal,
    ArrowUpDown,
    Grid3X3,
    List,
    Printer,
    FileText,
    Upload,
    Settings,
    Eye
} from 'lucide-react';

export default function BlockPage({ onNavigate }: BlockProps) {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [statusFilter, setStatusFilter] = React.useState('All');
    const [viewMode, setViewMode] = React.useState<'table' | 'grid'>('table');

    const filteredBlocks = blocksData.filter(block => {
        const matchesSearch = block.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            block.blockType.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || block.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getBlockTypeBadge = (type: string) => {
        switch (type) {
            case 'Commercial':
                return <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100">Commercial</Badge>;
            case 'Residential':
                return <Badge className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100">Residential</Badge>;
            case 'Mixed':
                return <Badge className="bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100">Mixed</Badge>;
            default:
                return <Badge variant="outline">{type}</Badge>;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Active':
                return <Badge className="bg-green-50 text-green-700 border-green-200">Active</Badge>;
            case 'Inactive':
                return <Badge className="bg-gray-50 text-gray-600 border-gray-200">Inactive</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleBlockClick = (blockId: string) => {
        if (onNavigate) {
            onNavigate('block-detail', blockId);
        }
    };

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Block Listings</h1>
                    <p className="text-gray-600 mt-1">Manage access and details for each of your blocks.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">
                        <FileText className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">
                        <Upload className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">
                        <Printer className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">
                        <Settings className="w-4 h-4" />
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Block / Street
                    </Button>
                </div>
            </div>

            {/* Filters and Search */}
            <Card className="shadow-sm border border-gray-200">
                <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="border border-gray-300 bg-white px-3 py-2 text-sm rounded-md focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="All">Block/Street Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            <div className="flex border border-gray-300 rounded-md">
                                <Button
                                    variant={viewMode === 'table' ? 'default' : 'ghost'}
                                    size="sm"
                                    onClick={() => setViewMode('table')}
                                    className={viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-gray-600'}
                                >
                                    <List className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                                    size="sm"
                                    onClick={() => setViewMode('grid')}
                                    className={viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}
                                >
                                    <Grid3X3 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Table View */}
            {viewMode === 'table' && (
                <Card className="shadow-sm border border-gray-200">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="text-left py-3 px-4 w-12">
                                            <input type="checkbox" className="rounded border-gray-300" />
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <span>Block / Street</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <span>Total Units</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <span>Total Level</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <span>Activated Units</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <span>Block Type</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="text-left py-3 px-4">
                                            <span className="text-gray-600 font-medium">Action</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredBlocks.map((block, index) => (
                                        <tr
                                            key={block.id}
                                            className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                                }`}
                                        >
                                            <td className="py-3 px-4">
                                                <input
                                                    type="checkbox"
                                                    className="rounded border-gray-300"
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                            </td>
                                            <td className="py-3 px-4">
                                                <button
                                                    onClick={() => handleBlockClick(block.id)}
                                                    className="text-blue-600 hover:text-blue-800 font-medium"
                                                >
                                                    {block.name}
                                                </button>
                                            </td>
                                            <td className="py-3 px-4 text-gray-900">{block.totalUnits}</td>
                                            <td className="py-3 px-4 text-gray-900">{block.totalLevels}</td>
                                            <td className="py-3 px-4 text-gray-900">{block.activatedUnits}</td>
                                            <td className="py-3 px-4">
                                                {getBlockTypeBadge(block.blockType)}
                                            </td>
                                            <td className="py-3 px-4">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => handleBlockClick(block.id)}
                                                        className="text-gray-600 hover:text-blue-600"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-gray-600 hover:text-gray-800"
                                                    >
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBlocks.map((block) => (
                        <Card
                            key={block.id}
                            className="hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                            onClick={() => handleBlockClick(block.id)}
                        >
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <Building2 className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg text-gray-900">{block.name}</CardTitle>
                                            <p className="text-sm text-gray-600">{block.blockType}</p>
                                        </div>
                                    </div>
                                    {getStatusBadge(block.status)}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Total Units</p>
                                        <p className="text-xl font-semibold text-gray-900">{block.totalUnits}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Total Levels</p>
                                        <p className="text-xl font-semibold text-gray-900">{block.totalLevels}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-600">Activated Units</p>
                                        <div className="flex items-center gap-2">
                                            <p className="text-xl font-semibold text-green-600">{block.activatedUnits}</p>
                                            <p className="text-sm text-gray-500">/ {block.totalUnits}</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&lt;&lt;</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&lt;</Button>
                    <Button size="sm" className="bg-blue-600 text-white">1</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">2</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">3</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">4</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">5</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&gt;</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&gt;&gt;</Button>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Rows per page:</span>
                    <select className="border border-gray-300 bg-white px-2 py-1 text-sm rounded">
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                    </select>
                </div>
            </div>
        </div>
    );
}