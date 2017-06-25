import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { ExpensesMEPPage } from './expenses-mep';
import { ExpensesCABPage } from './expenses-cab';
import { ExpensesDEPPage } from './expenses-dep';
import { ExpensePage } from './expense';

@Component({
  selector: 'page-expenses',
  templateUrl: 'expenses.html'
})
export class ExpensesPage {

    tab1Root: any = ExpensesMEPPage;
    tab2Root: any = ExpensesCABPage;
    tab3Root: any = ExpensesDEPPage;
    public tabIndex:Number = 0;

    constructor(public navCtrl: NavController, public params:NavParams) {

        let tabIndex = this.params.get('tabIndex');
        if(tabIndex){
            this.tabIndex = tabIndex;
        }

    }

    newExpense() {
        // Abrir a pagina Expense
        this.navCtrl.push(ExpensePage);
    }
}
