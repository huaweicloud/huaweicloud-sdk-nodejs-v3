

export class BatchBindApiKeyRequest {
    private 'key_ids'?: Array<string>;
    public constructor(keyIds?: Array<string>) { 
        this['key_ids'] = keyIds;
    }
    public withKeyIds(keyIds: Array<string>): BatchBindApiKeyRequest {
        this['key_ids'] = keyIds;
        return this;
    }
    public set keyIds(keyIds: Array<string>  | undefined) {
        this['key_ids'] = keyIds;
    }
    public get keyIds(): Array<string> | undefined {
        return this['key_ids'];
    }
}