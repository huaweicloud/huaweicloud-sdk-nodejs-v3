import { UpdateEnvironmentRequestBody } from './UpdateEnvironmentRequestBody';


export class UpdateCoreEnvironmentRequest {
    private 'environment_id'?: string;
    public body?: UpdateEnvironmentRequestBody;
    public constructor(environmentId?: string) { 
        this['environment_id'] = environmentId;
    }
    public withEnvironmentId(environmentId: string): UpdateCoreEnvironmentRequest {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withBody(body: UpdateEnvironmentRequestBody): UpdateCoreEnvironmentRequest {
        this['body'] = body;
        return this;
    }
}