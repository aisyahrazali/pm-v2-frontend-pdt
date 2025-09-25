import {
    ArrowUpDown,
    Building2,
    Edit,
    Eye,
    FileText,
    Grid3X3,
    List,
    MoreHorizontal,
    Plus,
    Printer,
    Search,
    Settings,
    Trash2,
    Upload,
    X
} from 'lucide-react';
import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import CountryMultiSelect from "../../../../components/custom/filterDropdown/country/CountryMultiSelect";
import { useModal } from "../../../../components/custom/modal/useModal";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "../../../../components/ui/alert-dialog";
import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";
import { Input } from '../../../../components/ui/input';
import { communityData } from "../data/Community.dataMock";


import { countryData } from "../../../../components/custom/filterDropdown/country/mockData";


export default function ModuleSettingsListPage() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = React.useState('');
    const [viewMode, setViewMode] = React.useState<'table' | 'grid'>('table');
    const [currentPage, setCurrentPage] = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(10);
    const [sortField, setSortField] = React.useState<'name' | 'country_id' | 'timezone_id'>('name');
    const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc'>('asc');
    const [selectedItems, setSelectedItems] = React.useState<string[]>([]);
    const [selectedCountryIds, setSelectedCountryIds] = React.useState<string[]>([]);
    const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
    const [communityToDelete, setCommunityToDelete] = React.useState<string | null>(null);
    const { setIsModalOpen } = useModal();

    // Filter and search
    const filteredCommunities = React.useMemo(() => {
        return communityData.filter(community => {
            const matchesSearch = community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                community.country_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                community.timezone_id.toLowerCase().includes(searchTerm.toLowerCase());

            // Country filter
            const matchesCountry = selectedCountryIds.length === 0 ||
                selectedCountryIds.includes(community.country_id);

            return matchesSearch && matchesCountry;
        });
    }, [searchTerm, selectedCountryIds]);

    // Sort
    const sortedCommunities = React.useMemo(() => {
        return [...filteredCommunities].sort((a, b) => {
            let aValue: string | number = a[sortField];
            let bValue: string | number = b[sortField];

            if (sortField === 'country_id' || sortField === 'timezone_id') {
                aValue = parseInt(aValue as string);
                bValue = parseInt(bValue as string);
            }

            if (sortDirection === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });
    }, [filteredCommunities, sortField, sortDirection]);

    // Pagination
    const totalPages = Math.ceil(sortedCommunities.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = sortedCommunities.slice(startIndex, endIndex);

    // Handlers
    const handleSort = (field: 'name' | 'country_id' | 'timezone_id') => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleItemsPerPageChange = (items: number) => {
        setItemsPerPage(items);
        setCurrentPage(1);
    };

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    const handleCountryFilterChange = (countryIds: string[]) => {
        setSelectedCountryIds(countryIds);
        setCurrentPage(1); // Reset to first page when filtering
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedItems(currentData.map(item => item.id));
        } else {
            setSelectedItems([]);
        }
    };

    const handleSelectItem = (id: string, checked: boolean) => {
        if (checked) {
            setSelectedItems(prev => [...prev, id]);
        } else {
            setSelectedItems(prev => prev.filter(item => item !== id));
        }
    };

    const isAllSelected = currentData.length > 0 && selectedItems.length === currentData.length;
    const isIndeterminate = selectedItems.length > 0 && selectedItems.length < currentData.length;


    const handleCommunityClick = (communityId: string) => {
        navigate(`/_admin_/community/show/${communityId}`);
    };

    const handleShowCommunity = (communityId: string) => {
        navigate(`/_admin_/community/show/${communityId}`);
    };

    const handleEditCommunity = (communityId: string) => {
        navigate(`/_admin_/community/edit/${communityId}`);
    };

    const handleDeleteClick = (communityId: string) => {
        setCommunityToDelete(communityId);
        setDeleteDialogOpen(true);
        setIsModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        // Here you would typically call an API to delete the community
        console.log('Deleting community:', communityToDelete);
        setDeleteDialogOpen(false);
        setCommunityToDelete(null);
        setIsModalOpen(false);
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setCommunityToDelete(null);
        setIsModalOpen(false);
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Module Settings Listings</h1>
                    <p className="mt-1 text-gray-600">Manage access and details for each of your communities.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-gray-300 border-gray-300">
                        <FileText className="w-4 h-4" />
                    </Button>

                    <Button variant="outline" size="sm" className="hidden text-gray-600 border-gray-300">
                        <Upload className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-gray-300 border-gray-300">
                        <Printer className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="hidden text-gray-600 border-gray-300">
                        <Settings className="w-4 h-4" />
                    </Button>
                    <Link
                        to="/_admin_/community/create"
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-blue-600 rounded-md hover:bg-blue-700"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Module Settings
                    </Link>
                </div>
            </div>

            {/* Filters and Search */}
            <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                    <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <div className="relative flex-1 w-full sm:max-w-sm">
                            <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                            <Input
                                placeholder="Search communities..."
                                value={searchTerm}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                className="pl-10 pr-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => handleSearchChange('')}
                                    className="absolute text-gray-400 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            {/* Country Filter */}
                            <div className="min-w-[200px]">
                                <CountryMultiSelect
                                    options={countryData}
                                    selectedIds={selectedCountryIds}
                                    onChange={handleCountryFilterChange}
                                    placeholder="Filter by countries..."
                                    searchPlaceholder="Search countries..."
                                    variant="filter"
                                    size="md"
                                    maxDisplayTags={2}
                                    allowSelectAll={true}
                                    allowClear={true}
                                    showCount={true}
                                />
                            </div>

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
                        {/* Table Stats */}
                        <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-600">
                                    Showing {startIndex + 1} to {Math.min(endIndex, sortedCommunities.length)} of {sortedCommunities.length} communities
                                    {selectedItems.length > 0 && (
                                        <span className="ml-2 font-medium text-blue-600">
                                            ({selectedItems.length} selected)
                                        </span>
                                    )}
                                </p>
                                {selectedItems.length > 0 && (
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" className="text-red-600 border-red-300 hover:bg-red-50">
                                            Delete Selected
                                        </Button>
                                        <Button variant="outline" size="sm" className="text-gray-600 border-gray-300">
                                            Export Selected
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-gray-200 bg-gray-50">
                                    <tr>
                                        <th className="w-12 px-4 py-3 text-left">
                                            <input
                                                type="checkbox"
                                                className="border-gray-300 rounded"
                                                checked={isAllSelected}
                                                ref={(el) => {
                                                    if (el) el.indeterminate = isIndeterminate;
                                                }}
                                                onChange={(e) => handleSelectAll(e.target.checked)}
                                            />
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <button
                                                onClick={() => handleSort('name')}
                                                className="flex items-center gap-2 font-medium text-gray-600 hover:text-gray-900"
                                            >
                                                <span>Name</span>
                                                <ArrowUpDown className={`w-4 h-4 ${sortField === 'name' ? 'text-blue-600' : ''}`} />
                                            </button>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <button
                                                onClick={() => handleSort('country_id')}
                                                className="flex items-center gap-2 font-medium text-gray-600 hover:text-gray-900"
                                            >
                                                <span>Country ID</span>
                                                <ArrowUpDown className={`w-4 h-4 ${sortField === 'country_id' ? 'text-blue-600' : ''}`} />
                                            </button>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <button
                                                onClick={() => handleSort('timezone_id')}
                                                className="flex items-center gap-2 font-medium text-gray-600 hover:text-gray-900"
                                            >
                                                <span>Timezone ID</span>
                                                <ArrowUpDown className={`w-4 h-4 ${sortField === 'timezone_id' ? 'text-blue-600' : ''}`} />
                                            </button>
                                        </th>
                                        <th className="px-4 py-3 text-left">
                                            <span className="font-medium text-gray-600">Action</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentData.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="py-12 text-center">
                                                <div className="flex flex-col items-center justify-center text-gray-500">
                                                    <Building2 className="w-12 h-12 mb-4 text-gray-300" />
                                                    <h3 className="mb-2 text-lg font-medium text-gray-900">No communities found</h3>
                                                    <p className="text-sm">
                                                        {searchTerm || selectedCountryIds.length > 0
                                                            ? 'Try adjusting your search or filter criteria.'
                                                            : 'Get started by adding your first community.'
                                                        }
                                                    </p>
                                                    {(searchTerm || selectedCountryIds.length > 0) && (
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="mt-4"
                                                            onClick={() => {
                                                                setSearchTerm('');
                                                                setSelectedCountryIds([]);
                                                                setCurrentPage(1);
                                                            }}
                                                        >
                                                            Clear filters
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        currentData.map((community, index) => (
                                            <tr
                                                key={community.id}
                                                className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${selectedItems.includes(community.id) ? 'bg-blue-50' :
                                                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                                    }`}
                                            >
                                                <td className="px-4 py-3">
                                                    <input
                                                        type="checkbox"
                                                        className="border-gray-300 rounded"
                                                        checked={selectedItems.includes(community.id)}
                                                        onChange={(e) => handleSelectItem(community.id, e.target.checked)}
                                                        onClick={(e) => e.stopPropagation()}
                                                    />
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button
                                                        onClick={() => handleCommunityClick(community.id)}
                                                        className="font-medium text-blue-600 hover:text-blue-800"
                                                    >
                                                        {community.name}
                                                    </button>
                                                </td>
                                                <td className="px-4 py-3 text-gray-900">{community.country_id}</td>
                                                <td className="px-4 py-3 text-gray-900">{community.timezone_id}</td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleCommunityClick(community.id)}
                                                            className="text-gray-600 hover:text-blue-600"
                                                        >
                                                        </Button>
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-gray-600 hover:text-gray-800"
                                                                >
                                                                    <MoreHorizontal className="w-4 h-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end" className="w-48">
                                                                <DropdownMenuItem
                                                                    onClick={() => handleShowCommunity(community.id)}
                                                                    className="cursor-pointer"
                                                                >
                                                                    <Eye className="w-4 h-4 mr-2" />
                                                                    Show
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    onClick={() => handleEditCommunity(community.id)}
                                                                    className="cursor-pointer"
                                                                >
                                                                    <Edit className="w-4 h-4 mr-2" />
                                                                    Edit
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    onClick={() => handleDeleteClick(community.id)}
                                                                    className="text-red-600 cursor-pointer focus:text-red-600"
                                                                    variant="destructive"
                                                                >
                                                                    <Trash2 className="w-4 h-4 mr-2" />
                                                                    Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>
                                                </td>
                                            </tr>
                                        )))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div>
                    {/* Grid Stats */}
                    <div className="p-4 mb-4 border rounded-lg bg-gray-50">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">
                                Showing {startIndex + 1} to {Math.min(endIndex, sortedCommunities.length)} of {sortedCommunities.length} communities
                            </p>
                            {selectedItems.length > 0 && (
                                <p className="text-sm font-medium text-blue-600">
                                    {selectedItems.length} communities selected
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {currentData.length === 0 ? (
                            <div className="py-12 text-center col-span-full">
                                <div className="flex flex-col items-center justify-center text-gray-500">
                                    <Building2 className="w-12 h-12 mb-4 text-gray-300" />
                                    <h3 className="mb-2 text-lg font-medium text-gray-900">No communities found</h3>
                                    <p className="text-sm">
                                        {searchTerm || selectedCountryIds.length > 0
                                            ? 'Try adjusting your search or filter criteria.'
                                            : 'Get started by adding your first community.'
                                        }
                                    </p>
                                    {(searchTerm || selectedCountryIds.length > 0) && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="mt-4"
                                            onClick={() => {
                                                setSearchTerm('');
                                                setSelectedCountryIds([]);
                                                setCurrentPage(1);
                                            }}
                                        >
                                            Clear filters
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ) : (
                            currentData.map((community) => (
                                <Card
                                    key={community.id}
                                    className={`hover:shadow-md transition-shadow cursor-pointer border ${selectedItems.includes(community.id)
                                        ? 'border-blue-300 bg-blue-50'
                                        : 'border-gray-200'
                                        }`}
                                    onClick={() => handleCommunityClick(community.id)}
                                >
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                                                    <Building2 className="w-6 h-6 text-blue-600" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-lg text-gray-900">{community.name}</CardTitle>
                                                </div>
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="border-gray-300 rounded"
                                                checked={selectedItems.includes(community.id)}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    handleSelectItem(community.id, e.target.checked);
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm text-gray-600">Country ID</p>
                                                <p className="text-xl font-semibold text-gray-900">{community.country_id}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Timezone ID</p>
                                                <p className="text-xl font-semibold text-gray-900">{community.timezone_id}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* Pagination */}
            {sortedCommunities.length > 0 && (
                <Card className="border border-gray-200 shadow-sm">
                    <CardContent className="p-4">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">Rows per page:</span>
                                <select
                                    className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                                    value={itemsPerPage}
                                    onChange={(e) => handleItemsPerPageChange(parseInt(e.target.value))}
                                >
                                    <option value="10">10</option>
                                    <option value="25">25</option>
                                    <option value="50">50</option>
                                    <option value="100">100</option>
                                </select>
                                <span className="ml-4 text-sm text-gray-600">
                                    {startIndex + 1}-{Math.min(endIndex, sortedCommunities.length)} of {sortedCommunities.length}
                                </span>
                            </div>

                            {totalPages > 1 && (
                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-gray-600 border-gray-300"
                                        onClick={() => handlePageChange(1)}
                                        disabled={currentPage === 1}
                                    >
                                        &lt;&lt;
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-gray-600 border-gray-300"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    >
                                        &lt;
                                    </Button>

                                    {/* Page Numbers */}
                                    {(() => {
                                        const pages = [];
                                        const maxVisiblePages = 5;
                                        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
                                        const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

                                        if (endPage - startPage + 1 < maxVisiblePages) {
                                            startPage = Math.max(1, endPage - maxVisiblePages + 1);
                                        }

                                        for (let i = startPage; i <= endPage; i++) {
                                            pages.push(
                                                <Button
                                                    key={i}
                                                    size="sm"
                                                    variant={currentPage === i ? "default" : "outline"}
                                                    className={currentPage === i ? "bg-blue-600 text-white" : "text-gray-600 border-gray-300"}
                                                    onClick={() => handlePageChange(i)}
                                                >
                                                    {i}
                                                </Button>
                                            );
                                        }

                                        return pages;
                                    })()}

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-gray-600 border-gray-300"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    >
                                        &gt;
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-gray-600 border-gray-300"
                                        onClick={() => handlePageChange(totalPages)}
                                        disabled={currentPage === totalPages}
                                    >
                                        &gt;&gt;
                                    </Button>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to delete this community?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the community
                            and remove all associated data from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={handleDeleteCancel}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteConfirm}>
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}