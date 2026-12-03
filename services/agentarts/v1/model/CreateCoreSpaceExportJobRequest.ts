import { CreateCoreSpaceExportJobRequestBody } from './CreateCoreSpaceExportJobRequestBody';


export class CreateCoreSpaceExportJobRequest {
    private 'space_id'?: string;
    public body?: CreateCoreSpaceExportJobRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): CreateCoreSpaceExportJobRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: CreateCoreSpaceExportJobRequestBody): CreateCoreSpaceExportJobRequest {
        this['body'] = body;
        return this;
    }
}