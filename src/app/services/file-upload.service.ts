import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { UploadResponse } from '../models/file-upload.model';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {
  private apiUrl = 'http://localhost:3000/api/upload'; // Update with your backend URL

  constructor(private http: HttpClient) {}

  /**
   * Upload a single file with progress tracking
   */
  uploadFile(file: File): Observable<HttpEvent<UploadResponse>> {
    const formData = new FormData();
    formData.append('file', file, file.name);

    const req = new HttpRequest('POST', this.apiUrl, formData, {
      reportProgress: true
    });

    return this.http.request<UploadResponse>(req);
  }

  /**
   * Upload multiple files
   */
  uploadMultipleFiles(files: File[]): Observable<HttpEvent<UploadResponse>> {
    const formData = new FormData();
    
    files.forEach((file, index) => {
      formData.append('files', file, file.name);
    });

    const req = new HttpRequest('POST', `${this.apiUrl}/multiple`, formData, {
      reportProgress: true
    });

    return this.http.request<UploadResponse>(req);
  }

  /**
   * Validate file before upload
   */
  validateFile(file: File, maxSize: number = 5242880): { valid: boolean; error?: string } {
    // Check file size (default 5MB)
    if (file.size > maxSize) {
      return {
        valid: false,
        error: `File size exceeds ${maxSize / 1048576}MB limit`
      };
    }

    // Check file type for images
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Only image files (JPEG, PNG, GIF, WebP) are allowed'
      };
    }

    return { valid: true };
  }

  /**
   * Generate file preview for images
   */
  generatePreview(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!file.type.match(/image.*/)) {
        reject('File is not an image');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        resolve(e.target.result);
      };
      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * Format file size
   */
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }
}
