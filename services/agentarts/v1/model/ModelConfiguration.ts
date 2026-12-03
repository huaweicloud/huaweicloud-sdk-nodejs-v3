

export class ModelConfiguration {
    public name?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): ModelConfiguration {
        this['name'] = name;
        return this;
    }
}