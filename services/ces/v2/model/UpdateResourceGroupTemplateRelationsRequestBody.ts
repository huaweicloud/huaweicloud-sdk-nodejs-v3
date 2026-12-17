import { InheritNotification } from './InheritNotification';


export class UpdateResourceGroupTemplateRelationsRequestBody {
    private 'template_ids'?: Array<string>;
    private 'inherit_notification'?: InheritNotification;
    public constructor() { 
    }
    public withTemplateIds(templateIds: Array<string>): UpdateResourceGroupTemplateRelationsRequestBody {
        this['template_ids'] = templateIds;
        return this;
    }
    public set templateIds(templateIds: Array<string>  | undefined) {
        this['template_ids'] = templateIds;
    }
    public get templateIds(): Array<string> | undefined {
        return this['template_ids'];
    }
    public withInheritNotification(inheritNotification: InheritNotification): UpdateResourceGroupTemplateRelationsRequestBody {
        this['inherit_notification'] = inheritNotification;
        return this;
    }
    public set inheritNotification(inheritNotification: InheritNotification  | undefined) {
        this['inherit_notification'] = inheritNotification;
    }
    public get inheritNotification(): InheritNotification | undefined {
        return this['inherit_notification'];
    }
}