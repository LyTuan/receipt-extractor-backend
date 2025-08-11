import {Injectable, BadRequestException, InternalServerErrorException} from '@nestjs/common';
import {randomUUID} from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import {ExtractReceiptResponseDto} from './dto/extract-receipt-response.dto';
import OpenAI from 'openai';

@Injectable()
export class ReceiptService {
    private receipts: ExtractReceiptResponseDto[] = [];
    private uploadPath = path.join(process.cwd(), 'uploads');
    private openai: OpenAI;

    constructor() {
        if (!fs.existsSync(this.uploadPath)) {
            fs.mkdirSync(this.uploadPath);
        }
        this.openai = new OpenAI({apiKey: process.env.OPENAI_API_KEY});
    }

    async extractReceiptDetails(file: Express.Multer.File): Promise<ExtractReceiptResponseDto> {
        if (!file) throw new BadRequestException('File is required');
        if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
            throw new BadRequestException('Invalid file type. Only jpg, jpeg, png allowed');
        }

        // Save file locally
        const fileName = `${randomUUID()}-${file.originalname}`;
        const filePath = path.join(this.uploadPath, fileName);
        fs.writeFileSync(filePath, file.buffer);

        // Call AI model
        const extracted = await this.callAIModel(filePath);

        if (!extracted || !extracted.vendor_name || !extracted.total) {
            throw new InternalServerErrorException('Invalid AI response');
        }

        const savedReceipt: ExtractReceiptResponseDto = {
            id: randomUUID(),
            date: extracted.date,
            currency: extracted.currency,
            vendor_name: extracted.vendor_name,
            receipt_items: extracted.receipt_items,
            tax: extracted.tax,
            total: extracted.total,
            image_url: `/uploads/${fileName}`,
        };

        this.receipts.push(savedReceipt);
        return savedReceipt;
    }

    private async callAIModel(filePath: string) {
        // In real scenario, you might use OCR (e.g., Tesseract or Google Vision) before sending text to OpenAI
        const prompt = `
          You are given a receipt image.
          Extract JSON with keys:
          date, currency, vendor_name,
          receipt_items (array: { item_name, item_cost }),
          tax, total.
        `;
        if (process.env.MOCK_AI === 'true') {
            return {
                date: '2025-08-11',
                currency: 'USD',
                vendor_name: 'Test Store',
                receipt_items:  [{name: 'Item A', cost: 10.5}],
                tax: 0.20,
                total: 2.70
            };
        }

        // Using GPT-4o-mini with image input
        const response = await this.openai.responses.create({
            model: 'gpt-4.1-mini',
            input: [
                {role: 'system', content: 'You are an expert in OCR and financial receipt parsing.'},
                {
                    role: 'user',
                    content: [
                        {type: 'input_text', text: prompt},
                        // { type: 'input_image', image_url: `file://${filePath}` }
                    ],
                },
            ],
        });

        // ---- FAKE RESPONSE for now (replace with response parsing) ----
        // Parse model response when using real output
        return {
            date: '2025-08-06',
            currency: 'USD',
            vendor_name: 'Example Store',
            receipt_items: [{name: 'Item A', cost: 10.5}],
            tax: 1.5,
            total: 12.0,
        };
    }
}
