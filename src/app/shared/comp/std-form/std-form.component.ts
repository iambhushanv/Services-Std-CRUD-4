import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../models/std';
import { SnackBarService } from '../../services/snack-bar.service';
import { StdDashComponent } from '../std-dash/std-dash.component';
import { StdDashService } from '../../services/std-dash.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {
  isInEditMode : boolean = false
  @ViewChild('stdForm') stdForm !: NgForm
  editObj !: Istd
  constructor(
    private _snackBar : SnackBarService,
    private _stdService : StdDashService
  ) { }

  ngOnInit(): void {
    this.patchForm()
  }

  onAdd(){
    if(this.stdForm.valid){
      let newStd : Istd = {...this.stdForm.value, stdId: Date.now().toString()}
      this._stdService.onAdd(newStd)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          this.stdForm.reset()
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)

        }
      }) 
      
    }
  }

  patchForm(){
    this._stdService.getedti$
    .subscribe(data => {
      this.editObj = data
      this.stdForm.form.patchValue(this.editObj)
      this.isInEditMode = true
    })
  }

  onUpdate(){
    if(this.stdForm.valid){
      let updatedstd : Istd = {...this.stdForm.value, stdId : this.editObj.stdId}
      this._stdService.onUpdate(updatedstd)
      .subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg)
          this.stdForm.reset()
          this.isInEditMode = false
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)

        }
      })

    }
  }



}