import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App} from 'ionic-angular';
import { ExpensesService } from '../../app/services/expenses.service';
import { ExpensePage } from './expense';
import { CurrencyFormat } from '../../app/currencyFormat';

@Component({
  selector: 'page-expenses-dep',
  templateUrl: 'expenses-dep.html'
})
export class ExpensesDEPPage {

    items: any;

    expensesAllTimeYears:any = [];
    expensesYear: String;

    category:String = "DEP";
    startDate: String;
    endDate: String;

    constructor(public navCtrl: NavController, private expensesService: ExpensesService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
       
    }

    ngOnInit() {
        
        this.expensesYear = new Date().getFullYear().toString();

        this.getExpenses();

    }

    getExpenses() {

        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.expensesAllTimeYears = [];
        this.expensesService.getExpensesYears(this.category)
            .subscribe(
                response => {
                    this.expensesAllTimeYears = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    this.setExpensesYears();
                    this.startDate = "01-01-"+this.expensesYear,
                    this.endDate = "31-12-"+this.expensesYear,
                    this.getExpensesList(loading)
                }
            );
    }

    setExpensesYears() {

        let thisArray = this.expensesAllTimeYears;
        let otherArray:any = [];
        let newArray:any = [];

        //Adicionar o ano actual
        let year = new Date().getFullYear().toString();
        otherArray.push = year;

        newArray = thisArray.concat(otherArray).sort(function (a, b) {
            //return a > b ? 1 : a < b ? -1 : 0; //ASC
            return a < b ? 1 : a > b ? -1 : 0; //DESC
        });

        return newArray.filter(function (item, index) {
            return newArray.indexOf(item) === index;
        });
        
    };

    getExpensesList(loading) {
       
        this.items = [];
        this.expensesService.getExpenses(this.category,this.startDate,this.endDate)
            .subscribe(
                response => {
                    this.items = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    loading.dismiss()
                }
            );
            
    }

    doRefresh(refresher) {
        
        setTimeout(() => {
            this.items = [];
            this.expensesService.getExpenses(this.category,this.startDate,this.endDate)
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
        this.expensesService.getExpenses(this.category,this.startDate,this.endDate)
            .subscribe(
                response => {
                    this.items = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    loading.dismiss()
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

    itemTapped(event, item) {
        // That's right, we're pushing to ourselves!
        let nav = this.app.getRootNav();
        nav.push(ExpensePage, {
            item: item
        });
    }

}