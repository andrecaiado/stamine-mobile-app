import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { ServicesCatalogMEPPage } from './services-catalog-mep';
import { ServicesCatalogCABPage } from './services-catalog-cab';
import { ServicesCatalogDEPPage } from './services-catalog-dep';
import { ServiceCatalogPage } from './service-catalog';

@Component({
  selector: 'page-services-catalog',
  templateUrl: 'services-catalog.html'
})
export class ServicesCatalogPage {

    tab1Root: any = ServicesCatalogMEPPage;
    tab2Root: any = ServicesCatalogCABPage;
    tab3Root: any = ServicesCatalogDEPPage;
    public tabIndex:Number = 0;

    constructor(public navCtrl: NavController, public params:NavParams) {

        let tabIndex = this.params.get('tabIndex');
        if(tabIndex){
            this.tabIndex = tabIndex;
        }

    }

    newService() {
        // Abrir a pagina ServiceCatalog
        this.navCtrl.push(ServiceCatalogPage);
    }
}
