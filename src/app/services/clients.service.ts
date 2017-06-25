import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class ClientsService{

    http:any;
    baseUrl: String = '';

    constructor(http: Http) {
        this.http = http;
        //this.baseUrl = 'http://localhost:8080/stamine/webapi';
        this.baseUrl = localStorage.getItem('api_url');
    }

    getClients(): Observable<any> {
        return this.http.get(this.baseUrl+'/clients')
            .map(res => res.json());
            //.catch(this.handleError);
    }

    createClient(name:string, location:string,notes:string): Observable<any> {

        let body = 'name='+name+'&location='+location+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/clients',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateClient(id:number, name:string, location:string,notes:string): Observable<any> {

        let body = 'id='+id+'&name='+name+'&location='+location+'&notes='+notes;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/clients',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteClient(id:number): Observable<any> {
        return this.http.delete(this.baseUrl+'/clients/'+id)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getClient(client_id: number) {
        return this.http.get(this.baseUrl+'/clients/'+client_id)
            .map(res => res.json());
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }

}