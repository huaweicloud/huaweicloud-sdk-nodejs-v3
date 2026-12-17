import { ResourceNameItemResp } from './ResourceNameItemResp';


export class InstanceResp {
    private 'product_name'?: string;
    private 'logical_operator'?: InstanceRespLogicalOperatorEnum | string;
    private 'instance_names'?: Array<ResourceNameItemResp>;
    public constructor(productName?: string, logicalOperator?: string, instanceNames?: Array<ResourceNameItemResp>) { 
        this['product_name'] = productName;
        this['logical_operator'] = logicalOperator;
        this['instance_names'] = instanceNames;
    }
    public withProductName(productName: string): InstanceResp {
        this['product_name'] = productName;
        return this;
    }
    public set productName(productName: string  | undefined) {
        this['product_name'] = productName;
    }
    public get productName(): string | undefined {
        return this['product_name'];
    }
    public withLogicalOperator(logicalOperator: InstanceRespLogicalOperatorEnum | string): InstanceResp {
        this['logical_operator'] = logicalOperator;
        return this;
    }
    public set logicalOperator(logicalOperator: InstanceRespLogicalOperatorEnum | string  | undefined) {
        this['logical_operator'] = logicalOperator;
    }
    public get logicalOperator(): InstanceRespLogicalOperatorEnum | string | undefined {
        return this['logical_operator'];
    }
    public withInstanceNames(instanceNames: Array<ResourceNameItemResp>): InstanceResp {
        this['instance_names'] = instanceNames;
        return this;
    }
    public set instanceNames(instanceNames: Array<ResourceNameItemResp>  | undefined) {
        this['instance_names'] = instanceNames;
    }
    public get instanceNames(): Array<ResourceNameItemResp> | undefined {
        return this['instance_names'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum InstanceRespLogicalOperatorEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
