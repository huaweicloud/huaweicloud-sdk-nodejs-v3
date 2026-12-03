import { BatchCreateCoreSpaceTagsRequestBody } from './BatchCreateCoreSpaceTagsRequestBody';


export class BatchCreateCoreSpaceTagsRequest {
    private 'space_id'?: string;
    public body?: BatchCreateCoreSpaceTagsRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): BatchCreateCoreSpaceTagsRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: BatchCreateCoreSpaceTagsRequestBody): BatchCreateCoreSpaceTagsRequest {
        this['body'] = body;
        return this;
    }
}