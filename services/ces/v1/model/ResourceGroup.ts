import { MetricsDimensionResp } from './MetricsDimensionResp';


export class ResourceGroup {
    public namespace?: string;
    public dimensions?: Array<MetricsDimensionResp>;
    public status?: ResourceGroupStatusEnum | string;
    private 'event_type'?: number;
    public name?: string;
    private 'product_name'?: string;
    private 'resource_level'?: string;
    public constructor() { 
    }
    public withNamespace(namespace: string): ResourceGroup {
        this['namespace'] = namespace;
        return this;
    }
    public withDimensions(dimensions: Array<MetricsDimensionResp>): ResourceGroup {
        this['dimensions'] = dimensions;
        return this;
    }
    public withStatus(status: ResourceGroupStatusEnum | string): ResourceGroup {
        this['status'] = status;
        return this;
    }
    public withEventType(eventType: number): ResourceGroup {
        this['event_type'] = eventType;
        return this;
    }
    public set eventType(eventType: number  | undefined) {
        this['event_type'] = eventType;
    }
    public get eventType(): number | undefined {
        return this['event_type'];
    }
    public withName(name: string): ResourceGroup {
        this['name'] = name;
        return this;
    }
    public withProductName(productName: string): ResourceGroup {
        this['product_name'] = productName;
        return this;
    }
    public set productName(productName: string  | undefined) {
        this['product_name'] = productName;
    }
    public get productName(): string | undefined {
        return this['product_name'];
    }
    public withResourceLevel(resourceLevel: string): ResourceGroup {
        this['resource_level'] = resourceLevel;
        return this;
    }
    public set resourceLevel(resourceLevel: string  | undefined) {
        this['resource_level'] = resourceLevel;
    }
    public get resourceLevel(): string | undefined {
        return this['resource_level'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ResourceGroupStatusEnum {
    HEALTH = 'health',
    UNHEALTH = 'unhealth',
    NO_ALARM_RULE = 'no_alarm_rule'
}
