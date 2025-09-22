import { Component } from '@angular/core';
import { GridSettings } from '@handsontable/angular-wrapper';
import { HotTableModule } from '@handsontable/angular-wrapper';
@Component({
  standalone: true,
  selector: 'app-handsontable',
  imports: [HotTableModule],
  templateUrl: './handsontable.html',
  styleUrl: './handsontable.scss'
})
export class Handsontable {

 
  readonly data = [
    ['', 'Tesla', 'Volvo', 'Toyota', 'Ford'],
    ['2019', 10, 11, 12, 13],
    ['2020', 20, 11, 14, 13],
    ['2021', 30, 15, 12, 13],
  ];
  readonly gridSettings: GridSettings = {
    rowHeaders: true,
    colHeaders: true,
    height: 'auto',
    autoWrapRow: true,
    autoWrapCol: true
  };
}
