import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { defer, finalize } from 'rxjs';
import { AuthService } from './auth.service';
import { LoadingService } from './loading.service';

export const loadingInterceptor: HttpInterceptorFn = (request, next) => {
  const origin = inject(AuthService).api;
  const loading = inject(LoadingService);
  // Background notifications/search already have their own discreet feedback.
  if (!request.url.startsWith(origin + '/') || request.url.startsWith(origin + '/workspace/')) {
    return next(request);
  }
  return defer(() => {
    const finish = loading.begin();
    return next(request).pipe(finalize(finish));
  });
};
