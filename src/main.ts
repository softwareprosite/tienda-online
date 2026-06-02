import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configurar prefijo global de API
  app.setGlobalPrefix('api');

  // Pipe de validacion global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Configuracion de Swagger
  const config = new DocumentBuilder()
    .setTitle('Tienda Online API')
    .setDescription('API REST para gestionar una tienda online con clientes, productos, categorias y ordenes')
    .setVersion('1.0')
    .addTag('Clientes', 'Gestion de clientes')
    .addTag('Categorias', 'Gestion de categorias de productos')
    .addTag('Productos', 'Gestion de productos')
    .addTag('Ordenes', 'Gestion de ordenes de compra')
    .addTag('Orden-Producto', 'Gestion de productos en ordenes')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Configurar Scalar como UI de documentacion
  app.use(
    '/docs',
    apiReference({
      content: document,
      pageTitle: 'Tienda Online API - Documentacion',
    }),
  );

  // Tambien exponer el JSON de OpenAPI
  app.use('/docs-json', (req, res) => {
    res.json(document);
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Aplicacion corriendo en: http://localhost:${port}/api`);
  console.log(`Documentacion Scalar: http://localhost:${port}/docs`);
}
bootstrap();
