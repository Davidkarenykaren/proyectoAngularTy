import { HttpCaching } from './../../servicios/httpCaching.service';
import { Injectable } from '@angular/core';
import {
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor,
    HttpResponse
} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs';


@Injectable()
export class CacheInterceptor implements HttpInterceptor {

    constructor(private httpCaching: HttpCaching) { }

    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        if (request.method == 'GET') {
            const cachedResponse:
                | HttpResponse<any>
                | undefined = this.httpCaching.get(request.url);

            if (cachedResponse) {
                return of(cachedResponse);
            }

            return next.handle(request).pipe(
                tap((event) => {
                    if (event instanceof HttpResponse) {
                        this.httpCaching.put(request.url, event);
                    }
                })
            );
        } else {
            return next.handle(request);
        }
    }
}
