

export class MemoryResource {
    public quantity?: number;
    public unit?: string;
    public constructor() { 
    }
    public withQuantity(quantity: number): MemoryResource {
        this['quantity'] = quantity;
        return this;
    }
    public withUnit(unit: string): MemoryResource {
        this['unit'] = unit;
        return this;
    }
}