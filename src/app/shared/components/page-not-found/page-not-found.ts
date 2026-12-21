import { Component } from '@angular/core';
import { IMAGES } from '../../../helper_files/image_urls';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-page-not-found',
  styleUrl: './page-not-found.css',
  templateUrl: './page-not-found.html',
})
export class PageNotFound {

  imgUrl = IMAGES['404_Error_Page'];

  constructor(){
    console.log(this.imgUrl);
  }

}
