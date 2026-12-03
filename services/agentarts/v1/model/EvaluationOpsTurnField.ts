

export class EvaluationOpsTurnField {
    public key?: string;
    public value?: string;
    public constructor() { 
    }
    public withKey(key: string): EvaluationOpsTurnField {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): EvaluationOpsTurnField {
        this['value'] = value;
        return this;
    }
}