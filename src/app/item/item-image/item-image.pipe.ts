import { Pipe, PipeTransform } from "@angular/core";
import { Observable } from "rxjs";
import { ItemImageService } from "./item-image.service";

/** Uso: [src]="image.nameImage | itemImage | async" */
@Pipe({ name: "itemImage", standalone: true })
export class ItemImagePipe implements PipeTransform {
  constructor(private itemImageService: ItemImageService) {}

  transform(name: string | null | undefined): Observable<string | null> {
    return this.itemImageService.url(name);
  }
}
