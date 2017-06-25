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

        this.getAppointmentsAllTime(this.status,this.category,this.startDate,this.endDate,this.sortOrder);

    }

    getAppointments(status:String, category:String, startDate:String, endDate:String, sortOrder:String) {
       
        this.items = [];
        this.appointmentsService.getAppointments(status,category,startDate,endDate,sortOrder)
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

    getAppointmentsAllTime(status:String, category:String, startDate:String, endDate:String, sortOrder:String) {
       
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();
       
        this.appointmentsService.getAppointments(status,category,startDate,endDate,sortOrder)
            .subscribe(
                response => {
                    this.appointmentsAllTimeYears = this.getAppointmentsAllTimeYears(response),
                    this.appointmentsYear = this.appointmentsAllTimeYears[0],
                    this.startDate = "01-01-"+this.appointmentsYear,
                    this.endDate = "31-12-"+this.appointmentsYear,
                    this.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder),
                    loading.dismiss()
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                }
            );
    }

    getAppointmentsAllTimeYears(items) {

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
        nav.push(AppointmentPage, {
            item: item
        });
    }

}