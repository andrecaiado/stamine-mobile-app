import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, App } from 'ionic-angular';
import { ServicesCatalogService } from '../../app/services/services-catalog.service';
import { ServiceCatalogPage } from './service-catalog';
import { CurrencyFormat } from '../../app/currencyFormat';

@Component({
  selector: 'page-services-catalog-cab',
  templateUrl: 'services-catalog-cab.html'
})
export class ServicesCatalogCABPage {

    items: any;

    constructor(public navCtrl: NavController, private servicesCatalogService: ServicesCatalogService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, private app: App) {
        
    }

    ngOnInit() {

        this.getServicesCatalog("CAB");

    }

    getServicesCatalog(category:String) {
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();

        this.items = [];
        this.servicesCatalogService.getServicesCatalog(category)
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
            this.servicesCatalogService.getServicesCatalog("CAB")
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
        nav.push(ServiceCatalogPage, {
            item: item
        });
    }
    
}