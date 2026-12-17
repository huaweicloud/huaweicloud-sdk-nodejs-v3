

export class CpuResource {
    public quantity?: number;
    public constructor() { 
    }
    public withQuantity(quantity: number): CpuResource {
        this['quantity'] = quantity;
        return this;
    }
}