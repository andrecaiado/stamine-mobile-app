import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class ClientsService{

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

    getClients(status:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/clients?'+status,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    createClient(name:string,location:string,status:string,notes:string): Observable<any> {

        let body = 'name='+name+'&location='+location+'&status='+status+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/clients',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateClient(id:number,name:string,location:string,status:string,notes:string): Observable<any> {

        let body = 'id='+id+'&name='+name+'&location='+location+'&status='+status+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/clients',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteClient(id:number): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.delete(this.baseUrl+'/clients/'+id,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getClient(client_id: number) {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/clients/'+client_id,options)
            .map(res => res.json());
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }

}