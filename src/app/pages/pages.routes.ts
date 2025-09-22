import { Routes } from '@angular/router';
import { Documentation } from './documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from './empty/empty';
import { Handsontable } from './table/handsontable/handsontable';

export default [
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Handsontable },
    { path: 'empty', component: Empty },
    { path:  'hands', component: Crud},
    { path: '**', redirectTo: '/notfound' }
] as Routes;
