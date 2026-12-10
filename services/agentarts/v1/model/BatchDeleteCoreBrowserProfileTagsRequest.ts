import { BatchDeleteCoreBrowserProfileTagsRequestBody } from './BatchDeleteCoreBrowserProfileTagsRequestBody';


export class BatchDeleteCoreBrowserProfileTagsRequest {
    private 'profile_id'?: string;
    public body?: BatchDeleteCoreBrowserProfileTagsRequestBody;
    public constructor(profileId?: string) { 
        this['profile_id'] = profileId;
    }
    public withProfileId(profileId: string): BatchDeleteCoreBrowserProfileTagsRequest {
        this['profile_id'] = profileId;
        return this;
    }
    public set profileId(profileId: string  | undefined) {
        this['profile_id'] = profileId;
    }
    public get profileId(): string | undefined {
        return this['profile_id'];
    }
    public withBody(body: BatchDeleteCoreBrowserProfileTagsRequestBody): BatchDeleteCoreBrowserProfileTagsRequest {
        this['body'] = body;
        return this;
    }
}