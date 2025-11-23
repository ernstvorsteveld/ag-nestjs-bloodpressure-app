import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BloodPressure {
  id?: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  timestamp?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class BloodPressureService {
  private apiUrl = 'http://localhost:3000/blood-pressure';

  constructor(private http: HttpClient) { }

  saveRecord(data: BloodPressure): Observable<BloodPressure> {
    return this.http.post<BloodPressure>(this.apiUrl, data);
  }

  getRecords(): Observable<BloodPressure[]> {
    return this.http.get<BloodPressure[]>(this.apiUrl);
  }
}
