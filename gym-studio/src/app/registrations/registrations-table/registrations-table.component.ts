import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RegistrationsService } from '../../core/registrations-service';
import { RegistrationDetailsComponent } from '../registration-details/registration-details.component';
import { MatDialog } from '@angular/material/dialog';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-registrations-table',
  standalone: true,
  imports: [CommonModule, AgGridAngular],
  templateUrl: './registrations-table.component.html',
  styleUrls: ['./registrations-table.component.css']
})
export class RegistrationsTableComponent {
  registrations: any[] = [];
  rowData: any[] = [];
  constructor(private registrationsService: RegistrationsService, private dialog: MatDialog) { }


  ngOnInit(): void {
    this.rowData = this.registrationsService.getRegistrations();
    console.log(this.rowData);
  }

  columnDefs: ColDef[] = [
    {},
    { field: 'firstName', headerName: 'שם פרטי', filter: true },
    { field: 'lastName', headerName: 'שם משפחה', filter: true },

    { field: 'lesson', headerName: 'שיעור' },
    {
      field: 'paid',
      headerName: 'שולם',
      filter: true,
      valueFormatter: p => p.value ? 'כן' : 'לא'
    },
    {

      headerName: 'פרטים',
      cellRenderer: (params: any) => {
        const button = document.createElement('button');
        button.innerText = 'פרטים';

        button.addEventListener('click', () => {
          params.context.componentParent.openDetails(params.data);
        });

        return button;

      }
    }
  ];

  openDetails(registration: any) {

    this.dialog.open(RegistrationDetailsComponent, {
      width: '400px',
      data: registration
    });

  }
}
