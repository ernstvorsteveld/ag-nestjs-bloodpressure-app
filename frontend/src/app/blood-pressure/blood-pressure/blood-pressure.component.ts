import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { BloodPressure, BloodPressureService } from '../blood-pressure.service';

@Component({
  selector: 'app-blood-pressure',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './blood-pressure.component.html',
  styleUrl: './blood-pressure.component.scss'
})
export class BloodPressureComponent implements OnInit {
  bpForm: FormGroup;
  readings: BloodPressure[] = [];
  displayedColumns: string[] = ['timestamp', 'systolic', 'diastolic', 'heartRate'];

  constructor(
    private fb: FormBuilder,
    private bpService: BloodPressureService
  ) {
    this.bpForm = this.fb.group({
      systolic: ['', [Validators.required, Validators.min(0)]],
      diastolic: ['', [Validators.required, Validators.min(0)]],
      heartRate: ['', [Validators.required, Validators.min(0), Validators.max(229)]]
    }, { validators: this.systolicGreaterThanDiastolicValidator });
  }

  systolicGreaterThanDiastolicValidator(group: FormGroup): any {
    const systolic = group.get('systolic')?.value;
    const diastolic = group.get('diastolic')?.value;
    return systolic && diastolic && systolic <= diastolic ? { systolicNotGreaterThanDiastolic: true } : null;
  }

  ngOnInit(): void {
    this.loadReadings();
  }

  loadReadings(): void {
    this.bpService.getRecords().subscribe(data => {
      this.readings = data;
    });
  }

  onSubmit(): void {
    if (this.bpForm.valid) {
      this.bpService.saveRecord(this.bpForm.value).subscribe(() => {
        this.loadReadings();
        this.bpForm.reset();
      });
    }
  }
}
