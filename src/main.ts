import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Log4jsLogger } from '@nestx-log4js/core';
import { AppModule } from './app.module';

const port = 5100
const logger = new Logger('main.ts')

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('uyou ToDo API')
    .setDescription('The uyou ToDo API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('test', app, document);

  app.useLogger(app.get(Log4jsLogger))

  app.enableCors();

  await app.listen(port);
}

bootstrap().then(() => {
  logger.log(`listen in http://localhost:${port}/test`);
});
