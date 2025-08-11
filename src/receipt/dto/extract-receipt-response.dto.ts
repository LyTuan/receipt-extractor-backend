import {IsArray, IsNotEmpty, IsNumber, IsString} from 'class-validator';

export class ReceiptItemDto {
    @IsString()
    name!: string;

    @IsNumber()
    cost!: number;
}

export class ExtractReceiptResponseDto {
    @IsString()
    id!: string;

    @IsString()
    date!: string;

    @IsString()
    currency!: string;

    @IsString()
    vendor_name!: string;

    @IsArray()
    receipt_items!: ReceiptItemDto[];

    @IsNumber()
    tax!: number;

    @IsNumber()
    total!: number;

    @IsString()
    image_url!: string;
}
