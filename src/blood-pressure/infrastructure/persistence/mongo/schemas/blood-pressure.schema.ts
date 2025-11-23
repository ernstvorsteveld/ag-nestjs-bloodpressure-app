import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BloodPressureDocument = BloodPressureEntity & Document;

@Schema()
export class BloodPressureEntity {
    @Prop({ required: true })
    systolic: number;

    @Prop({ required: true })
    diastolic: number;

    @Prop({ required: true })
    heartRate: number;

    @Prop({ required: true, default: Date.now })
    timestamp: Date;
}

export const BloodPressureSchema = SchemaFactory.createForClass(BloodPressureEntity);
