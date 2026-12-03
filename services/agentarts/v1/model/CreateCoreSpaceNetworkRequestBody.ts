import { CoreSpacePrivateNetworkRequestBody } from './CoreSpacePrivateNetworkRequestBody';


export class CreateCoreSpaceNetworkRequestBody {
    private 'public_access_enable'?: boolean;
    private 'private_access_config'?: CoreSpacePrivateNetworkRequestBody;
    public constructor() { 
    }
    public withPublicAccessEnable(publicAccessEnable: boolean): CreateCoreSpaceNetworkRequestBody {
        this['public_access_enable'] = publicAccessEnable;
        return this;
    }
    public set publicAccessEnable(publicAccessEnable: boolean  | undefined) {
        this['public_access_enable'] = publicAccessEnable;
    }
    public get publicAccessEnable(): boolean | undefined {
        return this['public_access_enable'];
    }
    public withPrivateAccessConfig(privateAccessConfig: CoreSpacePrivateNetworkRequestBody): CreateCoreSpaceNetworkRequestBody {
        this['private_access_config'] = privateAccessConfig;
        return this;
    }
    public set privateAccessConfig(privateAccessConfig: CoreSpacePrivateNetworkRequestBody  | undefined) {
        this['private_access_config'] = privateAccessConfig;
    }
    public get privateAccessConfig(): CoreSpacePrivateNetworkRequestBody | undefined {
        return this['private_access_config'];
    }
}