import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class AppointmentsService{

    http:any;
    baseUrl: String = '';
    api_username: String = '';
    api_password: String = '';
    auth_enc: String = '';

    constructor(http: Http) {
        this.http = http;
        this.baseUrl = localStorage.getItem('api_url');
        this.api_username = localStorage.getItem('api_username');
        this.api_password = localStorage.getItem('api_password');
        this.auth_enc = btoa( this.api_username + ":" + this.api_password );
    }

    getAppointments(status:String,category:String,startDate:String,endDate:String,sortOrder:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/appointments?status='+status+'&categories='+category+'&startDate='+startDate+'&endDate='+endDate+'&sortOrder='+sortOrder,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }
    
    createAppointment(id_client:string,id_service:string,date:string,status:String,total:string,notes:String): Observable<any> {
        let body = 'id_client='+id_client+'&id_service='+id_service+'&date='+date+'&status='+status+'&total='+total+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/appointments',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateAppointment(id:number,id_client:string,id_service:string,date:string,status:String,total:string,notes:String): Observable<any> {
        let body = 'id='+id+'&id_client='+id_client+'&id_service='+id_service+'&date='+date+'&status='+status+'&total='+total+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/appointments',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteAppointment(id:number): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.delete(this.baseUrl+'/appointments/'+id,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getAppointmentsYears(status:String,category:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/appointments/years?status='+status+'&categories='+category,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }
    
}