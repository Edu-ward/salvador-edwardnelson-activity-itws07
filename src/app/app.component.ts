import { Component } from '@angular/core';
import {
  IonApp, IonRouterOutlet, IonSplitPane, IonMenu, IonHeader, IonToolbar,
  IonTitle, IonContent, IonList, IonListHeader, IonMenuToggle, IonItem, IonIcon,
  IonLabel, IonButton
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { mailOutline, sendOutline, trashOutline, logOutOutline, logInOutline } from 'ionicons/icons';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Global } from './services/global';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [RouterLink, RouterLinkActive, IonApp, IonRouterOutlet, IonSplitPane, IonMenu, IonHeader, IonToolbar,
    IonTitle, IonContent, IonList, IonListHeader, IonMenuToggle, IonItem, IonIcon,
    IonLabel, IonButton],
})
export class AppComponent {
  constructor(public global: Global) {
    addIcons({ mailOutline, sendOutline, trashOutline, logOutOutline, logInOutline });
  }

  get isAuthenticated(): boolean {
    return Global.isAuthenticated;
  }

  set isAuthenticated(value: boolean) {
    Global.isAuthenticated = value;
  }
}
