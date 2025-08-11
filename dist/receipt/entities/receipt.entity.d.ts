export interface ReceiptEntity {
    id: string;
    date: string;
    currency: string;
    vendor_name: string;
    receipt_items: {
        item_name: string;
        item_cost: number;
    }[];
    tax: number;
    total: number;
    image_url: string;
}
