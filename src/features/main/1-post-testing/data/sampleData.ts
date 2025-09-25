// Sample data structure for testing existing attachments
// This shows how the backend should structure the attachment data

export const samplePostWithAttachments = {
    id: 1,
    title: "Sample Post with Attachments",
    body: "This is a sample post that demonstrates file attachments.",
    attachments: [
        {
            id: 1,
            name: "project-overview.pdf",
            url: "https://example.com/files/project-overview.pdf",
            size: 2048576, // 2MB in bytes
            type: "application/pdf",
            isFolder: false
        },
        {
            id: 2,
            name: "profile-image.jpg",
            url: "https://example.com/files/profile-image.jpg", 
            size: 524288, // 512KB in bytes
            type: "image/jpeg",
            isFolder: false
        },
        {
            id: 3,
            name: "project-assets",
            url: "https://example.com/folders/project-assets",
            size: 10485760, // 10MB total size
            type: "folder",
            isFolder: true
        },
        {
            id: 4,
            name: "meeting-notes.docx",
            url: "https://example.com/files/meeting-notes.docx",
            size: 1048576, // 1MB in bytes
            type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            isFolder: false
        }
    ]
};

// You can use this data to test the PostEditPage component by temporarily setting it
// in the useEffect hook:
// setExistingAttachments(samplePostWithAttachments.attachments);
