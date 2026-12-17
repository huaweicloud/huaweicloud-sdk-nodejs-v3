import { BatchUpgradeRequestBody } from './BatchUpgradeRequestBody';


export class BatchUpgradeInstancesRequest {
    private 'X-Language'?: BatchUpgradeInstancesRequestXLanguageEnum | string;
    public body?: BatchUpgradeRequestBody;
    public constructor() { 
    }
    public withXLanguage(xLanguage: BatchUpgradeInstancesRequestXLanguageEnum | string): BatchUpgradeInstancesRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: BatchUpgradeInstancesRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): BatchUpgradeInstancesRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withBody(body: BatchUpgradeRequestBody): BatchUpgradeInstancesRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum BatchUpgradeInstancesRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
