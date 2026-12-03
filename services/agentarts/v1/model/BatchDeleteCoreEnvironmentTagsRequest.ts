import { BatchDeleteCoreEnvironmentTagsRequestBody } from './BatchDeleteCoreEnvironmentTagsRequestBody';


export class BatchDeleteCoreEnvironmentTagsRequest {
    private 'environment_id'?: string;
    public body?: BatchDeleteCoreEnvironmentTagsRequestBody;
    public constructor(environmentId?: string) { 
        this['environment_id'] = environmentId;
    }
    public withEnvironmentId(environmentId: string): BatchDeleteCoreEnvironmentTagsRequest {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withBody(body: BatchDeleteCoreEnvironmentTagsRequestBody): BatchDeleteCoreEnvironmentTagsRequest {
        this['body'] = body;
        return this;
    }
}