
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceApiKeyResponse extends SdkResponse {
    public id?: string;
    private 'api_key'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateCoreSpaceApiKeyResponse {
        this['id'] = id;
        return this;
    }
    public withApiKey(apiKey: string): CreateCoreSpaceApiKeyResponse {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: string  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): string | undefined {
        return this['api_key'];
    }
}