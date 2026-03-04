import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpEventType,
  HttpResponse,
  HttpProgressEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class UploadProgressInterceptor implements HttpInterceptor {
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Only intercept upload requests
    if (req.method === 'POST' && req.reportProgress) {
      return next.handle(req).pipe(
        tap((event: HttpEvent<any>) => {
          // Track different types of HTTP events
          switch (event.type) {
            case HttpEventType.Sent:
              console.log('Upload started');
              break;
            
            case HttpEventType.UploadProgress:
              const uploadProgress = event as HttpProgressEvent;
              const percentDone = uploadProgress.total 
                ? Math.round(100 * uploadProgress.loaded / uploadProgress.total)
                : 0;
              console.log(`Upload progress: ${percentDone}%`);
              break;
            
            case HttpEventType.Response:
              console.log('Upload completed successfully');
              break;
            
            case HttpEventType.ResponseHeader:
              console.log('Response headers received');
              break;
          }
        })
      );
    }

    return next.handle(req);
  }
}
