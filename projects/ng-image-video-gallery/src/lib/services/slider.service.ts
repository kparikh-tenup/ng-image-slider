import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SliderService {

  constructor(private http: HttpClient) { }

  getoEmbedResponse(endpoint: string, url: string) {
    return this.http.get(endpoint.split('?')[0], {
        params: {
            url: url
        }
    });
  }
}
