import { Value } from './Value';


export class ParentRemainingAvailable {
    public value?: Value;
    public timestamp?: string;
    public window?: string;
    public constructor() { 
    }
    public withValue(value: Value): ParentRemainingAvailable {
        this['value'] = value;
        return this;
    }
    public withTimestamp(timestamp: string): ParentRemainingAvailable {
        this['timestamp'] = timestamp;
        return this;
    }
    public withWindow(window: string): ParentRemainingAvailable {
        this['window'] = window;
        return this;
    }
}