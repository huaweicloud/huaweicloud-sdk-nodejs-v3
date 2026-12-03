import { OpsCreateSchemaRequest } from './OpsCreateSchemaRequest';
import { OpsTmsTag } from './OpsTmsTag';


export class UpdateOpsDatasetRequestBody {
    public tags?: Array<OpsTmsTag>;
    public schemas?: Array<OpsCreateSchemaRequest>;
    public name?: string;
    public description?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withTags(tags: Array<OpsTmsTag>): UpdateOpsDatasetRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withSchemas(schemas: Array<OpsCreateSchemaRequest>): UpdateOpsDatasetRequestBody {
        this['schemas'] = schemas;
        return this;
    }
    public withName(name: string): UpdateOpsDatasetRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateOpsDatasetRequestBody {
        this['description'] = description;
        return this;
    }
}