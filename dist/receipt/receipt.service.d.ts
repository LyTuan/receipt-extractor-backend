/// <reference types="multer" />
import { ExtractReceiptResponseDto } from './dto/extract-receipt-response.dto';
export declare class ReceiptService {
    private receipts;
    private uploadPath;
    private openai;
    constructor();
    extractReceiptDetails(file: Express.Multer.File): Promise<ExtractReceiptResponseDto>;
    private callAIModel;
}
