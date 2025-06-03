import {TaskStatusEnum} from '../Enums/TaskStatusEnum';

export interface Task {
  taskID: number;
  taskName: string;
  assignedTo: number;
  assignedToName: string;
  partsNeeded: string;
  partsWasted: string;
  startDate: Date;
  endDate: Date;
  status: TaskStatusEnum;
  priority: string;
  orderID: string;
}

export interface TaskRequest {
  taskName: string;
  assignedTo: number;
  partsNeeded: string;
  partsWasted: string;
  startDate: Date;
  endDate: Date;
  status: TaskStatusEnum;
  priority: string;
  orderID: string;
}
