import { ModelPageResp } from './ModelPageResp';
import { SkillInstallationEventItemVO } from './SkillInstallationEventItemVO';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListSkillInstallationEventsResponse extends SdkResponse {
    public total?: number;
    public items?: Array<SkillInstallationEventItemVO>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListSkillInstallationEventsResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<SkillInstallationEventItemVO>): ListSkillInstallationEventsResponse {
        this['items'] = items;
        return this;
    }
    public withXRequestId(xRequestId: string): ListSkillInstallationEventsResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}