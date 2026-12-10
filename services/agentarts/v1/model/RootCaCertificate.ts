

export class RootCaCertificate {
    public name?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): RootCaCertificate {
        this['name'] = name;
        return this;
    }
}