

export class ListI18nsRequest {
    private 'X-Language'?: ListI18nsRequestXLanguageEnum | string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withXLanguage(xLanguage: ListI18nsRequestXLanguageEnum | string): ListI18nsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListI18nsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListI18nsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withOffset(offset: number): ListI18nsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListI18nsRequest {
        this['limit'] = limit;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListI18nsRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us',
    ES_US = 'es-us',
    PT_BR = 'pt-br'
}
