import { SyncCoreGatewayTargetsRequestBody } from './SyncCoreGatewayTargetsRequestBody';


export class SyncCoreGatewayTargetsRequest {
    private 'gateway_id'?: string;
    public body?: SyncCoreGatewayTargetsRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): SyncCoreGatewayTargetsRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: SyncCoreGatewayTargetsRequestBody): SyncCoreGatewayTargetsRequest {
        this['body'] = body;
        return this;
    }
}