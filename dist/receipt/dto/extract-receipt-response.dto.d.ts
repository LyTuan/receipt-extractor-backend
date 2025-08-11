export declare class ReceiptItemDto {
    name: string;
    cost: number;
}
export declare class ExtractReceiptResponseDto {
    id: string;
    date: string;
    currency: string;
    vendor_name: string;
    receipt_items: ReceiptItemDto[];
    tax: number;
    total: number;
    image_url: string;
}
