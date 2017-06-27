import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController } from 'ionic-angular';
import { ClientPage } from './client';
import { ClientsService } from '../../app/services/clients.service';

@Component({
  selector: 'page-clients',
  templateUrl: 'clients.html'
})
export class ClientsPage {

    statusFilter:boolean = true;
    status:String;
    
    items: any;
    groupedItems:any = [];

    constructor(public navCtrl: NavController, private clientsService: ClientsService, public loadingCtrl: LoadingController, private toastCtrl: ToastController) {
        
    }

    newClient() {
        // Abrir a pagina Client
        this.navCtrl.push(ClientPage);
    }

    ngOnInit() {
        
        if ( this.statusFilter ) {
            this.status = "status=1";
        } else {
            this.status = "status=1&status=0";
        }
        this.getClients(this.status);
    }

    getClients(status:String) {
        let loading = this.loadingCtrl.create({
            content: 'Aguarde por favor...'
        });
        loading.present();
        this.groupedItems = [];
        this.clientsService.getClients(status)
            .subscribe(
                response => {
                    this.groupedItems = this.groupItems(response),
                    loading.dismiss()
                },
                error => {
                    console.log("Error HTTP Get Service"),
                    loading.dismiss(),
                    this.presentToast('Não foi possível ligar ao serviço!')
                }
            );
    }

    groupItems(items) {
        //let sortedItems = items.sort( this.predicateBy('name') ); //Usar apenas se os dados não chegarem já ordenados ascendentemente
        let sortedItems = items;
        let currentLetter = false;
        let currentItems = [];
 
        sortedItems.forEach((value, index) => {
            
            if(value.name.charAt(0).toUpperCase() != currentLetter){
 
                currentLetter = value.name.charAt(0).toUpperCase();
 
                let newGroup = {
                    letter: currentLetter,
                    items: []
                };
 
                currentItems = newGroup.items;
                this.groupedItems.push(newGroup);
 
            } 
            currentItems.push(value);
 
        });

        return this.groupedItems;

    }

    predicateBy(prop){
        return function(a,b){
            if( a[prop] > b[prop]){
                return 1;
            }else if( a[prop] < b[prop] ){
                return -1;
            }
            return 0;
        }
    }

    doRefresh(refresher) {
        
        setTimeout(() => {

            if ( this.statusFilter ) {
                this.status = "status=1";
            } else {
                this.status = "status=1&status=0";
            }

            this.groupedItems = [];
            this.clientsService.getClients(this.status)
                .subscribe(
                    response => this.groupedItems = this.groupItems(response),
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
        this.navCtrl.push(ClientPage, {
            item: item
        });
    }

    refreshOnChange(){

        if ( this.statusFilter ) {
            this.status = "status=1";
        } else {
            this.status = "status=1&status=0";
        }
        this.getClients(this.status);

    }

}
