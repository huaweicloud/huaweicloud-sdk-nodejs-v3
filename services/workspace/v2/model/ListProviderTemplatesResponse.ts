import { ProviderTemplateInfo } from './ProviderTemplateInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListProviderTemplatesResponse extends SdkResponse {
    public total?: number;
    public templates?: Array<ProviderTemplateInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListProviderTemplatesResponse {
        this['total'] = total;
        return this;
    }
    public withTemplates(templates: Array<ProviderTemplateInfo>): ListProviderTemplatesResponse {
        this['templates'] = templates;
        return this;
    }
}