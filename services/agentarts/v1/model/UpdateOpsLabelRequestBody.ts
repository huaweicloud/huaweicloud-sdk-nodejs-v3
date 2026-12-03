import { OpsLabelValueItem } from './OpsLabelValueItem';


export class UpdateOpsLabelRequestBody {
    public name?: string;
    public description?: string;
    public enums?: Array<OpsLabelValueItem>;
    public constructor() { 
    }
    public withName(name: string): UpdateOpsLabelRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateOpsLabelRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnums(enums: Array<OpsLabelValueItem>): UpdateOpsLabelRequestBody {
        this['enums'] = enums;
        return this;
    }
}