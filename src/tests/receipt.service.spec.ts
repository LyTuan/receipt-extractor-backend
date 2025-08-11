import {Test, TestingModule} from '@nestjs/testing';
import {ReceiptService} from '../receipt/receipt.service';
import {BadRequestException, InternalServerErrorException} from '@nestjs/common';

describe('ReceiptService', () => {
    let service: ReceiptService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [ReceiptService],
        }).compile();

        service = module.get<ReceiptService>(ReceiptService);
    });

    it('should extract details successfully', async () => {
        const file = {mimetype: 'image/jpeg', originalname: 'test.jpg', buffer: Buffer.from('')} as Express.Multer.File;
        const result = await service.extractReceiptDetails(file);
        expect(result).toHaveProperty('vendor_name');
    });

    it('should throw error for wrong file type', async () => {
        const file = {
            mimetype: 'application/pdf',
            originalname: 'test.pdf',
            buffer: Buffer.from('')
        } as Express.Multer.File;
        await expect(service.extractReceiptDetails(file)).rejects.toThrow(BadRequestException);
    });

    it('should throw error for invalid AI response', async () => {
        jest.spyOn(service as any, 'callAIModel').mockResolvedValue({});
        const file = {mimetype: 'image/jpeg', originalname: 'test.jpg', buffer: Buffer.from('')} as Express.Multer.File;
        await expect(service.extractReceiptDetails(file)).rejects.toThrow(InternalServerErrorException);
    });
});
