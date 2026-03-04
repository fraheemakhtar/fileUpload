# File Upload & Image Processing App

A modern Angular application featuring drag-and-drop file uploads with real-time progress tracking, image previews, and HTTP interceptor-based monitoring.

## Features

### 🎯 Core Features
- **Drag & Drop Interface** - Intuitive file upload with drag-and-drop support
- **Progress Bar** - Real-time upload progress visualization
- **File Preview** - Image thumbnails before and after upload
- **Interceptor Progress Tracking** - HTTP interceptor monitors all upload events
- **Multi-file Support** - Upload multiple files simultaneously
- **Validation** - File type and size validation
- **Error Handling** - Retry failed uploads with one click
- **Responsive Design** - Mobile-friendly interface

### 📦 Technical Features
- Standalone Angular 17 components
- TypeScript with strict mode
- RxJS for reactive programming
- Custom directives for drag-and-drop
- HTTP interceptors for progress tracking
- Clean, modern UI with CSS animations

## Project Structure

```
fileUpload/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── file-upload/
│   │   │       ├── file-upload.component.ts
│   │   │       ├── file-upload.component.html
│   │   │       └── file-upload.component.css
│   │   ├── services/
│   │   │   └── file-upload.service.ts
│   │   ├── interceptors/
│   │   │   └── upload-progress.interceptor.ts
│   │   ├── directives/
│   │   │   └── drag-drop.directive.ts
│   │   ├── models/
│   │   │   └── file-upload.model.ts
│   │   ├── app.component.ts
│   │   └── app.config.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── server.js (Backend server)
├── server-package.json
├── package.json
├── angular.json
├── tsconfig.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:4200`

### Backend Setup

1. **Navigate to the project root and install backend dependencies:**
   ```bash
   npm install --prefix ./ express multer cors
   ```
   
   Or create a separate package.json for the server:
   ```bash
   cp server-package.json package-server.json
   cd server && npm install
   ```

2. **Start the backend server:**
   ```bash
   node server.js
   ```
   
   Or with nodemon for auto-restart:
   ```bash
   npm install -g nodemon
   nodemon server.js
   ```

   The server will run on `http://localhost:3000`

## Usage

### Uploading Files

1. **Drag & Drop:**
   - Drag image files from your file explorer
   - Drop them into the designated drop zone

2. **Browse Files:**
   - Click the "Browse Files" button
   - Select one or multiple image files

3. **Monitor Progress:**
   - Watch real-time upload progress bars
   - View file previews
   - See upload status (pending, uploading, success, error)

4. **Manage Uploads:**
   - Remove individual files
   - Retry failed uploads
   - Clear all files at once

### Supported File Types
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

### File Size Limit
- Maximum: 5MB per file

## Key Components

### FileUploadComponent
Main component handling file selection, upload logic, and UI rendering.

**Key Methods:**
- `onFileSelected()` - Handles file input changes
- `onFilesDropped()` - Handles drag-and-drop events
- `uploadFile()` - Uploads individual files with progress tracking
- `retryUpload()` - Retries failed uploads

### FileUploadService
Service managing file operations and API communication.

**Key Methods:**
- `uploadFile()` - Uploads a single file
- `uploadMultipleFiles()` - Uploads multiple files
- `validateFile()` - Validates file type and size
- `generatePreview()` - Creates image preview
- `formatFileSize()` - Formats bytes to readable size

### DragDropDirective
Custom directive enabling drag-and-drop functionality.

**Features:**
- Visual feedback on drag over
- File drop handling
- Event emission to parent component

### UploadProgressInterceptor
HTTP interceptor tracking upload progress.

**Capabilities:**
- Monitors HTTP events
- Logs upload progress
- Tracks upload completion

## API Endpoints

### POST /api/upload
Upload a single file.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: FormData with 'file' field

**Response:**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "fileName": "image-1234567890.jpg",
  "url": "http://localhost:3000/uploads/image-1234567890.jpg",
  "size": 123456,
  "mimetype": "image/jpeg"
}
```

### POST /api/upload/multiple
Upload multiple files.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: FormData with 'files' field (array)

**Response:**
```json
{
  "success": true,
  "message": "3 files uploaded successfully",
  "files": [...]
}
```

## Customization

### Change Upload URL
Edit `file-upload.service.ts`:
```typescript
private apiUrl = 'https://your-api.com/upload';
```

### Adjust File Size Limit
Edit `file-upload.service.ts`:
```typescript
validateFile(file: File, maxSize: number = 10485760) // 10MB
```

And `server.js`:
```javascript
limits: {
  fileSize: 10 * 1024 * 1024 // 10MB
}
```

### Add More File Types
Edit `file-upload.service.ts`:
```typescript
const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
```

And `server.js`:
```javascript
const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
```

## Development

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

### Linting
```bash
ng lint
```

## Troubleshooting

### CORS Issues
Ensure the backend server has CORS enabled:
```javascript
app.use(cors());
```

### Upload Not Working
1. Check if backend server is running on port 3000
2. Verify the API URL in `file-upload.service.ts`
3. Check browser console for errors
4. Ensure file meets validation requirements

### Preview Not Showing
- Verify file is a valid image type
- Check browser console for FileReader errors
- Ensure file size is not too large

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used
- **Frontend:** Angular 17, TypeScript, RxJS
- **Backend:** Node.js, Express, Multer
- **Styling:** CSS3 with animations
- **File Handling:** FileReader API, FormData

## License
MIT

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## Future Enhancements
- [ ] Image compression before upload
- [ ] Image cropping/editing
- [ ] Upload to cloud storage (AWS S3, Azure Blob)
- [ ] Chunked upload for large files
- [ ] Resume interrupted uploads
- [ ] Multiple upload queues
- [ ] Advanced image filters/processing

## Support
For issues and questions, please open an issue on the repository.

---

Made with ❤️ using Angular
