import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ClientService } from './client/client.service';
import { ClientController } from './client/client.controller';
import { ClientModule } from './client/client.module';
import { SubscriptionService } from './subscription/subscription.service';
import { SubscriptionController } from './subscription/subscription.controller';
import { SubscriptionModule } from './subscription/subscription.module';
import { ProductsService } from './products/products.service';
import { ProductsController } from './products/products.controller';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [AuthModule, ClientModule, SubscriptionModule, ProductsModule],
  controllers: [AppController, ClientController, SubscriptionController, ProductsController],
  providers: [AppService, ClientService, SubscriptionService, ProductsService],
})
export class AppModule {}
