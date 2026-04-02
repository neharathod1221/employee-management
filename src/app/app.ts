import { Component } from '@angular/core';
import { EmployeeComponent } from './employee/employee'; // Ab ye sahi kaam karega

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeComponent], // Yahan Component ka naam hona chahiye
  template: `<app-employee></app-employee>`, 
})
export class App {

}
