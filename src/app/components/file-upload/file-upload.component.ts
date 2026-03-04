import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpEventType } from '@angular/common/http';
import { FileUploadService } from '../../services/file-upload.service';
import { FileUploadModel } from '../../models/file-upload.model';
import { DragDropDirective } from '../../directives/drag-drop.directive';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule, DragDropDirective],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  files: FileUploadModel[] = [];
  isDragging = false;

  constructor(private fileUploadService: FileUploadService) {}

  /**
   * Handle file input change
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFiles(input.files);
    }
  }

  /**
   * Handle dropped files
   */
  onFilesDropped(files: FileList): void {
    this.handleFiles(files);
  }

  /**
   * Process selected or dropped files
   */
  private async handleFiles(fileList: FileList): Promise<void> {
    const filesArray = Array.from(fileList);

    for (const file of filesArray) {
      // Validate file
      const validation = this.fileUploadService.validateFile(file);
      
      const fileModel: FileUploadModel = {
        file: file,
        progress: 0,
        status: validation.valid ? 'pending' : 'error',
        error: validation.error
      };

      // Generate preview for valid image files
      if (validation.valid) {
        try {
          fileModel.preview = await this.fileUploadService.generatePreview(file);
        } catch (error) {
          console.error('Error generating preview:', error);
        }
      }

      this.files.push(fileModel);

      // Upload if valid
      if (validation.valid) {
        this.uploadFile(fileModel);
      }
    }
  }

  /**
   * Upload a single file
   */
  private uploadFile(fileModel: FileUploadModel): void {
    fileModel.status = 'uploading';

    this.fileUploadService.uploadFile(fileModel.file).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress) {
          // Update progress
          if (event.total) {
            fileModel.progress = Math.round((100 * event.loaded) / event.total);
          }
        } else if (event.type === HttpEventType.Response) {
          // Upload complete
          fileModel.status = 'success';
          fileModel.progress = 100;
          fileModel.uploadedUrl = event.body?.url;
        }
      },
      error: (error) => {
        fileModel.status = 'error';
        fileModel.error = error.message || 'Upload failed';
        console.error('Upload error:', error);
      }
    });
  }

  /**
   * Remove a file from the list
   */
  removeFile(index: number): void {
    this.files.splice(index, 1);
  }

  /**
   * Clear all files
   */
  clearAll(): void {
    this.files = [];
  }

  /**
   * Retry failed upload
   */
  retryUpload(fileModel: FileUploadModel): void {
    fileModel.progress = 0;
    fileModel.error = undefined;
    this.uploadFile(fileModel);
  }

  /**
   * Get file size formatted
   */
  getFileSize(file: File): string {
    return this.fileUploadService.formatFileSize(file.size);
  }

  /**
   * Track by function for ngFor
   */
  trackByIndex(index: number): number {
    return index;
  }
}
