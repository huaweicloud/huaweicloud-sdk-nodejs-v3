

export class ResourceQuantity {
    public quantity?: number;
    public type?: string;
    public constructor() { 
    }
    public withQuantity(quantity: number): ResourceQuantity {
        this['quantity'] = quantity;
        return this;
    }
    public withType(type: string): ResourceQuantity {
        this['type'] = type;
        return this;
    }
}