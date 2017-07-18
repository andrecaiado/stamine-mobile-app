import { Component, ViewChild } from '@angular/core';
import { NavController, LoadingController, ToastController} from 'ionic-angular';
import { DashboardService } from '../../app/services/dashboard.service';
import { AppointmentsService } from '../../app/services/appointments.service';
import { ExpensesService } from '../../app/services/expenses.service';
import { CurrencyFormat } from '../../app/currencyFormat';
import * as moment from 'moment';
import { Chart } from 'chart.js';

@Component({
  selector: 'page-dashboard-yearly',
  templateUrl: 'dashboard-yearly.html'
})
export class DashboardYearlyPage {
    
    dashboardYear:string = "";
    dashboardYears:any = [];
    
    appointmentYears:any = [];
    expensesYears:any = [];

    startDate:string;
    endDate:string;
    lastDayFeb:string;

    status:String = "1";
    category:String = "MEP&categories=CAB&categories=DEP";

    total_profit:number = 0;
    total_income:number = 0;
    total_expenses:number = 0;
    total_income_perc:number = 0;
    total_expenses_perc:number = 0;

    mep_profit:number = 0;
    mep_income:number = 0;
    mep_expenses:number = 0;
    mep_income_perc:number = 0;
    mep_expenses_perc:number = 0;

    cab_profit:number = 0;
    cab_income:number = 0;
    cab_expenses:number = 0;
    cab_income_perc:number = 0;
    cab_expenses_perc:number = 0;

    dep_profit:number = 0;
    dep_income:number = 0;
    dep_expenses:number = 0;
    dep_income_perc:number = 0;
    dep_expenses_perc:number = 0;

    income_m1:number = 0;
    income_m2:number = 0;
    income_m3:number = 0;
    income_m4:number = 0;
    income_m5:number = 0;
    income_m6:number = 0;
    income_m7:number = 0;
    income_m8:number = 0;
    income_m9:number = 0;
    income_m10:number = 0;
    income_m11:number = 0;
    income_m12:number = 0;
    expense_m1:number = 0;
    expense_m2:number = 0;
    expense_m3:number = 0;
    expense_m4:number = 0;
    expense_m5:number = 0;
    expense_m6:number = 0;
    expense_m7:number = 0;
    expense_m8:number = 0;
    expense_m9:number = 0;
    expense_m10:number = 0;
    expense_m11:number = 0;
    expense_m12:number = 0;
    profit_m1:number = 0;
    profit_m2:number = 0;
    profit_m3:number = 0;
    profit_m4:number = 0;
    profit_m5:number = 0;
    profit_m6:number = 0;
    profit_m7:number = 0;
    profit_m8:number = 0;
    profit_m9:number = 0;
    profit_m10:number = 0;
    profit_m11:number = 0;
    profit_m12:number = 0;

    color_profit_m1;
    color_profit_m2;
    color_profit_m3;
    color_profit_m4;
    color_profit_m5;
    color_profit_m6;
    color_profit_m7;
    color_profit_m8;
    color_profit_m9;
    color_profit_m10;
    color_profit_m11;
    color_profit_m12;

    constructor(public navCtrl: NavController, private dashboardService: DashboardService, private appointmentsService: AppointmentsService, private expensesService: ExpensesService, public loadingCtrl: LoadingController, private toastCtrl: ToastController) {
        
    }

    ngOnInit() {

        this.setDates();

        this.startDashboard();

    }

    setDates() {
        
        if ( this.dashboardYear == ""  || this.dashboardYear == null ) {
            this.dashboardYear = new Date().getFullYear().toString();
        }

        let mY:String = "2-"+this.dashboardYear;
        this.lastDayFeb = moment( mY, "MM-YYYY" ).daysInMonth().toString();
        
        this.startDate = "01-01-"+this.dashboardYear;
        this.endDate = "31-12-"+this.dashboardYear;
        
    }

    startDashboard() {

        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.appointmentsService.getAppointmentsYears(this.status,this.category)
            .subscribe(
                response => {
                    this.appointmentYears = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    this.getExpensesYears(loading)
                }
            );

    }

