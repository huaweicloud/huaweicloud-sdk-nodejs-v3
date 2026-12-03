import { CoreGatewayTagForRequest } from './CoreGatewayTagForRequest';


export class CoreModelProviderTag {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreModelProviderTag {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreModelProviderTag {
        this['value'] = value;
        return this;
    }
}