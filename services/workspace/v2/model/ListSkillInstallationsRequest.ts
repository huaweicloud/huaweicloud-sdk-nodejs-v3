import { QuerySkillInstallationsReq } from './QuerySkillInstallationsReq';


export class ListSkillInstallationsRequest {
    private 'X-Language'?: ListSkillInstallationsRequestXLanguageEnum | string;
    public body?: QuerySkillInstallationsReq;
    public constructor() { 
    }
    public withXLanguage(xLanguage: ListSkillInstallationsRequestXLanguageEnum | string): ListSkillInstallationsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListSkillInstallationsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListSkillInstallationsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withBody(body: QuerySkillInstallationsReq): ListSkillInstallationsRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListSkillInstallationsRequestXLanguageEnum {
    EN_US = 'en-us',
    ZH_CN = 'zh-cn'
}
