import { BloodPressure } from '../model/blood-pressure.model';

export interface BloodPressureRepository {
    save(bloodPressure: BloodPressure): Promise<BloodPressure>;
    findAll(): Promise<BloodPressure[]>;
}

export const BloodPressureRepository = Symbol('BloodPressureRepository');
