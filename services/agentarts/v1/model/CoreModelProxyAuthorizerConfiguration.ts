import { CoreGatewayKeyAuthAuthorizerConfiguration } from './CoreGatewayKeyAuthAuthorizerConfiguration';


export class CoreModelProxyAuthorizerConfiguration {
    private 'key_auth'?: CoreGatewayKeyAuthAuthorizerConfiguration;
    public constructor() { 
    }
    public withKeyAuth(keyAuth: CoreGatewayKeyAuthAuthorizerConfiguration): CoreModelProxyAuthorizerConfiguration {
        this['key_auth'] = keyAuth;
        return this;
    }
    public set keyAuth(keyAuth: CoreGatewayKeyAuthAuthorizerConfiguration  | undefined) {
        this['key_auth'] = keyAuth;
    }
    public get keyAuth(): CoreGatewayKeyAuthAuthorizerConfiguration | undefined {
        return this['key_auth'];
    }
}