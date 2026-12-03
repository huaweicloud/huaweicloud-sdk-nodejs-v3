import { ModelPageResp } from './ModelPageResp';
import { SkillInstallationItemVO } from './SkillInstallationItemVO';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListSkillInstallationsResponse extends SdkResponse {
    public total?: number;
    public items?: Array<SkillInstallationItemVO>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListSkillInstallationsResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<SkillInstallationItemVO>): ListSkillInstallationsResponse {
        this['items'] = items;
        return this;
    }
    public withXRequestId(xRequestId: string): ListSkillInstallationsResponse {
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