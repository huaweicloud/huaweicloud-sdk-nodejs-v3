import { BatchDeleteCoreSpaceTagsRequestBody } from './BatchDeleteCoreSpaceTagsRequestBody';


export class BatchDeleteCoreSpaceTagsRequest {
    private 'space_id'?: string;
    public body?: BatchDeleteCoreSpaceTagsRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): BatchDeleteCoreSpaceTagsRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: BatchDeleteCoreSpaceTagsRequestBody): BatchDeleteCoreSpaceTagsRequest {
        this['body'] = body;
        return this;
    }
}