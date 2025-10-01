import { Injectable } from '@angular/core';
import { TranslocoLoader } from '@jsverse/transloco';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../environments/environment';
 
@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly translationUrls = [
    '/assets/i18n',
    `http://localhost:4201/assets/i18n`,
    `http://localhost:4202/assets/i18n`,
  ];
 
  constructor(private http: HttpClient) {}
 
  getTranslation(lang: string): Observable<any> {
    const requests = this.translationUrls.map((url) =>
      this.http.get<Record<string, any>>(`${url}/${lang}.json`).pipe(
        catchError(() => of({}))
      )
    );
 
    return forkJoin(requests).pipe(
      map((translations) =>
        translations.reduce((acc, curr) => ({ ...acc, ...curr }), {})
      )
    );
  }
}