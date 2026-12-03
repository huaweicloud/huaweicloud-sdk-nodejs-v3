

export class CoreGatewayCloudServiceApiTargetConfiguration {
    public payload?: string;
    public constructor() { 
    }
    public withPayload(payload: string): CoreGatewayCloudServiceApiTargetConfiguration {
        this['payload'] = payload;
        return this;
    }
}