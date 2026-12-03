

export class CoreGatewayLogDeliveryConfigurationRequestBody {
    public enabled?: boolean;
    public constructor(enabled?: boolean) { 
        this['enabled'] = enabled;
    }
    public withEnabled(enabled: boolean): CoreGatewayLogDeliveryConfigurationRequestBody {
        this['enabled'] = enabled;
        return this;
    }
}