

export class FrontPoint {
    public time?: number;
    public value?: string;
    public constructor(time?: number, value?: string) { 
        this['time'] = time;
        this['value'] = value;
    }
    public withTime(time: number): FrontPoint {
        this['time'] = time;
        return this;
    }
    public withValue(value: string): FrontPoint {
        this['value'] = value;
        return this;
    }
}