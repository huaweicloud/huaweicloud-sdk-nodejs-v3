import { CoreRunAuthorizerConfiguration } from './CoreRunAuthorizerConfiguration';
import { CoreRunAuthorizerType } from './CoreRunAuthorizerType';


export class CoreRunIdentityCreateReqBody {
    private 'authorizer_type'?: CoreRunAuthorizerType;
    private 'authorizer_configuration'?: CoreRunAuthorizerConfiguration;
    public constructor(authorizerType?: CoreRunAuthorizerType, authorizerConfiguration?: CoreRunAuthorizerConfiguration) { 
        this['authorizer_type'] = authorizerType;
        this['authorizer_configuration'] = authorizerConfiguration;
    }
    public withAuthorizerType(authorizerType: CoreRunAuthorizerType): CoreRunIdentityCreateReqBody {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: CoreRunAuthorizerType  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): CoreRunAuthorizerType | undefined {
        return this['authorizer_type'];
    }
    public withAuthorizerConfiguration(authorizerConfiguration: CoreRunAuthorizerConfiguration): CoreRunIdentityCreateReqBody {
        this['authorizer_configuration'] = authorizerConfiguration;
        return this;
    }
    public set authorizerConfiguration(authorizerConfiguration: CoreRunAuthorizerConfiguration  | undefined) {
        this['authorizer_configuration'] = authorizerConfiguration;
    }
    public get authorizerConfiguration(): CoreRunAuthorizerConfiguration | undefined {
        return this['authorizer_configuration'];
    }
}