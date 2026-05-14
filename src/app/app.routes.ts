import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Districts } from './districts/districts';
import { Contacts } from './contacts/contacts';     
export const routes: Routes = [
    {path:'',component:Home},
    {path:"districts",component:Districts},
    {path:"contacts",component:Contacts}
];
