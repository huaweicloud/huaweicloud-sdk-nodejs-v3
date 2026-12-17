import { Value } from './Value';


export class RemainingAvailable {
    public value?: Value;
    public timestamp?: string;
    public window?: string;
    public constructor() { 
    }
    public withValue(value: Value): RemainingAvailable {
        this['value'] = value;
        return this;
    }
    public withTimestamp(timestamp: string): RemainingAvailable {
        this['timestamp'] = timestamp;
        return this;
    }
    public withWindow(window: string): RemainingAvailable {
        this['window'] = window;
        return this;
    }
}