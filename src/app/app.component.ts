import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular-rxjs-and-observables';


  data: any = [];


  //1.Createing observable

  //observable
  myObservable = new Observable(
    (observer)=>{
      // observer.next([1,2,3,4,5]);
      setTimeout(()=>observer.next(1),1000);
      setTimeout(()=>observer.next(2),2000);
      setTimeout(()=>observer.next(3),3000);
      setTimeout(()=>observer.next(4),4000);
      setTimeout(()=>observer.next(5),5000);
    }
  );

  GetDataAsync(){

    //observer
    //next,error,completion
    this.myObservable.subscribe(
      (val: any)=>{
        this.data.push(val);
      }
    );
  }
}
