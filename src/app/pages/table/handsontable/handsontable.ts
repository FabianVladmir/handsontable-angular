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
  // Datos del Excel extendido con ejemplos (corregidos para coincidir con la estructura original y extendida)
  readonly data = [
    [
      'PANCCA ZUNIGA',
      'PERSONA NATURAL CON NEGOCIO',
      '',
      'Patricia Pancca',
      'Hermana',
      '989526128',
      'adzuñiga@gmail.com',
      'Extraccion de minerales',
      'Transporte de Carga',
      '3RA',
      'RE',
      'SI',
      'SI',
      'NO',
      'MARGOTH',
      '',
      '10012533',
      'ILAY',
      'lhagra',
      'PANCC',
      'Eulo2023',
      '',
      '',
      '00-101-755751',
      '01253328',
      '253328',
      '235892',
      '10039533780',
      '533280',
      '',
      '',
      '',
      '',
      '',
      'eulalio_bandino@outlook.com',
      'Eulio24'
    ],
    [
      'INVERSIONES MINERAS POCOHUANCA S.A.',
      'PERSONA JURIDICA - SOCIEDAD ANONIMA',
      'Huillca Huarca Hilario',
      'Yudith Huillca',
      'Hija',
      '985312112',
      'hilara@gmail.com',
      'Extraccion de minerales',
      '',
      '3RA',
      'RMT',
      'SI',
      '',
      'SI',
      'ALEJANDRA',
      'ZETTY',
      '20608',
      'UKBVLO',
      'Ladjj',
      'TYJN89',
      'Poco3',
      '',
      '',
      '00-101-721751',
      '01283328',
      '273328',
      '235492',
      '10039533780',
      '513280',
      'pocohuanavghm@gmail.com',
      '897521',
      '2060895246',
      'pocohuanavghm@gmail.com',
      'd78923115',
      'pocohuanhm@gmail.com',
      'Pcsnda'
    ],
    [
      'SOCIEDAD MINERA EL GRAN VALLE BUENOS AIRES S.A.',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      ''
    ],
    [
      'PANCCA CUTIMBO EDWIN DAVID',
      'PERSONA NATURAL SIN NEGOCIO',
      '',
      'Edwin Pancca',
      'Titular',
      '9205689751',
      'edw89@gmail.com',
      'Arrendamiento',
      '',
      '1RA',
      '',
      '',
      '',
      '',
      'FIORELLA',
      'LIZMARDHY',
      '104598',
      'GHYLNL',
      'G554t',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      'edwinpanem@gmail.com',
      '',
      'GThjk'
    ]
  ];

  readonly gridSettings: GridSettings = {
    rowHeaders: true,
    colHeaders: false,
    height: 'auto',
    autoWrapRow: true,
    autoWrapCol: true,
    wordWrap: true,
    stretchH: 'all',
    // Configuración de anchos de columna (extendida para las nuevas columnas)
    colWidths: [
      200, 150, 150, 120, 80, 100, 150, // DATOS DEL CLIENTE
      150, 150, 80, 100, 80, 80, 100, // INFORMACIÓN TRIBUTARIA
      120, 120, // RESPONSABLE DE CONTABILIDAD
      100, 100, 100, 100, 100, 100, 100, 150, 100, 150, // USUARIOS Y CONTRASEÑAS (primeros 10)
      150, 150, 150, 150, 150, 150, 150, 200, 150 // USUARIOS Y CONTRASEÑAS (últimos 9, total 19? Espera, 20: ajustado)
    ],
    // Configuración de los headers anidados (ahora con 3 niveles para replicar subniveles en USUARIOS Y CONTRASEÑAS DE ACCESO)
    nestedHeaders: [
      // Primer nivel - Agrupaciones principales
      [
        { label: 'DATOS DEL CLIENTE', colspan: 7 },
        { label: 'INFORMACIÓN TRIBUTARIA', colspan: 7 },
        { label: 'RESPONSABLE DE CONTABILIDAD', colspan: 2 },
        { label: 'USUARIOS Y CONTRASEÑAS DE ACCESO', colspan: 20 }
      ],
      // Segundo nivel - Sub-agrupaciones (para USUARIOS: clave sol, acceso secundario, etc.)
      [
        { label: '', colspan: 7 }, // Espacio para DATOS DEL CLIENTE
        { label: '', colspan: 7 }, // Espacio para INFORMACIÓN TRIBUTARIA
        { label: '', colspan: 2 }, // Espacio para RESPONSABLE DE CONTABILIDAD
        { label: 'clave sol', colspan: 3 },
        { label: 'acceso secundario 1', colspan: 2 },
        { label: 'acceso secundario 2', colspan: 2 },
        { label: 'detracciones', colspan: 3 },
        { label: 'AFP', colspan: 1 },
        { label: 'EXTRANET MINEM', colspan: 2 },
        { label: 'OSCE', colspan: 2 },
        { label: 'SISDEL', colspan: 5 } // Ajustado para incluir los últimos dos (CORREO INTERNO DE TRABAJO y CONTRASEÑA como parte de SISDEL, ya que el header parece cortado)
      ],
      // Tercer nivel - Headers de columnas individuales
      [
        'APELLIDOS Y NOMBRES Y/O RAZÓN SOCIAL',
        'Tipo Contribuyente',
        'Representante Legal',
        'Contacto de Cooridnación',
        'Vinculo Cargo Contacto de coordinacion',
        'Nro. De Contacto',
        'Correo electrónico',
        'ACTIVIDAD ECONOMICA PRINCIPAL',
        'ACTIVIDAD ECONOMICA SECUNDARIA',
        'TIPO RENTA',
        'REGIMEN TRIBUTARIO',
        'PLANILLA',
        'AFP',
        'FRACCIONAMIENTO',
        'ASISTENTE CONTABLE Y/O AUXILIAR CONTABLE',
        'AUXILIAR CONTABLE',
        'RUC',
        'USUARIO',
        'CLAVE',
        'USUARIO',
        'CLAVE',
        'USUARIO',
        'CLAVE',
        'NRO. CUENTA DE DETRACCIONES',
        'DNI',
        'CLAVE DETRACCIONES',
        'CLAVE AFPNET',
        'USUARIO',
        'CONTRASEÑA',
        'CORREO',
        'CLAVE OSCE',
        'USUARIO',
        'CORREO ELECTRONICO',
        'CONTRASEÑA',
        'CORREO INTERNO DE TRABAJO',
        'CONTRASEÑA'
      ]
    ],
    collapsibleColumns: [
      { row: -3, col: 0, collapsible: true }, // Primer nivel, DATOS DEL CLIENTE
      { row: -3, col: 7, collapsible: true }, // Primer nivel, INFORMACIÓN TRIBUTARIA
      { row: -3, col: 14, collapsible: true }, // Primer nivel, RESPONSABLE DE CONTABILIDAD
      { row: -3, col: 16, collapsible: true }, // Primer nivel, USUARIOS Y CONTRASEÑAS DE ACCESO
      // Subniveles para USUARIOS (segundo nivel)
      { row: -2, col: 16, collapsible: true }, // clave sol
      { row: -2, col: 19, collapsible: true }, // acceso secundario 1
      { row: -2, col: 21, collapsible: true }, // acceso secundario 2
      { row: -2, col: 23, collapsible: true }, // detracciones
      { row: -2, col: 26, collapsible: true }, // AFP
      { row: -2, col: 27, collapsible: true }, // EXTRANET MINEM
      { row: -2, col: 29, collapsible: true }, // OSCE
      { row: -2, col: 31, collapsible: true }  // SISDEL
    ],
    // Configuración adicional para mejorar la visualización
    manualColumnResize: true,
    manualRowResize: true,
    contextMenu: true,
    filters: true,
    dropdownMenu: true,
    // Personalización de celdas de header
    afterGetColHeader: function (col, TH) {
      TH.className = 'htCenter htMiddle';
    },
    // Alineación de celdas
    className: 'htCenter htMiddle',
    // Permitir selección de múltiples celdas
    selectionMode: 'multiple',
    // Configuración de licencia (asegúrate de usar la tuya)
    licenseKey: 'non-commercial-and-evaluation'
  };
}