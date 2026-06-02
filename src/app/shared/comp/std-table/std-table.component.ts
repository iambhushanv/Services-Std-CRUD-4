import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { StdDashService } from '../../services/std-dash.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
  getstdArr !: Array<Istd>

  constructor(
    private _stdService : StdDashService,
    private _snackbar : SnackBarService,
    private _matdialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.fetchstd()
  }

 fetchstd(){
   this._stdService.fetchstd()
  .subscribe({
     next : data => {
      this.getstdArr = data
     },
     error : err => {
      console.log(err);
      
     }
  })
 }

 trackByFun(index: number, std: Istd){
  return std.stdId
 }

 onEdit(obj: Istd){
  this._stdService.emitedit(obj)
 }

 onRemove(id: string){

  let config = new MatDialogConfig()
  config.width = '350px'
  config.disableClose = true
  config.data = `Are you sure, you want to remove the student with id ${id}`
  let matdialog = this._matdialog.open(GetConfirmComponent, config)
  matdialog.afterClosed().subscribe(confirm => {
    if(confirm){
      this._stdService.onRemove(id)
      .subscribe({
        next : res => {
          this._snackbar.openSnackBar(res.msg)
        },
        error : err => {
          this._snackbar.openSnackBar(err.msg)

        }
      })
    }
  })
  
 }
}
