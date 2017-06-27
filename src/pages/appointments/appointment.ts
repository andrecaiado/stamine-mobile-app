import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, NavParams } from 'ionic-angular';
import { AppointmentsPage } from './appointments';
import { AppointmentsService } from '../../app/services/appointments.service';
import { ClientsService } from '../../app/services/clients.service';
import { ServicesCatalogService } from '../../app/services/services-catalog.service';
import { AlertController } from 'ionic-angular';
import * as moment from 'moment';

@Component({
  selector: 'page-appointment',
  templateUrl: 'appointment.html'
})
export class AppointmentPage {
  id: number;
  id_client: number;
  id_service: number;
  total: number;
  notes: String = "";
  status: boolean;
  date: string;
  
  clients_active:any = [];
  clients_inactive:any = [];
  services_mep:any = [];
  services_cab:any = [];
  services_dep:any = [];

  postResult:string;
  selectedItem: any;

  service_price:number;
  client:any = [];

  constructor(public navCtrl: NavController, private appointmentsService: AppointmentsService, private clientsService:ClientsService, private servicesCatalogService:ServicesCatalogService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, public navParams: NavParams, private alertCtrl: AlertController) {
      // If we navigated to this page, we will have an item available as a nav param
      if ( navParams.get('item') != null ) {
        this.selectedItem = navParams.get('item');
        this.loadAppointmentDetails();
      } else {
        this.date = moment(new Date().toISOString()).locale("pt").format();
      }
  }

  ngOnInit() {
        this.getClients("1");
        this.getClients("0");
        this.getServicesCatalogMEP();
        this.getServicesCatalogCAB();
        this.getServicesCatalogDEP();
  }

  getClients(status:String) {
    this.clientsService.getClients("status="+status)
        .subscribe(
            response => {
                if ( status == "1" ) { this.clients_active = response; }
                if ( status == "0" ) { this.clients_inactive = response; }
            },
            error => {
                console.log("Error HTTP Get Service"),
                this.presentToast('Não foi possível ligar ao serviço!')
            }
        );
  }

  getServicesCatalogMEP() {
    this.servicesCatalogService.getServicesCatalog("MEP")
        .subscribe(
            response => {
                this.services_mep = response
            },
            error => {
                console.log("Error HTTP Get Service"),
                this.presentToast('Não foi possível ligar ao serviço!')
            }
        );
  }
  
  getServicesCatalogCAB() {
    this.servicesCatalogService.getServicesCatalog("CAB")
        .subscribe(
            response => {
                this.services_cab = response
            },
            error => {
                console.log("Error HTTP Get Service"),
                this.presentToast('Não foi possível ligar ao serviço!')
            }
        );
  }

  getServicesCatalogDEP() {
    this.servicesCatalogService.getServicesCatalog("DEP")
        .subscribe(
            response => {
                this.services_dep = response
            },
            error => {
                console.log("Error HTTP Get Service"),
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
        
      });

      toast.present();
  }


  saveAppointment() {
    
    // Validar dados
    if ( (this.date == '' || this.date == null) || 
         (this.id_client  == null) || 
         (this.id_service == null) ||
         (this.total  == null ) ) {
      return false;  
    }

    //Criar novo ou actualizar existente
    if ( this.id == null ) {
      this.createAppointment();
    } else {
      this.updateAppointment();
    }

  }

  getClientById(id_client:number) {
    this.servicesCatalogService.getServiceCatalogyId(id_client)
        .subscribe(
            response => {
                this.client = response
            },
            error => {
                console.log("Error HTTP Get Service"),
                this.presentToast('Não foi possível ligar ao serviço!')
            }
        );
  }
  
  createAppointment() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    
    let statusStr = this.status ? "1" : "0";
    
    this.appointmentsService.createAppointment(this.id_client.toString(),this.id_service.toString(),this.date,statusStr,this.total.toString(),this.notes).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Appointment created."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Marcação registada com sucesso!'),
        //this.navCtrl.setRoot(AppointmentsPage, {tabIndex: this.setTabIndex()})
        this.navCtrl.setRoot(AppointmentsPage)
      },
      error => { 
        console.log('Error in HTTP Post Service createAppointment: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao registar a marcação: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  getServicePrice() {
    this.servicesCatalogService.getServiceCatalogyId(this.id_service)
        .subscribe(
            response => {
                this.total = response.price.toFixed(2)
            },
            error => {
                console.log("Error HTTP Get Service"),
                this.presentToast('Não foi possível ligar ao serviço!')
            }
        );
  }

  updateAppointment() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    
    let statusStr = this.status ? "1" : "0";
    
    this.appointmentsService.updateAppointment(this.id,this.id_client.toString(),this.id_service.toString(),this.date,statusStr,this.total.toString(),this.notes).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Appointment updated."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Marcação actualizada com sucesso!'),
        //this.navCtrl.setRoot(AppointmentsPage, {tabIndex: this.setTabIndex()})
        this.navCtrl.setRoot(AppointmentsPage)
      },
      error => { 
        console.log('Error in HTTP Put Service updateAppointment: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao actualizar a marcação: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  deleteAppointment() {
    this.presentConfirm();
  }

  deleteAppointmentFinal() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    this.appointmentsService.deleteAppointment(this.id).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Appointment deleted."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Marcação apagada com sucesso!'),
        //this.navCtrl.setRoot(AppointmentsPage, {tabIndex: this.setTabIndex()})
        this.navCtrl.setRoot(AppointmentsPage)
      },
      error => { 
        console.log('Error in HTTP Delete Service deleteAppointment: '  + error._body ),
        this.presentToast('Ocorreu um erro ao apagar a marcação! Erro: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  presentConfirm() {
    let alert = this.alertCtrl.create({
      title: 'Apagar marcação',
      message: 'Deseja apagar esta marcação?',
      buttons: [
        {
          text: 'Sim',
          handler: () => {
            this.deleteAppointmentFinal();
          }
        },
         {
          text: 'Não',
          role: 'cancel',
          handler: () => {
          }
        }
      ]
    });
    alert.present();
  }

  loadAppointmentDetails() {
    this.id = this.selectedItem['id'];
    this.id_client = this.selectedItem['client']['id'];
    this.id_service = this.selectedItem['service']['id'];
    this.total = this.selectedItem['total'].toFixed(2);
    this.status = this.selectedItem['status'] == "1" ? true : false;
    this.notes = this.selectedItem['notes'];
    this.date = moment(new Date(this.selectedItem['date']).toISOString()).locale("pt").format();
  }

  setTabIndex() {

    if ( !this.status ) {
      return 0;
    } else {
      return 1;
    }

  }

}