    getExpensesYears(loading) {

        this.expensesService.getExpensesYears(this.category)
            .subscribe(
                response => {
                    this.expensesYears = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    
                    this.dashboardYears = this.setDashboardYears(),
                    
                    this.getAllData(loading)
                }
            );

    }

    setDashboardYears () {

        let thisArray = this.appointmentYears;
        let otherArray = this.expensesYears;

        let newArray:any = [];

        //Adicionar o ano actual
        let year = new Date().getFullYear().toString();
        newArray.push = year;

        newArray = thisArray.concat(otherArray).sort(function (a, b) {
            //return a > b ? 1 : a < b ? -1 : 0; //ASC
            return a < b ? 1 : a > b ? -1 : 0; //DESC
        });

        return newArray.filter(function (item, index) {
            return newArray.indexOf(item) === index;
        });
        
    };

    getAllData(loading) {

        this.dashboardService.getAppointmentsAndExpensesValuesYearly(this.startDate,this.endDate,this.lastDayFeb,this.dashboardYear)
            .subscribe(
                data => {
                    this.mep_income = data[0]['_body'] == null ? 0 : parseFloat(data[0]['_body']),
                    this.cab_income = data[1]['_body'] == null ? 0 : parseFloat(data[1]['_body']),
                    this.dep_income = data[2]['_body'] == null ? 0 : parseFloat(data[2]['_body']),

                    this.mep_expenses = data[3]['_body'] == null ? 0 : parseFloat(data[3]['_body']),
                    this.cab_expenses = data[4]['_body'] == null ? 0 : parseFloat(data[4]['_body']),
                    this.dep_expenses = data[5]['_body'] == null ? 0 : parseFloat(data[5]['_body']),

                    this.income_m1 = data[6]['_body'] == null ? 0 : parseFloat(data[6]['_body']),
                    this.income_m2 = data[7]['_body'] == null ? 0 : parseFloat(data[7]['_body']),
                    this.income_m3 = data[8]['_body'] == null ? 0 : parseFloat(data[8]['_body']),
                    this.income_m4 = data[9]['_body'] == null ? 0 : parseFloat(data[9]['_body']),
                    this.income_m5 = data[10]['_body'] == null ? 0 : parseFloat(data[10]['_body']),
                    this.income_m6 = data[11]['_body'] == null ? 0 : parseFloat(data[11]['_body']),
                    this.income_m7 = data[12]['_body'] == null ? 0 : parseFloat(data[12]['_body']),
                    this.income_m8 = data[13]['_body'] == null ? 0 : parseFloat(data[13]['_body']),
                    this.income_m9 = data[14]['_body'] == null ? 0 : parseFloat(data[14]['_body']),
                    this.income_m10 = data[15]['_body'] == null ? 0 : parseFloat(data[15]['_body']),
                    this.income_m11 = data[16]['_body'] == null ? 0 : parseFloat(data[16]['_body']),
                    this.income_m12 = data[17]['_body'] == null ? 0 : parseFloat(data[17]['_body'])

                    this.expense_m1 = data[18]['_body'] == null ? 0 : parseFloat(data[18]['_body']),
                    this.expense_m2 = data[19]['_body'] == null ? 0 : parseFloat(data[19]['_body']),
                    this.expense_m3 = data[20]['_body'] == null ? 0 : parseFloat(data[20]['_body']),
                    this.expense_m4 = data[21]['_body'] == null ? 0 : parseFloat(data[21]['_body']),
                    this.expense_m5 = data[22]['_body'] == null ? 0 : parseFloat(data[22]['_body']),
                    this.expense_m6 = data[23]['_body'] == null ? 0 : parseFloat(data[23]['_body']),
                    this.expense_m7 = data[24]['_body'] == null ? 0 : parseFloat(data[24]['_body']),
                    this.expense_m8 = data[25]['_body'] == null ? 0 : parseFloat(data[25]['_body']),
                    this.expense_m9 = data[26]['_body'] == null ? 0 : parseFloat(data[26]['_body']),
                    this.expense_m10 = data[27]['_body'] == null ? 0 : parseFloat(data[27]['_body']),
                    this.expense_m11 = data[28]['_body'] == null ? 0 : parseFloat(data[28]['_body']),
                    this.expense_m12 = data[29]['_body'] == null ? 0 : parseFloat(data[29]['_body'])

                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    this.calcTotals(),
                    this.calcProfits(),
                    this.calcPercentages(),
                    this.calcMonthlyProfit(),
                    this.calcMontlhyProfitColor(),
                    this.drawCharts(),

                    loading.dismiss()
                }
            ) 
    }

