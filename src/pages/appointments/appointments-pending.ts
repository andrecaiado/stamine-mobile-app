import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App} from 'ionic-angular';
import { AppointmentsService } from '../../app/services/appointments.service';
import { AppointmentPage } from './appointment';
import * as moment from 'moment';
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

    text:string ="";

    constructor(public navCtrl: NavController, private appointmentsService: AppointmentsService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
       
    }

    ngOnInit() {

        this.getAppointments(this.status,this.category,this.startDate,this.endDate,this.sortOrder);

    }

    getDateDiff(date:string) {
        //Inicializar as datas mas hora
        let date_app_0:Date = new Date(date);
        let date_today_0:Date = new Date();

        let date_app:any = moment( date_app_0.getFullYear() + "-" + (date_app_0.getMonth()+1) + "-" + date_app_0.getDate() );
        let date_today:any = moment( date_today_0.getFullYear() + "-" + (date_today_0.getMonth()+1) + "-" + date_today_0.getDate() );

        let date_diff_details:any = [];
        
        let diff_sec:number = date_today - date_app;
        let diff_days:number = diff_sec / 86400000;
        diff_days = Math.ceil(diff_days);

        if ( diff_days > 0 ) {
            //A data já passou
            date_diff_details[0] = "danger";
            //date_diff_details[1] = "Há " + diff_days.toString() + " dias";
            date_diff_details[1] = "-" + diff_days.toString();
        } else if ( diff_days < 0 ) {
            //A data ainda não passou
            date_diff_details[0] = "primary";
            //date_diff_details[1] = "Faltam " + Math.abs(diff_days).toString() + " dias";
            date_diff_details[1] = Math.abs(diff_days).toString();
        } else {
            date_diff_details[0] = "secondary";
            date_diff_details[1] = "Hoje";
        }
        return date_diff_details;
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