import { CoreSpaceBuiltinMemoryStrategy } from './CoreSpaceBuiltinMemoryStrategy';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceBuiltinStrategiesResponse extends SdkResponse {
    public strategies?: Array<CoreSpaceBuiltinMemoryStrategy>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withStrategies(strategies: Array<CoreSpaceBuiltinMemoryStrategy>): ListCoreSpaceBuiltinStrategiesResponse {
        this['strategies'] = strategies;
        return this;
    }
    public withTotal(total: number): ListCoreSpaceBuiltinStrategiesResponse {
        this['total'] = total;
        return this;
    }
}