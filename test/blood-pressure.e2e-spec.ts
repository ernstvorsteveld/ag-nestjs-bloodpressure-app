import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

describe('BloodPressureController (e2e)', () => {
    let app: INestApplication;
    let mongod: MongoMemoryServer;

    beforeAll(async () => {
        mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        process.env.MONGODB_URI = uri;
    });

    it('/blood-pressure (POST) - should fail if systolic <= diastolic', () => {
        return request(app.getHttpServer())
            .post('/blood-pressure')
            .send({
                systolic: 80,
                diastolic: 90,
                heartRate: 70,
            })
            .expect(400);
    });

    afterAll(async () => {
        await app.close();
        await mongod.stop();
    });

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterEach(async () => {
        await app.close();
    });

    it('/blood-pressure (POST) and (GET)', async () => {
        const bpData = {
            systolic: 120,
            diastolic: 80,
            heartRate: 70,
        };

        // Create a record
        await request(app.getHttpServer())
            .post('/blood-pressure')
            .send(bpData)
            .expect(201)
            .expect((res) => {
                expect(res.body.systolic).toBe(bpData.systolic);
                expect(res.body.diastolic).toBe(bpData.diastolic);
                expect(res.body.heartRate).toBe(bpData.heartRate);
                expect(res.body.timestamp).toBeDefined();
                expect(res.body.id).toBeDefined();
            });

        // Retrieve records
        await request(app.getHttpServer())
            .get('/blood-pressure')
            .expect(200)
            .expect((res) => {
                expect(Array.isArray(res.body)).toBe(true);
                expect(res.body.length).toBeGreaterThan(0);
                const lastRecord = res.body[res.body.length - 1];
                expect(lastRecord.systolic).toBe(bpData.systolic);
            });
    });
});
