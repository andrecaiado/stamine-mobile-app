import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App } from 'ionic-angular';
import { AppointmentsService } from '../../app/services/appointments.service';
import { AppointmentPage } from './appointment';
import { CurrencyFormat } from '../../app/currencyFormat';

@Component({
  selector: 'page-appointments-done',
  templateUrl: 'appointments-done.html'
})
export class AppointmentsDonePage {

    items: any;

    appointmentsAllTimeYears:any = [];
    appointmentsYear: String;

    status:String = "1";
    category:String = "MEP&categories=CAB&categories=DEP";
    startDate: String = "01-01-1900";
    endDate: String = "31-12-2999";
    sortOrder:String = "DESC";

    constructor(public navCtrl: NavController, private appointmentsService: AppointmentsService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
        
    }

    ngOnInit() {

        this.getAppointments();

    }

    getAppointments() {

        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.appointmentsService.getAppointmentsYears(this.status,this.category)
            .subscribe(
                response => {
                    this.appointmentsAllTimeYears = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                },
                () => {
                    this.setAppointmentsYears(),
                    this.appointmentsYear = this.appointmentsAllTimeYears[0],
                    this.startDate = "01-01-"+this.appointmentsYear,
                    this.endDate = "31-12-"+this.appointmentsYear
                    this.getAppointmentsList(loading)
                }
            );

    }

    setAppointmentsYears() {

        let thisArray = this.appointmentsAllTimeYears;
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

    getAppointmentsList(loading) {
       
        this.items = [];
        this.appointmentsService.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder)
            .subscribe(
                response => {
                    this.items = response
                },
                error => {
                    console.log("Error HTTP Get Service"),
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
            this.appointmentsService.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder)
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

        this.startDate = "01-01-"+this.appointmentsYear;
        this.endDate = "31-12-"+this.appointmentsYear;
        
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();
        this.items = [];
        this.appointmentsService.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder)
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

    itemTapped(event, item) {
        // That's right, we're pushing to ourselves!
        let nav = this.app.getRootNav();
        nav.push(AppointmentPage, {
            item: item
        });
    }

}