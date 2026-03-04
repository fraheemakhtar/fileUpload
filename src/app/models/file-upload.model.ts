export interface FileUploadModel {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  preview?: string;
  error?: string;
  uploadedUrl?: string;
}

export interface UploadResponse {
  success: boolean;
  message: string;
  url?: string;
  fileName?: string;
}

export interface ProgressEvent {
  loaded: number;
  total: number;
  percentage: number;
}
