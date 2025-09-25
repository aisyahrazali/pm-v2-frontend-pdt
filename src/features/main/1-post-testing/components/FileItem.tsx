import React from 'react';

interface ExistingFile {
    name: string;
    size: number;
    type: string;
    url: string;
    isExisting: true;
    isFolder?: boolean;
}

interface FileItemProps {
    file: File | ExistingFile;
    onRemove: () => void;
    isExisting?: boolean;
}

const FileItem: React.FC<FileItemProps> = ({ file, onRemove, isExisting = false }) => {
    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getFileIcon = (type: string): string => {
        if (type.startsWith('image/')) return '🖼️';
        if (type.startsWith('video/')) return '🎥';
        if (type.startsWith('audio/')) return '🎵';
        if (type.includes('pdf')) return '📄';
        if (type.includes('word')) return '📝';
        if (type.includes('excel') || type.includes('spreadsheet')) return '📊';
        if (type.includes('zip') || type.includes('rar')) return '🗜️';
        return '📁';
    };

    const isFolder = file.type === 'folder' || ('isFolder' in file && file.isFolder);
    const fileSize = file.size || 0;
    const existingFile = isExisting ? file as ExistingFile : null;

    return (
        <div className={`flex items-center justify-between p-3 rounded-lg border transition-all hover:shadow-sm ${isExisting ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
            }`}>
            <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="text-2xl">
                    {isFolder ? '📁' : getFileIcon(file.type)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-900 truncate">
                            {file.name}
                        </p>
                        {isExisting && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                Existing
                            </span>
                        )}
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">
                            {isFolder ? 'Folder' : file.type || 'Unknown'}
                        </p>
                        {!isFolder && fileSize > 0 && (
                            <>
                                <span className="text-gray-300">•</span>
                                <p className="text-xs text-gray-500">
                                    {formatFileSize(fileSize)}
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex items-center space-x-2 ml-4">
                {isExisting && existingFile?.url && (
                    <a
                        href={existingFile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                        View
                    </a>
                )}
                <button
                    type="button"
                    onClick={onRemove}
                    className={`text-sm font-medium transition-colors ${isExisting
                            ? 'text-red-600 hover:text-red-800'
                            : 'text-gray-500 hover:text-red-600'
                        }`}
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

export default FileItem;
