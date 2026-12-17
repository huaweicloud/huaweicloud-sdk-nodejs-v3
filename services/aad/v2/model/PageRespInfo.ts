

export class PageRespInfo {
    private 'content_type'?: PageRespInfoContentTypeEnum | string;
    public content?: string;
    public constructor() { 
    }
    public withContentType(contentType: PageRespInfoContentTypeEnum | string): PageRespInfo {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: PageRespInfoContentTypeEnum | string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): PageRespInfoContentTypeEnum | string | undefined {
        return this['content_type'];
    }
    public withContent(content: string): PageRespInfo {
        this['content'] = content;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum PageRespInfoContentTypeEnum {
    APPLICATION_JSON = 'application/json',
    TEXT_HTML = 'text/html',
    TEXT_XML = 'text/xml'
}