    calcTotals() {
        //Total income
        this.total_income = this.mep_income + this.cab_income + this.dep_income
        //Total expenses
        this.total_expenses = this.mep_expenses + this.cab_expenses + this.dep_expenses
    }

    calcProfits() {
        //Total
        this.total_profit = this.total_income - this.total_expenses
        //MEP
        this.mep_profit = this.mep_income - this.mep_expenses
        //CAB
        this.cab_profit = this.cab_income - this.cab_expenses
        //DEP
        this.dep_profit = this.dep_income - this.dep_expenses
    }

    calcPercentages() {
        //Percentagens das receitas
        //Todas as categorias
        this.total_income_perc = this.calcPercIncome(this.total_income,this.total_expenses);
        //MEP
        this.mep_income_perc = this.calcPercIncome(this.mep_income,this.mep_expenses);
        //CAB
        this.cab_income_perc = this.calcPercIncome(this.cab_income,this.cab_expenses);
        //DEP
        this.dep_income_perc = this.calcPercIncome(this.dep_income,this.dep_expenses);

        //Percentagens das despesas
        //Todas as categorias
        this.total_expenses_perc = this.calcPercExpenses(this.total_income,this.total_expenses);
        //MEP
        this.mep_expenses_perc = this.calcPercExpenses(this.mep_income,this.mep_expenses);
        //CAB
        this.cab_expenses_perc = this.calcPercExpenses(this.cab_income,this.cab_expenses);
        //DEP
        this.dep_expenses_perc = this.calcPercExpenses(this.dep_income,this.dep_expenses);
    }

    calcPercIncome(income:number,expenses:number) {

        let total:number = income + expenses;
        
        if ( total == 0 ) {
            return 0;
        } else {
            return (income * 100) / (total);
        }
        
    }

    calcPercExpenses(income:number,expenses:number) {

        let total:number = income + expenses;
        
        if ( total == 0 ) {
            return 0;
        } else {
            return (expenses * 100) / (total);
        }
        
    }

    calcMonthlyProfit() {

        this.profit_m1 = this.income_m1 - this.expense_m1;
        this.profit_m2 = this.income_m2 - this.expense_m2;
        this.profit_m3 = this.income_m3 - this.expense_m3;
        this.profit_m4 = this.income_m4 - this.expense_m4;
        this.profit_m5 = this.income_m5 - this.expense_m5;
        this.profit_m6 = this.income_m6 - this.expense_m6;
        this.profit_m7 = this.income_m7 - this.expense_m7;
        this.profit_m8 = this.income_m8 - this.expense_m8;
        this.profit_m9 = this.income_m9 - this.expense_m9;
        this.profit_m10 = this.income_m10 - this.expense_m10;
        this.profit_m11 = this.income_m11 - this.expense_m11;
        this.profit_m12 = this.income_m12 - this.expense_m12;

    }

    calcMontlhyProfitColor() {

        this.color_profit_m1 = this.profit_m1 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m2 = this.profit_m2 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m3 = this.profit_m3 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m4 = this.profit_m4 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m5 = this.profit_m5 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m6 = this.profit_m6 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m7 = this.profit_m7 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m8 = this.profit_m8 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m9 = this.profit_m9 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m10 = this.profit_m10 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m11 = this.profit_m11 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_m12 = this.profit_m12 < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';

    }

    refreshOnChange() {

        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.setDates();

        this.getAllData(loading);

    }

