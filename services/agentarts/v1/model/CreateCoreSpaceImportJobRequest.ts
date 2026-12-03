import { CreateCoreSpaceImportJobRequestBody } from './CreateCoreSpaceImportJobRequestBody';


export class CreateCoreSpaceImportJobRequest {
    private 'space_id'?: string;
    public body?: CreateCoreSpaceImportJobRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): CreateCoreSpaceImportJobRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: CreateCoreSpaceImportJobRequestBody): CreateCoreSpaceImportJobRequest {
        this['body'] = body;
        return this;
    }
}