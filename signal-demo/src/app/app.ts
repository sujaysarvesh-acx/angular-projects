import { Component,signal } from '@angular/core';
import { single } from 'rxjs';
@Component({
  selector:'app-root',
  standalone:true,
  template:`<input placeholder="name" [value]="name()" (input)="appinputname($event)" />
  <br><br>
  <input placeholder="gamil" [value]="gmail()" (input)="appinputemail($event)">
  
 <br><br>

 <button (click)="apprun()"> submit</button>

 <p>name:{{name()}}</p>
 <p>gmail:{{gmail()}}</p>
`

})

 export class App{
  name=signal('');
  gmail=signal('');

  appinputname(event:Event){
    this.name.set((event.target as HTMLInputElement).value);
    

  }

  appinputemail(event:Event){
    this.gmail.set((event.target as HTMLInputElement).value);
  }

  apprun(){
    console.log({
      name:this.name,
      gmail:this.gmail
    })
  }


}
