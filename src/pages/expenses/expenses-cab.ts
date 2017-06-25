import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App } from 'ionic-angular';
import { ExpensesService } from '../../app/services/expenses.service';
import { ExpensePage } from './expense';
import { CurrencyFormat } from '../../app/currencyFormat';

@Component({
  selector: 'page-expenses-cab',
  templateUrl: 'expenses-cab.html'
})
export class ExpensesCABPage {

    items: any;

    expensesAllTimeYears:any = [];
    expensesYear: String;

    startDate: String;
    endDate: String;

    constructor(public navCtrl: NavController, private expensesService: ExpensesService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
        
    }

    ngOnInit() {

        this.getExpensesAllTime("CAB","01-01-1900","31-12-2999");

    }

    getExpenses(category:String, startDate:String, endDate:String) {
       
        this.items = [];
        this.expensesService.getExpenses(category,startDate,endDate)
            .subscribe(
                response => {
                    this.items = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    this.presentToast('Não foi possível ligar ao serviço!')
                }
            );
    }

    doRefresh(refresher) {
        
        setTimeout(() => {
            this.items = [];
            this.expensesService.getExpenses("CAB",this.startDate,this.endDate)
                .subscribe(
                    response => this.items = response,
                    error => {
                        console.log("Error HTTP Get Service"),
                        refresher.complete(),
                        this.presentToast("Não foi possível ligar ao serviço!")
                    },
                    () => {
                        refresher.complete()
                    }
                );

        }, 1000);

    }

    refreshOnYearChange() {

        this.startDate = "01-01-"+this.expensesYear;
        this.endDate = "31-12-"+this.expensesYear;
        
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();
        this.items = [];
        this.expensesService.getExpenses("CAB",this.startDate,this.endDate)
            .subscribe(
                response => {
                    this.items = response,
                    loading.dismiss()
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                }
            );

    }

    presentToast(msg:string) {
        let toast = this.toastCtrl.create({
            message: msg,
            duration: 3000,
            position: 'bottom'
        });

        toast.onDidDismiss(() => {
            //console.log('Dismissed toast');
        });

        toast.present();
    }

    getExpensesAllTime(category:String, startDate:String, endDate:String) {
       
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();
       
        this.expensesService.getExpenses(category,startDate,endDate)
            .subscribe(
                response => {
                    this.expensesAllTimeYears = this.getExpensesAllTimeYears(response),
                    this.expensesYear = this.expensesAllTimeYears[0],
                    this.startDate = "01-01-"+this.expensesYear;
                    this.endDate = "31-12-"+this.expensesYear;
                    this.getExpenses("CAB",this.startDate,this.endDate),
                    loading.dismiss()
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                }
            );
    }

    getExpensesAllTimeYears(items) {

        let years = [];
 
        items.forEach((value, index) => {
            
            let year = new Date(value.date).getFullYear().toString();
            
            if ( years.indexOf(year) < 0 ) {
                years.push(year);
            } 
            
        });

        return years;

    }
    
    itemTapped(event, item) {
        // That's right, we're pushing to ourselves!
        let nav = this.app.getRootNav();
        nav.push(ExpensePage, {
            item: item
        });
    }
    
}