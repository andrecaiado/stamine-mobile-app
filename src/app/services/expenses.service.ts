import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';

@Injectable()
export class ExpensesService{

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

    getExpenses(category:String,startDate:String,endDate:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/expenses?categories='+category+'&startDate='+startDate+'&endDate='+endDate,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    createExpense(category:string,description:string,total:string,date:string): Observable<any> {
        let body = 'category='+category+'&description='+description+'&total='+total+'&date='+date;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.post(this.baseUrl+'/expenses',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    updateExpense(id:number, category:string,description:string,total:string,date:string): Observable<any> {
        let body = 'id='+id+'&category='+category+'&description='+description+'&total='+total+'&date='+date;
        let headers = new Headers();
        headers.append('Content-Type', 'application/x-www-form-urlencoded');
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });
 
        return this.http.put(this.baseUrl+'/expenses',body,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    deleteExpense(id:number): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.delete(this.baseUrl+'/expenses/'+id,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getExpensesYears(category:String): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/expenses/years?categories='+category,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }

}