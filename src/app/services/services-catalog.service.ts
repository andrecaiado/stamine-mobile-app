import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class ServicesCatalogService{

    http:any;
    baseUrl: String = '';

    constructor(http: Http) {
        this.http = http;
        //this.baseUrl = 'http://localhost:8080/stamine/webapi';
        this.baseUrl = localStorage.getItem('api_url');
    }

    getServicesCatalog(category:String): Observable<any> {
        return this.http.get(this.baseUrl+'/servicescatalog?categories='+category)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getServiceCatalogyId(id:number): Observable<any> {
        return this.http.get(this.baseUrl+'/servicescatalog/'+id)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    createServiceCatalog(category:string,designation:string,price:string): Observable<any> {
        let body = 'category='+category+'&designation='+designation+'&price='+price;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/servicescatalog',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateServiceCatalog(id:number, category:string,designation:string,price:string): Observable<any> {

        let body = 'id='+id+'&category='+category+'&designation='+designation+'&price='+price;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/servicescatalog',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteServiceCatalog(id:number): Observable<any> {
        return this.http.delete(this.baseUrl+'/servicescatalog/'+id)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }

}