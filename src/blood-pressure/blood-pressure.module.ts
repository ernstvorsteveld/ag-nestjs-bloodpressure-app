import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BloodPressureService } from './application/blood-pressure.service';
import { BloodPressureRepository } from './domain/ports/blood-pressure.repository';
import { BloodPressureMongoRepository } from './infrastructure/persistence/mongo/blood-pressure.mongo-repository';
import {
    BloodPressureEntity,
    BloodPressureSchema,
} from './infrastructure/persistence/mongo/schemas/blood-pressure.schema';
import { BloodPressureController } from './infrastructure/web/blood-pressure.controller';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: BloodPressureEntity.name, schema: BloodPressureSchema },
        ]),
    ],
    controllers: [BloodPressureController],
    providers: [
        BloodPressureService,
        {
            provide: BloodPressureRepository,
            useClass: BloodPressureMongoRepository,
        },
    ],
})
export class BloodPressureModule { }
