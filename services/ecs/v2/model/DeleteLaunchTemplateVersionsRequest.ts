

export class DeleteLaunchTemplateVersionsRequest {
    private 'template_version_id'?: string;
    public constructor(templateVersionId?: string) { 
        this['template_version_id'] = templateVersionId;
    }
    public withTemplateVersionId(templateVersionId: string): DeleteLaunchTemplateVersionsRequest {
        this['template_version_id'] = templateVersionId;
        return this;
    }
    public set templateVersionId(templateVersionId: string  | undefined) {
        this['template_version_id'] = templateVersionId;
    }
    public get templateVersionId(): string | undefined {
        return this['template_version_id'];
    }
}