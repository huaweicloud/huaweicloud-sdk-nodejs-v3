import { BatchCreateCoreBrowserTagsRequestBody } from './BatchCreateCoreBrowserTagsRequestBody';


export class BatchCreateCoreBrowserTagsRequest {
    private 'browser_id'?: string;
    public body?: BatchCreateCoreBrowserTagsRequestBody;
    public constructor(browserId?: string) { 
        this['browser_id'] = browserId;
    }
    public withBrowserId(browserId: string): BatchCreateCoreBrowserTagsRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withBody(body: BatchCreateCoreBrowserTagsRequestBody): BatchCreateCoreBrowserTagsRequest {
        this['body'] = body;
        return this;
    }
}