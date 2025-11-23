export class BloodPressure {
    constructor(
        public readonly systolic: number,
        public readonly diastolic: number,
        public readonly heartRate: number,
        public readonly timestamp: Date,
        public readonly id?: string,
    ) { }
}
