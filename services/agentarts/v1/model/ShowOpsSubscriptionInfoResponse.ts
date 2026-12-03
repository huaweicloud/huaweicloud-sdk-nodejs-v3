import { SubscribeAomRes } from './SubscribeAomRes';
import { SubscribeApmRes } from './SubscribeApmRes';
import { SubscribeLtsRes } from './SubscribeLtsRes';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsSubscriptionInfoResponse extends SdkResponse {
    private 'subscribe_apm_response'?: SubscribeApmRes;
    private 'subscribe_aom_response'?: SubscribeAomRes;
    private 'subscribe_lts_response'?: SubscribeLtsRes;
    public constructor() { 
        super();
    }
    public withSubscribeApmResponse(subscribeApmResponse: SubscribeApmRes): ShowOpsSubscriptionInfoResponse {
        this['subscribe_apm_response'] = subscribeApmResponse;
        return this;
    }
    public set subscribeApmResponse(subscribeApmResponse: SubscribeApmRes  | undefined) {
        this['subscribe_apm_response'] = subscribeApmResponse;
    }
    public get subscribeApmResponse(): SubscribeApmRes | undefined {
        return this['subscribe_apm_response'];
    }
    public withSubscribeAomResponse(subscribeAomResponse: SubscribeAomRes): ShowOpsSubscriptionInfoResponse {
        this['subscribe_aom_response'] = subscribeAomResponse;
        return this;
    }
    public set subscribeAomResponse(subscribeAomResponse: SubscribeAomRes  | undefined) {
        this['subscribe_aom_response'] = subscribeAomResponse;
    }
    public get subscribeAomResponse(): SubscribeAomRes | undefined {
        return this['subscribe_aom_response'];
    }
    public withSubscribeLtsResponse(subscribeLtsResponse: SubscribeLtsRes): ShowOpsSubscriptionInfoResponse {
        this['subscribe_lts_response'] = subscribeLtsResponse;
        return this;
    }
    public set subscribeLtsResponse(subscribeLtsResponse: SubscribeLtsRes  | undefined) {
        this['subscribe_lts_response'] = subscribeLtsResponse;
    }
    public get subscribeLtsResponse(): SubscribeLtsRes | undefined {
        return this['subscribe_lts_response'];
    }
}