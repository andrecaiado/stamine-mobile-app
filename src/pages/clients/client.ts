import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, NavParams } from 'ionic-angular';
import { ClientsPage } from './clients';
import { ClientsService } from '../../app/services/clients.service';
import { AlertController } from 'ionic-angular';

@Component({
  selector: 'page-client',
  templateUrl: 'client.html'
})
export class ClientPage {

  id: number;
  name: string = '';
  location: string = '';
  status: boolean = true;
  notes: string = '';
  
  postResult:string;
  selectedItem: any;

  constructor(public navCtrl: NavController, private clientsService: ClientsService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, public navParams: NavParams, private alertCtrl: AlertController) {
      // If we navigated to this page, we will have an item available as a nav param
      if ( navParams.get('item') != null ) {
        this.selectedItem = navParams.get('item');
        this.loadClientDetails();
      }
  }

  ngOnInit() {
        
  }

  saveClient() {
    
    // Validar dados
    if ( (this.name == '' || this.name == null) || (this.location == '' || this.location == null) ) {
      return false;  
    }

    //Criar novo ou actualizar existente
    if ( this.id == null ) {
      this.createClient();
    } else {
      this.updateClient();
    }

  }
  
  createClient() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();

    let statusStr = this.status ? "1" : "0";
    
    this.clientsService.createClient(this.name,this.location,statusStr,this.notes).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Client created."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Cliente criado com sucesso!'),
        this.navCtrl.setRoot(ClientsPage);
      },
      error => { 
        console.log('Error in HTTP Post Service createClient: ' + this.customErrorMsgs(error._body, "create") ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao criar o cliente: ' + this.customErrorMsgs(error._body, "create") ),
        loading.dismiss()
      }
    );
  }

  updateClient() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    
    let statusStr = this.status ? "1" : "0";
    
    this.clientsService.updateClient(this.id,this.name,this.location,statusStr,this.notes).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Client updated."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Cliente actualizado com sucesso!'),
        this.navCtrl.setRoot(ClientsPage);
      },
      error => { 
        console.log('Error in HTTP Put Service updateClient: ' + this.customErrorMsgs(error._body, "update") ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao actualizar o cliente: ' + this.customErrorMsgs(error._body, "update") ),
        loading.dismiss()
      }
    );
  }

  deleteClient() {
    this.presentConfirm();
  }

  deleteClientFinal() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    this.clientsService.deleteClient(this.id).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Client deleted."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Cliente apagado com sucesso!'),
        this.navCtrl.setRoot(ClientsPage);
      },
      error => { 
        console.log('Error in HTTP Delete Service deleteClient: '  + this.customErrorMsgs(error._body, "delete") ),
        this.presentToast('Ocorreu um erro ao apagar o cliente! Erro: ' + this.customErrorMsgs(error._body, "delete") ),
        loading.dismiss()
      }
    );
  }

  loadClientDetails() {
    this.id = this.selectedItem['id'];
    this.name = this.selectedItem['name'];
    this.location = this.selectedItem['location'];
    this.status = this.selectedItem['status'] == "1" ? true : false;
    this.notes = this.selectedItem['notes'];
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

  presentConfirm() {
    let alert = this.alertCtrl.create({
      title: 'Apagar cliente',
      message: 'Deseja apagar o cliente ' + this.name + '?',
      buttons: [
        {
          text: 'Sim',
          handler: () => {
            this.deleteClientFinal();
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

  customErrorMsgs(errorMsgs: String, action: String) {

    if ( action == "create" || action == "update" ) {

      if ( errorMsgs == "org.hibernate.exception.ConstraintViolationException: could not execute statement" ) {
        errorMsgs = "Já existe um cliente com esse nome!";
      }
      
    } else if ( action == "delete" ) {

      if ( errorMsgs == "org.hibernate.exception.ConstraintViolationException: could not execute statement" ) {
        errorMsgs = "Não é possível apagar um cliente com marcações!";
      }
      
    }

    return errorMsgs;

  }

}
