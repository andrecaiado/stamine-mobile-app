import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App} from 'ionic-angular';
import { AppointmentsService } from '../../app/services/appointments.service';
import { AppointmentPage } from './appointment';
//import { CurrencyFormat } from '../../app/currencyFormat';

@Component({
  selector: 'page-appointments-pending',
  templateUrl: 'appointments-pending.html'
})
export class AppointmentsPendingPage {

    items: any;

    category_desc: String;

    status:String = "0";
    category:String = "MEP&categories=CAB&categories=DEP";
    startDate: String = "01-01-1900";
    endDate: String = "31-12-2999";
    sortOrder:String = "ASC";

    constructor(public navCtrl: NavController, private appointmentsService: AppointmentsService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
       
    }

    ngOnInit() {

        this.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder);

    }

    getAppointments(status:String, category:String, startDate:String, endDate:String, sortOrder:String) {

        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.items = [];
        this.appointmentsService.getAppointments(status,category,startDate,endDate,sortOrder)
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