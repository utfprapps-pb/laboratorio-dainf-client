import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { catchError, map, shareReplay } from "rxjs/operators";
import { environment } from "../../../environments/environment";

/**
 * As imagens dos itens ficam num bucket privado: a API as serve em GET item/image?name=...,
 * que exige o token. Como <img> não envia o header Authorization, a imagem é baixada como
 * blob pelo HttpClient (o interceptor coloca o token) e exibida por uma URL blob:.
 * Cada imagem é baixada uma vez por sessão.
 */
@Injectable({ providedIn: "root" })
export class ItemImageService {
  private readonly cache = new Map<string, Observable<string | null>>();

  constructor(private http: HttpClient) {}

  url(name: string | null | undefined): Observable<string | null> {
    if (!name) {
      return of(null);
    }

    let image = this.cache.get(name);
    if (!image) {
      image = this.http
        .get(`${environment.api_url}item/image`, {
          params: { name },
          responseType: "blob",
        })
        .pipe(
          map((blob) => URL.createObjectURL(blob)),
          catchError(() => {
            this.cache.delete(name);
            return of(null);
          }),
          shareReplay(1)
        );
      this.cache.set(name, image);
    }
    return image;
  }
}
