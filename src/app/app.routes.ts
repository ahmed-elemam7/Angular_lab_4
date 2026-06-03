import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';
import { Notfound } from "./features/notfound/notfound";

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: "home", component: Home },
    { path: "about", component: About },
    { path: "contactUs", component: Contact },
    { path: "**", component: Notfound }
];
