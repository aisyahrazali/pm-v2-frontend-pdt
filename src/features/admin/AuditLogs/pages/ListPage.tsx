import {
    ArrowUpDown,
    Building2,
    Eye,
    FileText,
    Grid3X3,
    List,
    MoreHorizontal,
    Plus,
    Printer,
    Search,
    Settings,
    Upload
} from 'lucide-react';
import React from "react";
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Input } from '../../../../components/ui/input';
import { blocksData } from "../../../main/Building/data/BlockPageData.mock";
import type { BlockProps } from "../../../main/Building/types/Block.types";

export default function ListPage({ onNavigate }: BlockProps) {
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
                return <Badge className="text-blue-700 border-blue-200 bg-blue-50 hover:bg-blue-100">Commercial</Badge>;
            case 'Residential':
                return <Badge className="text-green-700 border-green-200 bg-green-50 hover:bg-green-100">Residential</Badge>;
            case 'Mixed':
                return <Badge className="text-purple-700 border-purple-200 bg-purple-50 hover:bg-purple-100">Mixed</Badge>;
            default:
                return <Badge variant="outline">{type}</Badge>;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Active':
                return <Badge className="text-green-700 border-green-200 bg-green-50">Active</Badge>;
            case 'Inactive':
                return <Badge className="text-gray-600 border-gray-200 bg-gray-50">Inactive</Badge>;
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
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Audit Logs Listings</h1>
                    <p className="mt-1 text-gray-600">Manage access and details for each of your buildings.</p>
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
                    <Button className="text-white bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Block / Street
                    </Button>
                </div>
            </div>

            {/* Filters and Search */}
            <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                    <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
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
                                className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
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
                <Card className="border border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-gray-200 bg-gray-50">
                                    <tr>
                                        <th className="w-12 px-4 py-3 text-left">
                                            <input type="checkbox" className="border-gray-300 rounded" />
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <div className="flex items-center gap-2 font-medium text-gray-600">
                                                <span>Block / Street</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <div className="flex items-center gap-2 font-medium text-gray-600">
                                                <span>Total Units</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <div className="flex items-center gap-2 font-medium text-gray-600">
                                                <span>Total Level</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <div className="flex items-center gap-2 font-medium text-gray-600">
                                                <span>Activated Units</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <div className="flex items-center gap-2 font-medium text-gray-600">
                                                <span>Block Type</span>
                                                <ArrowUpDown className="w-4 h-4" />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <span className="font-medium text-gray-600">Action</span>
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
                                            <td className="px-4 py-3">
                                                <input
                                                    type="checkbox"
                                                    className="border-gray-300 rounded"
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <button
                                                    onClick={() => handleBlockClick(block.id)}
                                                    className="font-medium text-blue-600 hover:text-blue-800"
                                                >
                                                    {block.name}
                                                </button>
                                            </td>
                                            <td className="px-4 py-3 text-gray-900">{block.totalUnits}</td>
                                            <td className="px-4 py-3 text-gray-900">{block.totalLevels}</td>
                                            <td className="px-4 py-3 text-gray-900">{block.activatedUnits}</td>
                                            <td className="px-4 py-3">
                                                {getBlockTypeBadge(block.blockType)}
                                            </td>
                                            <td className="px-4 py-3">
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
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredBlocks.map((block) => (
                        <Card
                            key={block.id}
                            className="transition-shadow border border-gray-200 cursor-pointer hover:shadow-md"
                            onClick={() => handleBlockClick(block.id)}
                        >
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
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
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&lt;&lt;</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&lt;</Button>
                    <Button size="sm" className="text-white bg-blue-600">1</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">2</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">3</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">4</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">5</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&gt;</Button>
                    <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">&gt;&gt;</Button>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Rows per page:</span>
                    <select className="px-2 py-1 text-sm bg-white border border-gray-300 rounded">
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                    </select>
                </div>
            </div>
        </div>
    );
}