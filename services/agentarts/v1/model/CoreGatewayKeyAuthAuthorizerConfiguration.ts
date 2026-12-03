import { CoreGatewayApiKeyConfiguration } from './CoreGatewayApiKeyConfiguration';


export class CoreGatewayKeyAuthAuthorizerConfiguration {
    private 'api_keys'?: Array<CoreGatewayApiKeyConfiguration>;
    public constructor(apiKeys?: Array<CoreGatewayApiKeyConfiguration>) { 
        this['api_keys'] = apiKeys;
    }
    public withApiKeys(apiKeys: Array<CoreGatewayApiKeyConfiguration>): CoreGatewayKeyAuthAuthorizerConfiguration {
        this['api_keys'] = apiKeys;
        return this;
    }
    public set apiKeys(apiKeys: Array<CoreGatewayApiKeyConfiguration>  | undefined) {
        this['api_keys'] = apiKeys;
    }
    public get apiKeys(): Array<CoreGatewayApiKeyConfiguration> | undefined {
        return this['api_keys'];
    }
}