import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { AppointmentsPendingPage } from './appointments-pending';
import { AppointmentsDonePage } from './appointments-done';
import { AppointmentPage } from './appointment';

@Component({
  selector: 'page-appointments',
  templateUrl: 'appointments.html'
})
export class AppointmentsPage {

    tab1Root: any = AppointmentsPendingPage;
    tab2Root: any = AppointmentsDonePage;
    public tabIndex:Number = 0;

    constructor(public navCtrl: NavController, public params:NavParams) {

        let tabIndex = this.params.get('tabIndex');
        if(tabIndex){
            this.tabIndex = tabIndex;
        }

    }

    newAppointment() {
        // Abrir a pagina Expense
        this.navCtrl.push(AppointmentPage);
    }
}
