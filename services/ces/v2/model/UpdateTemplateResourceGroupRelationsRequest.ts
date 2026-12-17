import { UpdateTemplateResourceGroupRelationsRequestBody } from './UpdateTemplateResourceGroupRelationsRequestBody';


export class UpdateTemplateResourceGroupRelationsRequest {
    private 'template_id'?: string;
    public body?: UpdateTemplateResourceGroupRelationsRequestBody;
    public constructor(templateId?: string) { 
        this['template_id'] = templateId;
    }
    public withTemplateId(templateId: string): UpdateTemplateResourceGroupRelationsRequest {
        this['template_id'] = templateId;
        return this;
    }
    public set templateId(templateId: string  | undefined) {
        this['template_id'] = templateId;
    }
    public get templateId(): string | undefined {
        return this['template_id'];
    }
    public withBody(body: UpdateTemplateResourceGroupRelationsRequestBody): UpdateTemplateResourceGroupRelationsRequest {
        this['body'] = body;
        return this;
    }
}