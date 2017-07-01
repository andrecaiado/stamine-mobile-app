import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions } from '@angular/http';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/throw';
import 'rxjs/add/observable/forkJoin';

@Injectable()
export class DashboardService{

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

    getAppointmentsValue(status:String,category:String,startDate:String,endDate:String,): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status='+status+'&categories='+category+'&startDate='+startDate+'&endDate='+endDate,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getExpensesValue(category:String,startDate:String,endDate:String,): Observable<any> {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories='+category+'&startDate='+startDate+'&endDate='+endDate,options)
            .map(res => res.json());
            //.catch(this.handleError);
    }

    getAppointmentsAndExpensesValuesMontly(startDate:String,endDate:String) {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return Observable.forkJoin(
            //Income
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=CAB&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=DEP&startDate='+startDate+'&endDate='+endDate,options),
            //Expenses
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=CAB&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=DEP&startDate='+startDate+'&endDate='+endDate,options),
        );
    }

    getAppointmentsAndExpensesValuesYearly(startDate:String,endDate:String,lastDayFeb,dashboardYear) {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return Observable.forkJoin(
            //Income
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=CAB&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=DEP&startDate='+startDate+'&endDate='+endDate,options),
            //Expenses
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=CAB&startDate='+startDate+'&endDate='+endDate,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=DEP&startDate='+startDate+'&endDate='+endDate,options),
            
            //By month
            //Income
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-01-'+dashboardYear+'&endDate=31-01-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-02-'+dashboardYear+'&endDate='+lastDayFeb+'-02-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-03-'+dashboardYear+'&endDate=31-03-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-04-'+dashboardYear+'&endDate=30-04-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-05-'+dashboardYear+'&endDate=31-05-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-06-'+dashboardYear+'&endDate=30-06-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-07-'+dashboardYear+'&endDate=31-07-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-08-'+dashboardYear+'&endDate=31-08-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-09-'+dashboardYear+'&endDate=30-09-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-10-'+dashboardYear+'&endDate=31-10-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-11-'+dashboardYear+'&endDate=30-11-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/appointmentstotalvalue?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-12-'+dashboardYear+'&endDate=31-12-'+dashboardYear,options),
            //Expenses
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-01-'+dashboardYear+'&endDate=31-01-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-02-'+dashboardYear+'&endDate='+lastDayFeb+'-02-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-03-'+dashboardYear+'&endDate=31-03-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-04-'+dashboardYear+'&endDate=30-04-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-05-'+dashboardYear+'&endDate=31-05-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-06-'+dashboardYear+'&endDate=30-06-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-07-'+dashboardYear+'&endDate=31-07-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-08-'+dashboardYear+'&endDate=31-08-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-09-'+dashboardYear+'&endDate=30-09-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-10-'+dashboardYear+'&endDate=31-10-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-11-'+dashboardYear+'&endDate=30-11-'+dashboardYear,options),
            this.http.get(this.baseUrl+'/dashboard/expensestotalvalue?categories=MEP&categories=CAB&categories=DEP&startDate=01-12-'+dashboardYear+'&endDate=31-12-'+dashboardYear,options)

        );
    }

    getAppointmentsAndExpensesYears() {
        let headers = new Headers();
        headers.append('Authorization', 'Basic ' + this.auth_enc);
        let options = new RequestOptions({ headers: headers });

        return Observable.forkJoin(
            //Appointments
            this.http.get(this.baseUrl+'/appointments?status=1&categories=MEP&categories=CAB&categories=DEP&startDate=01-01-1900&endDate=31-12-2999&sortOrder=ASC',options).map(res => res.json()),
            //Expenses
            this.http.get(this.baseUrl+'/expenses?categories=MEP&categories=CAB&categories=DEP&startDate=01-01-1900&endDate=31-12-2999',options).map(res => res.json())
        );
    }
    
    private handleError(error: Response) {
        console.log(error);
        return Observable.throw(error.json().error || 'Server error');
    }
    
}