import {Component, input } from '@angular/core';

@Component({
  selector: 'gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.html',
})
export class GifListItem {
  // TODO: imageUrl: string[]; input
   imageUrl = input.required<string>();
}
