import { BatchDeleteCoreBrowserTagsRequestBody } from './BatchDeleteCoreBrowserTagsRequestBody';


export class BatchDeleteCoreBrowserTagsRequest {
    private 'browser_id'?: string;
    public body?: BatchDeleteCoreBrowserTagsRequestBody;
    public constructor(browserId?: string) { 
        this['browser_id'] = browserId;
    }
    public withBrowserId(browserId: string): BatchDeleteCoreBrowserTagsRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withBody(body: BatchDeleteCoreBrowserTagsRequestBody): BatchDeleteCoreBrowserTagsRequest {
        this['body'] = body;
        return this;
    }
}