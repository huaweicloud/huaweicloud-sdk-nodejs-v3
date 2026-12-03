import { OpsLabelValueItem } from './OpsLabelValueItem';


export class CreateOpsLabelRequestBody {
    public name?: string;
    public type?: string;
    public description?: string;
    public enums?: Array<OpsLabelValueItem>;
    public constructor(name?: string, type?: string, enums?: Array<OpsLabelValueItem>) { 
        this['name'] = name;
        this['type'] = type;
        this['enums'] = enums;
    }
    public withName(name: string): CreateOpsLabelRequestBody {
        this['name'] = name;
        return this;
    }
    public withType(type: string): CreateOpsLabelRequestBody {
        this['type'] = type;
        return this;
    }
    public withDescription(description: string): CreateOpsLabelRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnums(enums: Array<OpsLabelValueItem>): CreateOpsLabelRequestBody {
        this['enums'] = enums;
        return this;
    }
}