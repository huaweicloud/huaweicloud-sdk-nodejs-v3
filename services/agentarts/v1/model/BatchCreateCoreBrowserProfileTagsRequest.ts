import { BatchCreateCoreBrowserProfileTagsRequestBody } from './BatchCreateCoreBrowserProfileTagsRequestBody';


export class BatchCreateCoreBrowserProfileTagsRequest {
    private 'profile_id'?: string;
    public body?: BatchCreateCoreBrowserProfileTagsRequestBody;
    public constructor(profileId?: string) { 
        this['profile_id'] = profileId;
    }
    public withProfileId(profileId: string): BatchCreateCoreBrowserProfileTagsRequest {
        this['profile_id'] = profileId;
        return this;
    }
    public set profileId(profileId: string  | undefined) {
        this['profile_id'] = profileId;
    }
    public get profileId(): string | undefined {
        return this['profile_id'];
    }
    public withBody(body: BatchCreateCoreBrowserProfileTagsRequestBody): BatchCreateCoreBrowserProfileTagsRequest {
        this['body'] = body;
        return this;
    }
}