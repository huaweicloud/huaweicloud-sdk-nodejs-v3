import { ListBindingGeip } from './ListBindingGeip';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UnbindGlobalEipsResponse extends SdkResponse {
    private 'request_id'?: string;
    private 'global_eips'?: Array<ListBindingGeip>;
    public constructor() { 
        super();
    }
    public withRequestId(requestId: string): UnbindGlobalEipsResponse {
        this['request_id'] = requestId;
        return this;
    }
    public set requestId(requestId: string  | undefined) {
        this['request_id'] = requestId;
    }
    public get requestId(): string | undefined {
        return this['request_id'];
    }
    public withGlobalEips(globalEips: Array<ListBindingGeip>): UnbindGlobalEipsResponse {
        this['global_eips'] = globalEips;
        return this;
    }
    public set globalEips(globalEips: Array<ListBindingGeip>  | undefined) {
        this['global_eips'] = globalEips;
    }
    public get globalEips(): Array<ListBindingGeip> | undefined {
        return this['global_eips'];
    }
}