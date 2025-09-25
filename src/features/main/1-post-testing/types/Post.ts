export interface PostAttachment {
    id?: number;
    name: string;
    url: string;
    size: number;
    type: string;
    isFolder?: boolean;
}

export interface Post{
    id: number;
    title: string;
    body: string;
    files: string; // Assuming files are stored as an array of strings (URLs or paths)
    attachments?: PostAttachment[];
}