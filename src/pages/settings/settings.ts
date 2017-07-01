import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';

@Component({
  selector: 'page-settings',
  templateUrl: 'settings.html'
})
export class SettingsPage {

  api_url: string;
  api_username: string;
  api_password: string;

  constructor(public navCtrl: NavController) {
    this.getSettings();
  }

  getSettings() {
    if ( localStorage.getItem('api_url') != null ) {
      this.api_url = localStorage.getItem('api_url');
    }
    if ( localStorage.getItem('api_username') != null ) {
      this.api_username = localStorage.getItem('api_username');
    }
    if ( localStorage.getItem('api_password') != null ) {
      this.api_password = localStorage.getItem('api_password');
    }
  }

  saveSettings() {
    if ( this.api_url != null && this.api_url != '') {
      localStorage.setItem('api_url',this.api_url);
    }
    if ( this.api_username != null && this.api_username != '') {
      localStorage.setItem('api_username',this.api_username);
    }
    if ( this.api_password != null && this.api_password != '') {
      localStorage.setItem('api_password',this.api_password);
    }    
  }

}