    doRefresh(refresher) {
        
        setTimeout(() => {

            this.setDates();

            this.dashboardService.getAppointmentsAndExpensesValuesYearly(this.startDate,this.endDate,this.lastDayFeb,this.dashboardYear)
            .subscribe(
                data => {
                    this.mep_income = data[0]['_body'] == null ? 0 : parseFloat(data[0]['_body']),
                    this.cab_income = data[1]['_body'] == null ? 0 : parseFloat(data[1]['_body']),
                    this.dep_income = data[2]['_body'] == null ? 0 : parseFloat(data[2]['_body']),
                    
                    this.mep_expenses = data[3]['_body'] == null ? 0 : parseFloat(data[3]['_body']),
                    this.cab_expenses = data[4]['_body'] == null ? 0 : parseFloat(data[4]['_body']),
                    this.dep_expenses = data[5]['_body'] == null ? 0 : parseFloat(data[5]['_body']),

                    this.income_m1 = data[6]['_body'] == null ? 0 : parseFloat(data[6]['_body']),
                    this.income_m2 = data[7]['_body'] == null ? 0 : parseFloat(data[7]['_body']),
                    this.income_m3 = data[8]['_body'] == null ? 0 : parseFloat(data[8]['_body']),
                    this.income_m4 = data[9]['_body'] == null ? 0 : parseFloat(data[9]['_body']),
                    this.income_m5 = data[10]['_body'] == null ? 0 : parseFloat(data[10]['_body']),
                    this.income_m6 = data[11]['_body'] == null ? 0 : parseFloat(data[11]['_body']),
                    this.income_m7 = data[12]['_body'] == null ? 0 : parseFloat(data[12]['_body']),
                    this.income_m8 = data[13]['_body'] == null ? 0 : parseFloat(data[13]['_body']),
                    this.income_m9 = data[14]['_body'] == null ? 0 : parseFloat(data[14]['_body']),
                    this.income_m10 = data[15]['_body'] == null ? 0 : parseFloat(data[15]['_body']),
                    this.income_m11 = data[16]['_body'] == null ? 0 : parseFloat(data[16]['_body']),
                    this.income_m12 = data[17]['_body'] == null ? 0 : parseFloat(data[17]['_body'])

                    this.expense_m1 = data[18]['_body'] == null ? 0 : parseFloat(data[18]['_body']),
                    this.expense_m2 = data[19]['_body'] == null ? 0 : parseFloat(data[19]['_body']),
                    this.expense_m3 = data[20]['_body'] == null ? 0 : parseFloat(data[20]['_body']),
                    this.expense_m4 = data[21]['_body'] == null ? 0 : parseFloat(data[21]['_body']),
                    this.expense_m5 = data[22]['_body'] == null ? 0 : parseFloat(data[22]['_body']),
                    this.expense_m6 = data[23]['_body'] == null ? 0 : parseFloat(data[23]['_body']),
                    this.expense_m7 = data[24]['_body'] == null ? 0 : parseFloat(data[24]['_body']),
                    this.expense_m8 = data[25]['_body'] == null ? 0 : parseFloat(data[25]['_body']),
                    this.expense_m9 = data[26]['_body'] == null ? 0 : parseFloat(data[26]['_body']),
                    this.expense_m10 = data[27]['_body'] == null ? 0 : parseFloat(data[27]['_body']),
                    this.expense_m11 = data[28]['_body'] == null ? 0 : parseFloat(data[28]['_body']),
                    this.expense_m12 = data[29]['_body'] == null ? 0 : parseFloat(data[29]['_body'])

                },
                error => {
                    console.log("Error HTTP Get Service"),
                    this.presentToast('Não foi possível ligar ao serviço!'),
                    refresher.complete()
                },
                () => {
                    this.calcTotals(),
                    this.calcProfits(),
                    this.calcPercentages(),
                    this.calcMonthlyProfit(),
                    this.calcMontlhyProfitColor(),
                    this.drawCharts(),
                    refresher.complete();
                }
            )

            
        }, 1000);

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

    //Para os gráficos
    @ViewChild('chartGeralCanvas') chartGeralCanvas;
    @ViewChild('chartMEPCanvas') chartMEPCanvas;
    @ViewChild('chartCABCanvas') chartCABCanvas;
    @ViewChild('chartDEPCanvas') chartDEPCanvas;
    @ViewChild('chartCompProfitCanvas') chartCompProfitCanvas;
    chartGeral: any;
    chartMEP: any;
    chartCAB: any;
    chartDEP: any;
    chartCompProfit: any;

    drawCharts() {

        //Destruir o conteudo das canvas caso os gráficos anteriores ainda estejam em memória
        if (this.chartGeral != undefined || this.chartGeral != null) {
            this.chartGeral.destroy();
        }
        if (this.chartMEP != undefined || this.chartMEP != null) {
            this.chartMEP.destroy();
        }
        if (this.chartCAB != undefined || this.chartCAB != null) {
            this.chartCAB.destroy();
        }
        if (this.chartDEP != undefined || this.chartDEP != null) {
            this.chartDEP.destroy();
        }
        if (this.chartCompProfit != undefined || this.chartCompProfit != null) {
            this.chartCompProfit.destroy();
        }
        
        //Geral
        if ( this.total_income_perc > 0 || this.total_expenses_perc > 0 ) {

            this.chartGeral = new Chart(this.chartGeralCanvas.nativeElement, {

                type: 'doughnut',
                data: {
                    
                    datasets: [{
                        label: '# of Votes',
                        data: [ parseFloat(this.total_income_perc.toFixed(2)) , parseFloat(this.total_expenses_perc.toFixed(2)) ],
                        backgroundColor: [
                            'rgba(0, 255, 0, 0.5)',
                            'rgba(255, 0, 0, 0.5)'
                        ]
                    }]
                }

            });

        } else {
            this.chartGeral.destroy();
        }
        
        //MEP
        if ( this.mep_income_perc > 0 || this.mep_expenses_perc > 0 ) {

            this.chartMEP = new Chart(this.chartMEPCanvas.nativeElement, {

                type: 'doughnut',
                data: {
                    
                    datasets: [{
                        label: '# of Votes',
                        data: [ parseFloat(this.mep_income_perc.toFixed(2)) , parseFloat(this.mep_expenses_perc.toFixed(2)) ],
                        backgroundColor: [
                            'rgba(0, 255, 0, 0.5)',
                            'rgba(255, 0, 0, 0.5)'
                        ]
                    }]
                }

            });

        } else {
            this.chartMEP.destroy();
        }

        //CAB
        if ( this.cab_income_perc > 0 || this.cab_expenses_perc > 0 ) {

            this.chartCAB = new Chart(this.chartCABCanvas.nativeElement, {

                type: 'doughnut',
                data: {
                    
                    datasets: [{
                        label: '# of Votes',
                        data: [ parseFloat(this.cab_income_perc.toFixed(2)) , parseFloat(this.cab_expenses_perc.toFixed(2)) ],
                        backgroundColor: [
                            'rgba(0, 255, 0, 0.5)',
                            'rgba(255, 0, 0, 0.5)'
                        ]
                    }]
                }

            });

        } else {
            this.chartCAB.destroy();
        }

        //DEP
        if ( this.dep_income_perc > 0 || this.dep_expenses_perc > 0 ) {

            this.chartDEP = new Chart(this.chartDEPCanvas.nativeElement, {

                type: 'doughnut',
                data: {
                    
                    datasets: [{
                        label: '# of Votes',
                        data: [ parseFloat(this.dep_income_perc.toFixed(2)) , parseFloat(this.dep_expenses_perc.toFixed(2)) ],
                        backgroundColor: [
                            'rgba(0, 255, 0, 0.5)',
                            'rgba(255, 0, 0, 0.5)'
                        ]
                    }]
                }

            });

        } else {
            this.chartDEP.destroy();
        }

        //Comparativo lucro
        this.chartCompProfit = new Chart(this.chartCompProfitCanvas.nativeElement, {

            type: 'bar',
            data: {
                labels: ["J","F","M","A","M","J","J","A","S","O","N","D"],
                datasets: [{
                    data: [this.profit_m1,this.profit_m2,this.profit_m3,this.profit_m4,this.profit_m5,this.profit_m6,this.profit_m7,this.profit_m8,this.profit_m9,this.profit_m10,this.profit_m11,this.profit_m12],
                    backgroundColor: [
                        this.color_profit_m1,
                        this.color_profit_m2,
                        this.color_profit_m3,
                        this.color_profit_m4,
                        this.color_profit_m5,
                        this.color_profit_m6,
                        this.color_profit_m7,
                        this.color_profit_m8,
                        this.color_profit_m9,
                        this.color_profit_m10,
                        this.color_profit_m11,
                        this.color_profit_m12
                    ]
                }]
            },
            options: {
                legend: {
                    display: false
                }
            }

        });

    }

}