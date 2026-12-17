
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListI18nsResponse extends SdkResponse {
    public i18ns?: { [key: string]: object; };
    public count?: number;
    public constructor() { 
        super();
    }
    public withI18ns(i18ns: { [key: string]: object; }): ListI18nsResponse {
        this['i18ns'] = i18ns;
        return this;
    }
    public withCount(count: number): ListI18nsResponse {
        this['count'] = count;
        return this;
    }
}