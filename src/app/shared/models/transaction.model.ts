export type TransactionType = 'ACH' | 'WIRE' | 'CARD';

export type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED'

export interface Transaction {
    id: string;
    type: TransactionType,
    status: TransactionStatus,
    amount: number,
    timestamp: Date,
    description: string;
}