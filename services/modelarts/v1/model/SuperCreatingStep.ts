

export class SuperCreatingStep {
    public step?: number;
    public type?: string;
    public constructor(step?: number, type?: string) { 
        this['step'] = step;
        this['type'] = type;
    }
    public withStep(step: number): SuperCreatingStep {
        this['step'] = step;
        return this;
    }
    public withType(type: string): SuperCreatingStep {
        this['type'] = type;
        return this;
    }
}