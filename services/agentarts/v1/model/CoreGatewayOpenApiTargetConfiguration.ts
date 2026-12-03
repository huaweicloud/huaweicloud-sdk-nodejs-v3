import { CoreGatewayObsConfiguration } from './CoreGatewayObsConfiguration';


export class CoreGatewayOpenApiTargetConfiguration {
    public payload?: string;
    public obs?: CoreGatewayObsConfiguration;
    public constructor() { 
    }
    public withPayload(payload: string): CoreGatewayOpenApiTargetConfiguration {
        this['payload'] = payload;
        return this;
    }
    public withObs(obs: CoreGatewayObsConfiguration): CoreGatewayOpenApiTargetConfiguration {
        this['obs'] = obs;
        return this;
    }
}