

export class ShowCoreSpaceApiKeyResponseBody {
    public id?: string;
    private 'masked_key'?: string;
    public constructor(id?: string, maskedKey?: string) { 
        this['id'] = id;
        this['masked_key'] = maskedKey;
    }
    public withId(id: string): ShowCoreSpaceApiKeyResponseBody {
        this['id'] = id;
        return this;
    }
    public withMaskedKey(maskedKey: string): ShowCoreSpaceApiKeyResponseBody {
        this['masked_key'] = maskedKey;
        return this;
    }
    public set maskedKey(maskedKey: string  | undefined) {
        this['masked_key'] = maskedKey;
    }
    public get maskedKey(): string | undefined {
        return this['masked_key'];
    }
}