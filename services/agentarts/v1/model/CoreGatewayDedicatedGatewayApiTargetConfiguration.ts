import { CoreGatewayObsConfiguration } from './CoreGatewayObsConfiguration';
import { CoreGatewayOpenApiTargetConfiguration } from './CoreGatewayOpenApiTargetConfiguration';


export class CoreGatewayDedicatedGatewayApiTargetConfiguration {
    public payload?: string;
    public obs?: CoreGatewayObsConfiguration;
    public constructor() { 
    }
    public withPayload(payload: string): CoreGatewayDedicatedGatewayApiTargetConfiguration {
        this['payload'] = payload;
        return this;
    }
    public withObs(obs: CoreGatewayObsConfiguration): CoreGatewayDedicatedGatewayApiTargetConfiguration {
        this['obs'] = obs;
        return this;
    }
}