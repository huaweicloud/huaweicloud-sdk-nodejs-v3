import { CoreGatewayLogDeliveryConfigurationRequestBody } from './CoreGatewayLogDeliveryConfigurationRequestBody';
import { CoreGatewayTagForRequest } from './CoreGatewayTagForRequest';
import { CoreGatewayUpdateProtocolConfiguration } from './CoreGatewayUpdateProtocolConfiguration';


export class UpdateCoreGatewayRequestBody {
    public description?: string;
    private 'protocol_configuration'?: CoreGatewayUpdateProtocolConfiguration;
    private 'log_delivery_configuration'?: CoreGatewayLogDeliveryConfigurationRequestBody;
    public tags?: Array<CoreGatewayTagForRequest>;
    public constructor() { 
    }
    public withDescription(description: string): UpdateCoreGatewayRequestBody {
        this['description'] = description;
        return this;
    }
    public withProtocolConfiguration(protocolConfiguration: CoreGatewayUpdateProtocolConfiguration): UpdateCoreGatewayRequestBody {
        this['protocol_configuration'] = protocolConfiguration;
        return this;
    }
    public set protocolConfiguration(protocolConfiguration: CoreGatewayUpdateProtocolConfiguration  | undefined) {
        this['protocol_configuration'] = protocolConfiguration;
    }
    public get protocolConfiguration(): CoreGatewayUpdateProtocolConfiguration | undefined {
        return this['protocol_configuration'];
    }
    public withLogDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfigurationRequestBody): UpdateCoreGatewayRequestBody {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
        return this;
    }
    public set logDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfigurationRequestBody  | undefined) {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
    }
    public get logDeliveryConfiguration(): CoreGatewayLogDeliveryConfigurationRequestBody | undefined {
        return this['log_delivery_configuration'];
    }
    public withTags(tags: Array<CoreGatewayTagForRequest>): UpdateCoreGatewayRequestBody {
        this['tags'] = tags;
        return this;
    }
}