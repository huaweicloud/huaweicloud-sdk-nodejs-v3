

export class Osvo {
    public name?: string;
    public constructor() { 
    }
    public withName(name: string): Osvo {
        this['name'] = name;
        return this;
    }
}