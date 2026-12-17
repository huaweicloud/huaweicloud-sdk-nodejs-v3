import { UpdateResourceGroupTemplateRelationsRequestBody } from './UpdateResourceGroupTemplateRelationsRequestBody';


export class UpdateResourceGroupTemplateRelationsRequest {
    private 'group_id'?: string;
    public body?: UpdateResourceGroupTemplateRelationsRequestBody;
    public constructor(groupId?: string) { 
        this['group_id'] = groupId;
    }
    public withGroupId(groupId: string): UpdateResourceGroupTemplateRelationsRequest {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withBody(body: UpdateResourceGroupTemplateRelationsRequestBody): UpdateResourceGroupTemplateRelationsRequest {
        this['body'] = body;
        return this;
    }
}