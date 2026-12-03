

export class ListCoreBrowserTagsRequest {
    private 'browser_id'?: string;
    public constructor(browserId?: string) { 
        this['browser_id'] = browserId;
    }
    public withBrowserId(browserId: string): ListCoreBrowserTagsRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
}