import { QuerySkillInstallationEventsReq } from './QuerySkillInstallationEventsReq';


export class ListSkillInstallationEventsRequest {
    private 'X-Language'?: ListSkillInstallationEventsRequestXLanguageEnum | string;
    public body?: QuerySkillInstallationEventsReq;
    public constructor() { 
    }
    public withXLanguage(xLanguage: ListSkillInstallationEventsRequestXLanguageEnum | string): ListSkillInstallationEventsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListSkillInstallationEventsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListSkillInstallationEventsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withBody(body: QuerySkillInstallationEventsReq): ListSkillInstallationEventsRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListSkillInstallationEventsRequestXLanguageEnum {
    EN_US = 'en-us',
    ZH_CN = 'zh-cn'
}
