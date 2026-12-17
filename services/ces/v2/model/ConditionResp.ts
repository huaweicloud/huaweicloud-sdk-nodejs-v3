import { CombResourceNameResp } from './CombResourceNameResp';
import { ResourceGroupTagRelationResp } from './ResourceGroupTagRelationResp';


export class ConditionResp {
    private 'enterprise_project_id'?: string;
    private 'instance_name'?: CombResourceNameResp;
    public tag?: ResourceGroupTagRelationResp;
    public constructor() { 
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): ConditionResp {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withInstanceName(instanceName: CombResourceNameResp): ConditionResp {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: CombResourceNameResp  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): CombResourceNameResp | undefined {
        return this['instance_name'];
    }
    public withTag(tag: ResourceGroupTagRelationResp): ConditionResp {
        this['tag'] = tag;
        return this;
    }
}