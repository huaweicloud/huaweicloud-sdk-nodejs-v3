

export class SimpleTopNDimItem {
    public dim?: { [key: string]: string; };
    public value?: number;
    public constructor() { 
    }
    public withDim(dim: { [key: string]: string; }): SimpleTopNDimItem {
        this['dim'] = dim;
        return this;
    }
    public withValue(value: number): SimpleTopNDimItem {
        this['value'] = value;
        return this;
    }
}