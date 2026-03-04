# Quick Start Guide

## Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
# Install Angular dependencies
npm install

# Install backend dependencies (in a separate terminal)
npm install express multer cors
```

### Step 2: Start Backend Server

```bash
node server.js
```

You should see:
```
Server running on http://localhost:3000
Upload directory: D:\angular\fileUpload\uploads
```

### Step 3: Start Angular App

In a new terminal:
```bash
npm start
```

Then open: **http://localhost:4200**

---

## Testing the App

1. **Drag & Drop Test:**
   - Open your file explorer
   - Find an image file (JPG, PNG, GIF, or WebP)
   - Drag it to the drop zone
   - Watch the upload progress!

2. **Browse Files Test:**
   - Click "Browse Files" button
   - Select one or multiple images
   - See them upload with progress bars

3. **Error Handling Test:**
   - Try uploading a non-image file (should show error)
   - Try uploading a file > 5MB (should show error)
   - Try uploading with backend stopped (should show error with retry option)

---

## What You'll See

✅ **Drag-and-drop zone** with hover effects  
✅ **Real-time progress bars** for each file  
✅ **Image previews** before and during upload  
✅ **Status badges** (pending, uploading, success, error)  
✅ **Retry button** for failed uploads  
✅ **Beautiful gradient background**  
✅ **Smooth animations** and transitions  

---

## Architecture Overview

### Frontend (Angular)
- **Component:** FileUploadComponent handles UI and upload logic
- **Service:** FileUploadService manages API calls and file operations
- **Directive:** DragDropDirective enables drag-and-drop
- **Interceptor:** UploadProgressInterceptor tracks HTTP events
- **Models:** TypeScript interfaces for type safety

### Backend (Node.js/Express)
- **Express server** on port 3000
- **Multer** for handling multipart/form-data
- **CORS** enabled for Angular app
- **File validation** and storage in uploads/ folder

---

## Concepts Demonstrated

### 1. Drag & Drop
- Custom Angular directive with host listeners
- Drag over visual feedback
- File drop event handling

### 2. Progress Bar
- HttpClient with reportProgress option
- HttpEventType.UploadProgress tracking
- Real-time percentage calculation

### 3. File Preview
- FileReader API for reading files
- Base64 encoding for image display
- Preview generation before upload

### 4. Interceptor Progress Tracking
- HTTP interceptor implementation
- Event type monitoring (Sent, UploadProgress, Response)
- Console logging of upload stages

---

## Common Commands

```bash
# Frontend
npm start              # Start dev server (http://localhost:4200)
npm run build          # Build for production
npm test               # Run unit tests

# Backend
node server.js         # Start backend server
nodemon server.js      # Start with auto-restart

# Both
npm install            # Install all dependencies
```

---

## Troubleshooting

**Issue:** Can't connect to backend  
**Solution:** Make sure backend is running on port 3000

**Issue:** CORS error  
**Solution:** Backend has CORS enabled by default, check if server.js has `app.use(cors())`

**Issue:** Files not uploading  
**Solution:** Check file size (<5MB) and type (image only)

---

## Next Steps

- Customize the styles in `file-upload.component.css`
- Change API endpoint in `file-upload.service.ts`
- Add more file types in validation
- Integrate with cloud storage (S3, Azure)
- Add image processing (compression, resize)

---

Enjoy building! 🚀
