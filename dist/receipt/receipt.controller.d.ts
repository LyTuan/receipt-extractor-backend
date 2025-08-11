/// <reference types="multer" />
import { ReceiptService } from './receipt.service';
export declare class ReceiptController {
    private readonly receiptService;
    constructor(receiptService: ReceiptService);
    extractReceipt(file: Express.Multer.File): Promise<import("./dto/extract-receipt-response.dto").ExtractReceiptResponseDto>;
}
