import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Config } from './infrastructure/config/config';
import { ValidationPipe } from '@nestjs/common';

function setupSwagger(app: NestExpressApplication, port: number) {
    const swaggerConfig = new DocumentBuilder().build();

    const document = SwaggerModule.createDocument(app, swaggerConfig, {
        operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
        deepScanRoutes: true,
    });

    const swaggerPath = 'swagger';

    SwaggerModule.setup(swaggerPath, app, document, {
        swaggerOptions: {
            persistAuthorization: true, // Keep auth when page refreshes
            tagsSorter: 'alpha',
            operationsSorter: 'alpha',
            docExpansion: 'none', // Don't expand by default
            filter: true, // Enable search
            tryItOutEnabled: true,
            displayRequestDuration: true,
        },
        customSiteTitle: 'Traxx360 API Documentation',
    });

    console.log(`📚 Swagger documentation available at: http://127.0.0.1:${port}/${swaggerPath}`);
}

async function bootstrap() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    const config = app.get(Config);
    setupSwagger(app, config.port);

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
            forbidNonWhitelisted: true,
        }),
    );

    await app.listen(config.port);
}
void bootstrap();
