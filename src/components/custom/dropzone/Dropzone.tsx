import React, { useCallback, useRef, useState } from "react";

interface DropzoneProps {
    onFilesSelected: (files: File[]) => void;
    accept?: string;
    multiple?: boolean;
    maxFiles?: number;
}

const Dropzone: React.FC<DropzoneProps> = ({
    onFilesSelected,
    accept = "*/*",
    multiple = true,
    maxFiles = 10
}) => {
    const [hovered, setHovered] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFiles = useCallback((files: FileList | null) => {
        if (files) {
            const fileArray = Array.from(files);

            // Limit the number of files if maxFiles is specified
            const limitedFiles = maxFiles ? fileArray.slice(0, maxFiles) : fileArray;

            onFilesSelected(limitedFiles);

            // Show warning if files were limited
            if (maxFiles && fileArray.length > maxFiles) {
                console.warn(`Only ${maxFiles} files will be processed. ${fileArray.length - maxFiles} files were ignored.`);
            }

            // Reset the file input to allow selecting the same files again
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    }, [onFilesSelected, maxFiles]);

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setHovered(false);
        handleFiles(e.dataTransfer.files);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setHovered(true);
    };

    const handleDragLeave = () => setHovered(false);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div
            className={`border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors 
        ${hovered ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"}`}
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                multiple={multiple}
                accept={accept}
                onChange={(e) => handleFiles(e.target.files)}
            />
            <div className="text-center text-gray-500">
                <div className="mb-2">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <p className="font-medium text-gray-900">Click or drag files here to upload</p>
                <p className="text-sm text-gray-500 mt-1">
                    {accept === "*/*" ? "All file types" : "Supported files"} •
                    {multiple ? ` Max ${maxFiles} files` : " Single file"}
                </p>
            </div>
        </div>
    );
};

export default Dropzone;
