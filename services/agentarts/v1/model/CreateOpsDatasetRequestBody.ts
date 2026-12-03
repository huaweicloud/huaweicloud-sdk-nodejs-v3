import { CreateOpsSchemaRequest } from './CreateOpsSchemaRequest';
import { OpsTmsTag } from './OpsTmsTag';


export class CreateOpsDatasetRequestBody {
    public name?: string;
    public description?: string;
    public schemas?: Array<CreateOpsSchemaRequest>;
    private 'use_default_schema'?: boolean;
    public tags?: Array<OpsTmsTag>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateOpsDatasetRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsDatasetRequestBody {
        this['description'] = description;
        return this;
    }
    public withSchemas(schemas: Array<CreateOpsSchemaRequest>): CreateOpsDatasetRequestBody {
        this['schemas'] = schemas;
        return this;
    }
    public withUseDefaultSchema(useDefaultSchema: boolean): CreateOpsDatasetRequestBody {
        this['use_default_schema'] = useDefaultSchema;
        return this;
    }
    public set useDefaultSchema(useDefaultSchema: boolean  | undefined) {
        this['use_default_schema'] = useDefaultSchema;
    }
    public get useDefaultSchema(): boolean | undefined {
        return this['use_default_schema'];
    }
    public withTags(tags: Array<OpsTmsTag>): CreateOpsDatasetRequestBody {
        this['tags'] = tags;
        return this;
    }
}