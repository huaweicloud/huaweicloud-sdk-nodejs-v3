import { CoreModelProxyDetails } from './CoreModelProxyDetails';


export class CodeModelProxyFailedItem {
    private 'custom_model_provider_id'?: string;
    private 'gateway_id'?: string;
    private 'failed_reason'?: string;
    public constructor(customModelProviderId?: string, gatewayId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
        this['gateway_id'] = gatewayId;
    }
    public withCustomModelProviderId(customModelProviderId: string): CodeModelProxyFailedItem {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withGatewayId(gatewayId: string): CodeModelProxyFailedItem {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withFailedReason(failedReason: string): CodeModelProxyFailedItem {
        this['failed_reason'] = failedReason;
        return this;
    }
    public set failedReason(failedReason: string  | undefined) {
        this['failed_reason'] = failedReason;
    }
    public get failedReason(): string | undefined {
        return this['failed_reason'];
    }
}