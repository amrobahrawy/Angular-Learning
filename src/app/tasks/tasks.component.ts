import { Component, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";
import { NewTaskComponent } from './new-task/new-task.component';
import { NewTaskData } from './task/task.model';
import {TasksService} from './tasks.service';
@Component({
  selector: 'app-tasks',
  standalone: false,
  // imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {

@Input({required: true}) userId!: string;
@Input({required:true}) name!: string; // the question mark means that this variable might not be initialized AND THAT IS FINE!
isAddingTask = false;

constructor(private tasksService: TasksService) {}

// @Input() name: string | undefined;  //OPTIONAL TYPES FEATURE



get selectedUserTasks(){
  return this.tasksService.getUserTasks(this.userId);
}


onStartAddTask(){
this.isAddingTask = true;
}

onCloseAddTask(){
  this.isAddingTask = false;
}

}
