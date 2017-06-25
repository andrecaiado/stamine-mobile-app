import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { DashboardMonthlyPage } from './dashboard-monthly';
import { DashboardYearlyPage } from './dashboard-yearly';

@Component({
  selector: 'page-dashboard',
  templateUrl: 'dashboard.html'
})
export class DashboardPage {

  tab1Root: any = DashboardMonthlyPage;
  tab2Root: any = DashboardYearlyPage;
  public tabIndex:Number = 0;

  constructor(public navCtrl: NavController, public params:NavParams) {

      let tabIndex = this.params.get('tabIndex');
      if(tabIndex){
          this.tabIndex = tabIndex;
      }

  }

}
