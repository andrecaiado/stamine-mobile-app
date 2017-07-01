import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class ServicesCatalogService{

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

    getServicesCatalog(category:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/servicescatalog?categories='+category,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getServiceCatalogyId(id:number): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/servicescatalog/'+id,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    createServiceCatalog(category:string,designation:string,price:string): Observable<any> {
        let body = 'category='+category+'&designation='+designation+'&price='+price;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/servicescatalog',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateServiceCatalog(id:number, category:string,designation:string,price:string): Observable<any> {
        let body = 'id='+id+'&category='+category+'&designation='+designation+'&price='+price;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/servicescatalog',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteServiceCatalog(id:number): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.delete(this.baseUrl+'/servicescatalog/'+id,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }

}