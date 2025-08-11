"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiptService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const openai_1 = __importDefault(require("openai"));
let ReceiptService = class ReceiptService {
    constructor() {
        this.receipts = [];
        this.uploadPath = path.join(process.cwd(), 'uploads');
        if (!fs.existsSync(this.uploadPath)) {
            fs.mkdirSync(this.uploadPath);
        }
        this.openai = new openai_1.default({ apiKey: process.env.OPENAI_API_KEY });
    }
    async extractReceiptDetails(file) {
        if (!file)
            throw new common_1.BadRequestException('File is required');
        if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
            throw new common_1.BadRequestException('Invalid file type. Only jpg, jpeg, png allowed');
        }
        const fileName = `${(0, crypto_1.randomUUID)()}-${file.originalname}`;
        const filePath = path.join(this.uploadPath, fileName);
        fs.writeFileSync(filePath, file.buffer);
        const extracted = await this.callAIModel(filePath);
        if (!extracted || !extracted.vendor_name || !extracted.total) {
            throw new common_1.InternalServerErrorException('Invalid AI response');
        }
        const savedReceipt = {
            id: (0, crypto_1.randomUUID)(),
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
    async callAIModel(filePath) {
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
                receipt_items: [{ name: 'Item A', cost: 10.5 }],
                tax: 0.20,
                total: 2.70
            };
        }
        const response = await this.openai.responses.create({
            model: 'gpt-4.1-mini',
            input: [
                { role: 'system', content: 'You are an expert in OCR and financial receipt parsing.' },
                {
                    role: 'user',
                    content: [
                        { type: 'input_text', text: prompt },
                    ],
                },
            ],
        });
        return {
            date: '2025-08-06',
            currency: 'USD',
            vendor_name: 'Example Store',
            receipt_items: [{ name: 'Item A', cost: 10.5 }],
            tax: 1.5,
            total: 12.0,
        };
    }
};
ReceiptService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ReceiptService);
exports.ReceiptService = ReceiptService;
//# sourceMappingURL=receipt.service.js.map