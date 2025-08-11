import {Module} from '@nestjs/common';
import {ReceiptService} from './receipt.service';
import {ReceiptController} from './receipt.controller';
import {HttpModule} from '@nestjs/axios';

@Module({
    imports: [HttpModule],
    controllers: [ReceiptController],
    providers: [ReceiptService],
})
export class ReceiptModule {
}
