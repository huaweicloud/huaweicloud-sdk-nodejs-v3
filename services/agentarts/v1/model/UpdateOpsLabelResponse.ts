import { OpsLabelValueItem } from './OpsLabelValueItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateOpsLabelResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public type?: string;
    public description?: string;
    public enums?: Array<OpsLabelValueItem>;
    public constructor() { 
        super();
    }
    public withId(id: string): UpdateOpsLabelResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateOpsLabelResponse {
        this['name'] = name;
        return this;
    }
    public withType(type: string): UpdateOpsLabelResponse {
        this['type'] = type;
        return this;
    }
    public withDescription(description: string): UpdateOpsLabelResponse {
        this['description'] = description;
        return this;
    }
    public withEnums(enums: Array<OpsLabelValueItem>): UpdateOpsLabelResponse {
        this['enums'] = enums;
        return this;
    }
}