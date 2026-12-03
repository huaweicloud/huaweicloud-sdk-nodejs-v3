import { UpdateCoreBrowserRequestBody } from './UpdateCoreBrowserRequestBody';


export class UpdateCoreBrowserRequest {
    private 'browser_id'?: string;
    public body?: UpdateCoreBrowserRequestBody;
    public constructor(browserId?: string) { 
        this['browser_id'] = browserId;
    }
    public withBrowserId(browserId: string): UpdateCoreBrowserRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withBody(body: UpdateCoreBrowserRequestBody): UpdateCoreBrowserRequest {
        this['body'] = body;
        return this;
    }
}