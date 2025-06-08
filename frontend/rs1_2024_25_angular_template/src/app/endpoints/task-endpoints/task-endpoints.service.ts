import {Injectable} from '@angular/core';
import {MyPagedRequest} from '../../helper/my-paged-request';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {CookieService} from 'ngx-cookie-service';
import {Observable} from 'rxjs';
import {MyPagedList} from '../../helper/My-Paged-List';
import {buildHttpParams} from '../../helper/http-params.helper';
import {Task, TaskRequest} from '../../models/TaskDto';

export interface TaskGetAllRequest extends MyPagedRequest {
    Filter?: string,
    FilterText: string,
    Status: string;
}

@Injectable({
    providedIn: 'root'
})
export class TaskEndpointsService {
    private baseUrl = `${MyConfig.api_address}/api/Tasks`;

    constructor(private http: HttpClient, private cookieService: CookieService) {
    }

    getTasks(request: TaskGetAllRequest): Observable<MyPagedList<Task>> {
        const params = buildHttpParams(request);
        return this.http.get<MyPagedList<Task>>(`${this.baseUrl}?AddAuth=true`, {params});
    }

    createTask(data: TaskRequest): Observable<boolean> {
        return this.http.post<boolean>(`${this.baseUrl}?AddAuth=true`, data);
    }

    updateTask(TaskID: number, data: TaskRequest): Observable<boolean> {
        return this.http.put<boolean>(`${this.baseUrl}/${TaskID}?AddAuth=true`, data);
    }

    deleteTask(TaskID: number): Observable<boolean> {
        return this.http.delete<boolean>(`${this.baseUrl}/${TaskID}?AddAuth=true`);
    }
}
