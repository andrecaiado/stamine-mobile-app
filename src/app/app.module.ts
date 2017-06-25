import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule, LOCALE_ID } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { HttpModule } from '@angular/http';

import { MyApp } from './app.component';

import { DashboardPage } from '../pages/dashboard/dashboard';
import { DashboardMonthlyPage } from '../pages/dashboard/dashboard-monthly';
import { DashboardYearlyPage } from '../pages/dashboard/dashboard-yearly';

import { HomePage } from '../pages/home/home';
import { ListPage } from '../pages/list/list';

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

import { CurrencyFormat } from './currencyFormat';
import { UniquePipe } from './uniquePipe';

import { SettingsPage } from '../pages/settings/settings';

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    ListPage,
    DashboardPage,
    DashboardMonthlyPage,
    DashboardYearlyPage,
    AppointmentsPage,
    AppointmentsPendingPage,
    AppointmentsDonePage,
    AppointmentPage,
    ExpensesPage,
    ExpensesMEPPage,
    ExpensesCABPage,
    ExpensesDEPPage,
    ExpensePage,
    ClientsPage,
    ClientPage,
    ServicesCatalogPage,
    ServicesCatalogMEPPage,
    ServicesCatalogCABPage,
    ServicesCatalogDEPPage,
    ServiceCatalogPage,
    SettingsPage,
    CurrencyFormat,
    UniquePipe
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(MyApp),
    HttpModule
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    ListPage,
    DashboardPage,
    DashboardMonthlyPage,
    DashboardYearlyPage,
    AppointmentsPage,
    AppointmentsPendingPage,
    AppointmentsDonePage,
    AppointmentPage,
    ExpensesPage,
    ExpensesMEPPage,
    ExpensesCABPage,
    ExpensesDEPPage,
    ExpensePage,
    ClientsPage,
    ClientPage,
    ServicesCatalogPage,
    ServicesCatalogMEPPage,
    ServicesCatalogCABPage,
    ServicesCatalogDEPPage,
    ServiceCatalogPage,
    SettingsPage
  ],
  providers: [
    StatusBar,
    SplashScreen,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    {provide: LOCALE_ID, useValue: "pt-PT"}
  ]
})
export class AppModule {}
