import { CoreGatewayCustomJWTAuthorizerConfiguration } from './CoreGatewayCustomJWTAuthorizerConfiguration';
import { CoreGatewayKeyAuthAuthorizerConfiguration } from './CoreGatewayKeyAuthAuthorizerConfiguration';


export class CoreGatewayAuthorizerConfiguration {
    private 'custom_jwt_authorizer'?: CoreGatewayCustomJWTAuthorizerConfiguration;
    private 'key_auth'?: CoreGatewayKeyAuthAuthorizerConfiguration;
    public constructor() { 
    }
    public withCustomJwtAuthorizer(customJwtAuthorizer: CoreGatewayCustomJWTAuthorizerConfiguration): CoreGatewayAuthorizerConfiguration {
        this['custom_jwt_authorizer'] = customJwtAuthorizer;
        return this;
    }
    public set customJwtAuthorizer(customJwtAuthorizer: CoreGatewayCustomJWTAuthorizerConfiguration  | undefined) {
        this['custom_jwt_authorizer'] = customJwtAuthorizer;
    }
    public get customJwtAuthorizer(): CoreGatewayCustomJWTAuthorizerConfiguration | undefined {
        return this['custom_jwt_authorizer'];
    }
    public withKeyAuth(keyAuth: CoreGatewayKeyAuthAuthorizerConfiguration): CoreGatewayAuthorizerConfiguration {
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