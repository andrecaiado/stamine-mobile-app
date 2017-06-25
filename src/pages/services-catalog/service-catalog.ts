import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, NavParams } from 'ionic-angular';
import { ServicesCatalogService } from '../../app/services/services-catalog.service';
import { ServicesCatalogPage } from './services-catalog';
import { AlertController } from 'ionic-angular';

@Component({
  selector: 'page-service-catalog',
  templateUrl: 'service-catalog.html'
})
export class ServiceCatalogPage {
  id: number;
  category: string;
  designation: string = '';
  price: number;
  
  postResult:string;
  selectedItem: any;

  constructor(public navCtrl: NavController, private servicesCatalogService: ServicesCatalogService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, public navParams: NavParams, private alertCtrl: AlertController) {
      // If we navigated to this page, we will have an item available as a nav param
      if ( navParams.get('item') != null ) {
        this.selectedItem = navParams.get('item');
        this.loadServiceCatalogDetails();
      }
  }

  ngOnInit() {
        
  }

  saveServiceCatalog() {
    
    // Validar dados
    if ( (this.category == '' || this.category == null) || 
         (this.designation == '' || this.designation == null) || 
         (this.price == null) ) {
      return false;  
    }

    //Criar novo ou actualizar existente
    if ( this.id == null ) {
      this.createServiceCatalog();
    } else {
      this.updateServiceCatalog();
    }

  }

  createServiceCatalog() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    
    this.servicesCatalogService.createServiceCatalog(this.category,this.designation,this.price.toString()).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Service created."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Serviço criado com sucesso!'),
        this.navCtrl.setRoot(ServicesCatalogPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Post Service createServiceCatalog: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao registar o serviço: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  updateServiceCatalog() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();

    this.servicesCatalogService.updateServiceCatalog(this.id,this.category,this.designation,this.price.toString()).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Service updated."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Serviço actualizado com sucesso!'),
        this.navCtrl.setRoot(ServicesCatalogPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Put Service updateServiceCatalog: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao actualizar o serviço: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  deleteServiceCatalog() {
    this.presentConfirm();
  }

  deleteServiceCatalogFinal() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    this.servicesCatalogService.deleteServiceCatalog(this.id).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Service deleted."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Serviço apagado com sucesso!'),
        this.navCtrl.setRoot(ServicesCatalogPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Delete Service deleteServiceCatalog: '  + this.customErrorMsgs(error._body, "delete") ),
        this.presentToast('Ocorreu um erro ao apagar o serviço! Erro: '  + this.customErrorMsgs(error._body, "delete") ),
        loading.dismiss()
      }
    );
  }

  presentConfirm() {
    let alert = this.alertCtrl.create({
      title: 'Apagar serviço',
      message: 'Deseja apagar o serviço ' + this.designation + '?',
      buttons: [
        {
          text: 'Sim',
          handler: () => {
            this.deleteServiceCatalogFinal();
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

  loadServiceCatalogDetails() {
    this.id = this.selectedItem['id'];
    this.category = this.selectedItem['category'];
    this.designation = this.selectedItem['designation'];
    this.price = this.selectedItem['price'].toFixed(2);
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

  setTabIndex() {

    if ( this.category == "MEP" ) {
      return 0;
    } else if ( this.category == "CAB" ) {
      return 1;
    } else if ( this.category == "DEP" ) {
      return 2;
    }

  }

  customErrorMsgs(errorMsgs: String, action: String) {

    if ( action == "delete" ) {

      if ( errorMsgs == "org.hibernate.exception.ConstraintViolationException: could not execute statement" ) {
        errorMsgs = "Não é possível apagar uma categoria já utilizada em marcações!";
      }
      
    }

    return errorMsgs;

  }

}
