import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';

@Component({
  selector: 'page-settings',
  templateUrl: 'settings.html'
})
export class SettingsPage {

  api_url: string;

  constructor(public navCtrl: NavController) {
    this.getSettings();
  }

  getSettings() {
    if ( localStorage.getItem('api_url') != null ) {
      this.api_url = localStorage.getItem('api_url');
    }
  }

  saveSettings() {
    if ( this.api_url != null && this.api_url != '') {
      localStorage.setItem('api_url',this.api_url);
    }    
  }

}
