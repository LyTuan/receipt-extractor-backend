"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const receipt_service_1 = require("../receipt/receipt.service");
const common_1 = require("@nestjs/common");
describe('ReceiptService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [receipt_service_1.ReceiptService],
        }).compile();
        service = module.get(receipt_service_1.ReceiptService);
    });
    it('should extract details successfully', async () => {
        const file = { mimetype: 'image/jpeg', originalname: 'test.jpg', buffer: Buffer.from('') };
        const result = await service.extractReceiptDetails(file);
        expect(result).toHaveProperty('vendor_name');
    });
    it('should throw error for wrong file type', async () => {
        const file = {
            mimetype: 'application/pdf',
            originalname: 'test.pdf',
            buffer: Buffer.from('')
        };
        await expect(service.extractReceiptDetails(file)).rejects.toThrow(common_1.BadRequestException);
    });
    it('should throw error for invalid AI response', async () => {
        jest.spyOn(service, 'callAIModel').mockResolvedValue({});
        const file = { mimetype: 'image/jpeg', originalname: 'test.jpg', buffer: Buffer.from('') };
        await expect(service.extractReceiptDetails(file)).rejects.toThrow(common_1.InternalServerErrorException);
    });
});
//# sourceMappingURL=receipt.service.spec.js.map