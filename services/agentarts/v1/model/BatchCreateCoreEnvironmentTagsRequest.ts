import { BatchCreateCoreEnvironmentTagsRequestBody } from './BatchCreateCoreEnvironmentTagsRequestBody';


export class BatchCreateCoreEnvironmentTagsRequest {
    private 'environment_id'?: string;
    public body?: BatchCreateCoreEnvironmentTagsRequestBody;
    public constructor(environmentId?: string) { 
        this['environment_id'] = environmentId;
    }
    public withEnvironmentId(environmentId: string): BatchCreateCoreEnvironmentTagsRequest {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withBody(body: BatchCreateCoreEnvironmentTagsRequestBody): BatchCreateCoreEnvironmentTagsRequest {
        this['body'] = body;
        return this;
    }
}