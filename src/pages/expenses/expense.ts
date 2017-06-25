import { Component } from '@angular/core';
import { NavController, LoadingController, ToastController, NavParams } from 'ionic-angular';
import { ExpensesPage } from './expenses';
import { ExpensesService } from '../../app/services/expenses.service';
import { AlertController } from 'ionic-angular';
import * as moment from 'moment';

@Component({
  selector: 'page-expense',
  templateUrl: 'expense.html'
})
export class ExpensePage {
  id: number;
  category: string;
  description: string = '';
  total: number;
  //date: string = new Date().toISOString();
  date: string = moment(new Date().toISOString()).locale("pt").format();
  
  postResult:string;
  selectedItem: any;

  constructor(public navCtrl: NavController, private expensesService: ExpensesService, public loadingCtrl: LoadingController, private toastCtrl: ToastController, public navParams: NavParams, private alertCtrl: AlertController) {
      // If we navigated to this page, we will have an item available as a nav param
      if ( navParams.get('item') != null ) {
        this.selectedItem = navParams.get('item');
        this.loadExpenseDetails();
      }
  }

  ngOnInit() {
        
  }

  saveExpense() {
    
    // Validar dados
    if ( (this.category == '' || this.category == null) || 
         (this.description == '' || this.description == null) || 
         (this.total == null) ||
         (this.date == null) ) {
      return false;  
    }

    //Criar novo ou actualizar existente
    if ( this.id == null ) {
      this.createExpense();
    } else {
      this.updateExpense();
    }

  }
  
  
  createExpense() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    
    this.expensesService.createExpense(this.category,this.description,this.total.toString(),this.date).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Expense created."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Despesa registada com sucesso!'),
        this.navCtrl.setRoot(ExpensesPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Post Service createExpense: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao registar a despesa: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  updateExpense() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();

    this.expensesService.updateExpense(this.id,this.category,this.description,this.total.toString(),this.date).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Expense updated."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Despesa actualizada com sucesso!'),
        this.navCtrl.setRoot(ExpensesPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Put Service updateClient: ' + error._body ), // in case of failure show this message
        this.presentToast('Ocorreu um erro ao actualizar a despesa: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  deleteExpense() {
    this.presentConfirm();
  }

  deleteExpenseFinal() {
    let loading = this.loadingCtrl.create({
      content: 'Aguarde por favor...'
    });
    loading.present();
    this.expensesService.deleteExpense(this.id).subscribe(
      data => {
        this.postResult = JSON.stringify(data), // put the data returned from the server in our variable
        console.log("Expense deleted."), //run this code in all cases
        loading.dismiss(),
        this.presentToast('Despesa apagada com sucesso!'),
        this.navCtrl.setRoot(ExpensesPage, {tabIndex: this.setTabIndex()});
      },
      error => { 
        console.log('Error in HTTP Delete Service deleteExpense: '  + error._body ),
        this.presentToast('Ocorreu um erro ao apagar a despesa! Erro: ' + error._body ),
        loading.dismiss()
      }
    );
  }

  presentConfirm() {
    let alert = this.alertCtrl.create({
      title: 'Apagar despesa',
      message: 'Deseja apagar a despesa ' + this.description + '?',
      buttons: [
        {
          text: 'Sim',
          handler: () => {
            this.deleteExpenseFinal();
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


  loadExpenseDetails() {
    this.id = this.selectedItem['id'];
    this.category = this.selectedItem['category'];
    this.description = this.selectedItem['description'];
    this.total = this.selectedItem['total'].toFixed(2);
    this.date = moment(new Date(this.selectedItem['date']).toISOString()).locale("pt").format();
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

}
