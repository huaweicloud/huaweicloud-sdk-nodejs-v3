import { CoreRunCustomJWTAuthorizerConfiguration } from './CoreRunCustomJWTAuthorizerConfiguration';
import { CoreRunKeyAuthAuthorizerConfiguration } from './CoreRunKeyAuthAuthorizerConfiguration';


export class CoreRunAuthorizerConfiguration {
    private 'custom_jwt'?: CoreRunCustomJWTAuthorizerConfiguration;
    private 'key_auth'?: CoreRunKeyAuthAuthorizerConfiguration;
    public constructor() { 
    }
    public withCustomJwt(customJwt: CoreRunCustomJWTAuthorizerConfiguration): CoreRunAuthorizerConfiguration {
        this['custom_jwt'] = customJwt;
        return this;
    }
    public set customJwt(customJwt: CoreRunCustomJWTAuthorizerConfiguration  | undefined) {
        this['custom_jwt'] = customJwt;
    }
    public get customJwt(): CoreRunCustomJWTAuthorizerConfiguration | undefined {
        return this['custom_jwt'];
    }
    public withKeyAuth(keyAuth: CoreRunKeyAuthAuthorizerConfiguration): CoreRunAuthorizerConfiguration {
        this['key_auth'] = keyAuth;
        return this;
    }
    public set keyAuth(keyAuth: CoreRunKeyAuthAuthorizerConfiguration  | undefined) {
        this['key_auth'] = keyAuth;
    }
    public get keyAuth(): CoreRunKeyAuthAuthorizerConfiguration | undefined {
        return this['key_auth'];
    }
}