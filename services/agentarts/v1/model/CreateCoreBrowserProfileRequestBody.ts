import { CoreToolsTag } from './CoreToolsTag';


export class CreateCoreBrowserProfileRequestBody {
    public name?: string;
    public description?: string;
    public tags?: Array<CoreToolsTag>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateCoreBrowserProfileRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreBrowserProfileRequestBody {
        this['description'] = description;
        return this;
    }
    public withTags(tags: Array<CoreToolsTag>): CreateCoreBrowserProfileRequestBody {
        this['tags'] = tags;
        return this;
    }
}