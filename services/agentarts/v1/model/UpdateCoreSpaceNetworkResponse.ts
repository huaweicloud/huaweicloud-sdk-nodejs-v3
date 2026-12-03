import { CoreSpacePrivateNetworkRequestBody } from './CoreSpacePrivateNetworkRequestBody';
import { CreateCoreSpaceNetworkRequestBody } from './CreateCoreSpaceNetworkRequestBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreSpaceNetworkResponse extends SdkResponse {
    private 'public_access_enable'?: boolean;
    private 'private_access_config'?: CoreSpacePrivateNetworkRequestBody;
    public constructor() { 
        super();
    }
    public withPublicAccessEnable(publicAccessEnable: boolean): UpdateCoreSpaceNetworkResponse {
        this['public_access_enable'] = publicAccessEnable;
        return this;
    }
    public set publicAccessEnable(publicAccessEnable: boolean  | undefined) {
        this['public_access_enable'] = publicAccessEnable;
    }
    public get publicAccessEnable(): boolean | undefined {
        return this['public_access_enable'];
    }
    public withPrivateAccessConfig(privateAccessConfig: CoreSpacePrivateNetworkRequestBody): UpdateCoreSpaceNetworkResponse {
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