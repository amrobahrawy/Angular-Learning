import { Component, Input, input, computed, Output, EventEmitter, output} from '@angular/core';
import {User} from './user.model'
import { CardComponent } from "../shared/card/card.component";

//Defining object types. Good for reusability
// type User = {
//     id: string;
//     avatar: string;
//     name: string;
//   }



@Component({
  selector: 'app-user',
  standalone: false,
  // imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  //object declaration & initialization
  @Input({required: true}) user!: User;
  @Input({required: true}) selected!: boolean;
  // DECLARING AND INITIALIZING INPUTS TO BE ENTERED BY THE USER OR IN THE COMPONENT, BUT NOT IN THE CLASS
  // @Input({required: true}) id!: string;
  // @Input({required: true}) avatar!: string; //the ! means that it will have a value eventually, but will not be initialized in the component
  // @Input({required: true}) name!: string;
  //Generics are not required by the function, but it is good practice to ensure data type security when passing variables through events.
  @Output() select = new EventEmitter<string>();
  
  //another way of event custom event emitting
  //useful if we are not using input decorators
  // select = output<string>();

  // INPUTS AS SIGNALS: *IMPORTANT* SIGNALS ARE ALWAYS PASSED AS FUNCTIONS IN THE HTML FILE
  // avatar = input.required<string>();
  // name = input.required<string>();

  imagePath = computed(() => {
    return 'assets/users/' + this.user.avatar;
  })

  getImagePath(){
    return 'assets/users/' + this.user.avatar;
  }
  // selectedUser = signal(DUMMY_USERS[randomIndex]);
  // imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar);


  onSelectUser(){
    this.select.emit(this.user.id);
    // this.selectedUser.set(DUMMY_USERS[randomIndex]);
    // this.selectedUser = DUMMY_USERS[Math.floor(Math.random() * DUMMY_USERS.length)];
  }

}
