import { Component, ViewChild } from '@angular/core';
import { Nav, Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

import { HomePage } from '../pages/home/home';
import { ListPage } from '../pages/list/list';

import { DashboardPage } from '../pages/dashboard/dashboard';
import { DashboardMonthlyPage } from '../pages/dashboard/dashboard-monthly';
import { DashboardYearlyPage } from '../pages/dashboard/dashboard-yearly';

import { AppointmentsPage } from '../pages/appointments/appointments';
import { AppointmentsPendingPage } from '../pages/appointments/appointments-pending';
import { AppointmentsDonePage } from '../pages/appointments/appointments-done';
import { AppointmentPage } from '../pages/appointments/appointment';

import { ExpensesPage } from '../pages/expenses/expenses';
import { ExpensesMEPPage } from '../pages/expenses/expenses-mep';
import { ExpensesCABPage } from '../pages/expenses/expenses-cab';
import { ExpensesDEPPage } from '../pages/expenses/expenses-dep';
import { ExpensePage } from '../pages/expenses/expense';

import { ClientsPage } from '../pages/clients/clients';
import { ClientPage } from '../pages/clients/client';

import { ServicesCatalogPage } from '../pages/services-catalog/services-catalog';
import { ServicesCatalogMEPPage } from '../pages/services-catalog/services-catalog-mep';
import { ServicesCatalogCABPage } from '../pages/services-catalog/services-catalog-cab';
import { ServicesCatalogDEPPage } from '../pages/services-catalog/services-catalog-dep';
import { ServiceCatalogPage } from '../pages/services-catalog/service-catalog';

import { SettingsPage } from '../pages/settings/settings';

import { DashboardService} from '../app/services/dashboard.service';
import { AppointmentsService} from '../app/services/appointments.service';
import { ExpensesService} from '../app/services/expenses.service';
import { ClientsService} from '../app/services/clients.service';
import { ServicesCatalogService} from '../app/services/services-catalog.service';

@Component({
  templateUrl: 'app.html',
  providers: [DashboardService,AppointmentsService,ClientsService,ExpensesService,ServicesCatalogService]
})
export class MyApp {
  @ViewChild(Nav) nav: Nav;

  rootPage: any = DashboardPage;

  pages: Array<{title: string, icon: string, component: any}>;

  constructor(public platform: Platform, public statusBar: StatusBar, public splashScreen: SplashScreen) {
    this.initializeApp();

    // used for an example of ngFor and navigation
    this.pages = [
      { title: 'Estado geral', icon: 'stats', component: DashboardPage },
      { title: 'Marcações', icon: 'calendar', component: AppointmentsPage },
      { title: 'Despesas', icon: 'basket', component: ExpensesPage },
      { title: 'Clientes', icon: 'contacts', component: ClientsPage },
      { title: 'Catálogo de serviços', icon: 'list-box', component: ServicesCatalogPage },
      { title: 'Configurações', icon: 'options', component: SettingsPage }
    ];

  }

  initializeApp() {
    this.platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }

  openPage(page) {
    // Reset the content nav to have just this page
    // we wouldn't want the back button to show in this scenario
    this.nav.setRoot(page.component);
  }

}
