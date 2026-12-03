

export class CoreGatewaySessionConfiguration {
    public enabled?: boolean;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreGatewaySessionConfiguration {
        this['enabled'] = enabled;
        return this;
    }
}