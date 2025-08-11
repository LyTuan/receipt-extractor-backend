import {Controller, Post, UploadedFile, UseInterceptors} from '@nestjs/common';
import {FileInterceptor} from '@nestjs/platform-express';
import {ReceiptService} from './receipt.service';

@Controller('')
export class ReceiptController {
    constructor(private readonly receiptService: ReceiptService) {
    }

    @Post('extract-receipt-details')
    @UseInterceptors(FileInterceptor('file'))
    async extractReceipt(@UploadedFile() file: Express.Multer.File) {
        console.log('aaaaaaa')
        return this.receiptService.extractReceiptDetails(file);
    }
}
