import { Component, ViewChild } from '@angular/core';
import { NavController, LoadingController, ToastController} from 'ionic-angular';
import { DashboardService } from '../../app/services/dashboard.service';
import { AppointmentsService } from '../../app/services/appointments.service';
import { ExpensesService } from '../../app/services/expenses.service';
import * as moment from 'moment';
import { Chart } from 'chart.js';

@Component({
  selector: 'page-dashboard-monthly',
  templateUrl: 'dashboard-monthly.html'
})
export class DashboardMonthlyPage {

    dashboardMonth:string = "";
    dashboardYear:string = "";
    dashboardYears:any = [];
    
    startDate:string;
    endDate:string;

    status:String = "1";
    category:String = "MEP&categories=CAB&categories=DEP";

    appointmentYears:any = [];
    expensesYears:any = [];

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

    color_profit_mep;
    color_profit_cab;
    color_profit_dep;

    constructor(public navCtrl: NavController, private dashboardService: DashboardService, private appointmentsService: AppointmentsService, private expensesService: ExpensesService, public loadingCtrl: LoadingController, private toastCtrl: ToastController) {
        
    }

    ngOnInit() {
        
        this.setDates();
        
        this.startDashboard();
        
    }

    setDates() {
        
        if ( this.dashboardMonth == "" || this.dashboardMonth == null ) {
            let thisMonth:number = new Date().getMonth()+1;
            this.dashboardMonth = thisMonth.toString(); 
        }
        
        if ( this.dashboardYear == ""  || this.dashboardYear == null ) {
            this.dashboardYear = new Date().getFullYear().toString();
        }
        
        this.startDate = "01-"+this.dashboardMonth+"-"+this.dashboardYear;
        let mY:String = this.dashboardMonth+"-"+this.dashboardYear;
        let daysInMonth:String = moment( mY, "MM-YYYY" ).daysInMonth().toString();
        this.endDate = daysInMonth+"-"+this.dashboardMonth+"-"+this.dashboardYear;
        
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
        
        this.dashboardService.getAppointmentsAndExpensesValuesMontly(this.startDate,this.endDate)
            .subscribe(
                data => {
                    this.mep_income = data[0]['_body'] == null ? 0 : parseFloat(data[0]['_body']),
                    this.cab_income = data[1]['_body'] == null ? 0 : parseFloat(data[1]['_body']),
                    this.dep_income = data[2]['_body'] == null ? 0 : parseFloat(data[2]['_body']),
                    
                    this.mep_expenses = data[3]['_body'] == null ? 0 : parseFloat(data[3]['_body']),
                    this.cab_expenses = data[4]['_body'] == null ? 0 : parseFloat(data[4]['_body']),
                    this.dep_expenses = data[5]['_body'] == null ? 0 : parseFloat(data[5]['_body'])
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

    calcMontlhyProfitColor() {

        this.color_profit_mep = this.mep_profit < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_cab = this.cab_profit < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
        this.color_profit_dep = this.dep_profit < 0 ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';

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

            this.dashboardService.getAppointmentsAndExpensesValuesMontly(this.startDate,this.endDate)
            .subscribe(
                data => {
                    this.mep_income = data[0]['_body'] == null ? 0 : parseFloat(data[0]['_body']),
                    this.cab_income = data[1]['_body'] == null ? 0 : parseFloat(data[1]['_body']),
                    this.dep_income = data[2]['_body'] == null ? 0 : parseFloat(data[2]['_body']),
                    
                    this.mep_expenses = data[3]['_body'] == null ? 0 : parseFloat(data[3]['_body']),
                    this.cab_expenses = data[4]['_body'] == null ? 0 : parseFloat(data[4]['_body']),
                    this.dep_expenses = data[5]['_body'] == null ? 0 : parseFloat(data[5]['_body'])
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

        //MEP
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

        //CAB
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

        //DEP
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

        //Comparativo lucro
        this.chartCompProfit = new Chart(this.chartCompProfitCanvas.nativeElement, {

            type: 'bar',
            data: {
                labels: ["MEP","CAB","DEP"],
                datasets: [{
                    data: [this.mep_profit,this.cab_profit,this.dep_profit],
                    backgroundColor: [
                        this.color_profit_mep,
                        this.color_profit_cab,
                        this.color_profit_dep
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