

export class LinkResp {
    public href?: string;
    public rel?: string;
    public constructor() { 
    }
    public withHref(href: string): LinkResp {
        this['href'] = href;
        return this;
    }
    public withRel(rel: string): LinkResp {
        this['rel'] = rel;
        return this;
    }
}