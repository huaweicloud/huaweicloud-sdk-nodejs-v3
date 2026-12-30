

export class ListTrafficMirrorFilterRulesRequest {
    public id?: Array<string>;
    public description?: Array<string>;
    private 'traffic_mirror_filter_id'?: Array<string>;
    public direction?: Array<string>;
    public protocol?: Array<string>;
    private 'source_cidr_block'?: Array<string>;
    private 'destination_cidr_block'?: Array<string>;
    private 'source_port_range'?: Array<string>;
    private 'destination_port_range'?: Array<string>;
    public action?: Array<string>;
    public priority?: Array<number>;
    public limit?: number;
    public marker?: string;
    public type?: Array<string>;
    public constructor() { 
    }
    public withId(id: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['id'] = id;
        return this;
    }
    public withDescription(description: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['description'] = description;
        return this;
    }
    public withTrafficMirrorFilterId(trafficMirrorFilterId: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['traffic_mirror_filter_id'] = trafficMirrorFilterId;
        return this;
    }
    public set trafficMirrorFilterId(trafficMirrorFilterId: Array<string>  | undefined) {
        this['traffic_mirror_filter_id'] = trafficMirrorFilterId;
    }
    public get trafficMirrorFilterId(): Array<string> | undefined {
        return this['traffic_mirror_filter_id'];
    }
    public withDirection(direction: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['direction'] = direction;
        return this;
    }
    public withProtocol(protocol: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['protocol'] = protocol;
        return this;
    }
    public withSourceCidrBlock(sourceCidrBlock: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['source_cidr_block'] = sourceCidrBlock;
        return this;
    }
    public set sourceCidrBlock(sourceCidrBlock: Array<string>  | undefined) {
        this['source_cidr_block'] = sourceCidrBlock;
    }
    public get sourceCidrBlock(): Array<string> | undefined {
        return this['source_cidr_block'];
    }
    public withDestinationCidrBlock(destinationCidrBlock: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['destination_cidr_block'] = destinationCidrBlock;
        return this;
    }
    public set destinationCidrBlock(destinationCidrBlock: Array<string>  | undefined) {
        this['destination_cidr_block'] = destinationCidrBlock;
    }
    public get destinationCidrBlock(): Array<string> | undefined {
        return this['destination_cidr_block'];
    }
    public withSourcePortRange(sourcePortRange: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['source_port_range'] = sourcePortRange;
        return this;
    }
    public set sourcePortRange(sourcePortRange: Array<string>  | undefined) {
        this['source_port_range'] = sourcePortRange;
    }
    public get sourcePortRange(): Array<string> | undefined {
        return this['source_port_range'];
    }
    public withDestinationPortRange(destinationPortRange: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['destination_port_range'] = destinationPortRange;
        return this;
    }
    public set destinationPortRange(destinationPortRange: Array<string>  | undefined) {
        this['destination_port_range'] = destinationPortRange;
    }
    public get destinationPortRange(): Array<string> | undefined {
        return this['destination_port_range'];
    }
    public withAction(action: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['action'] = action;
        return this;
    }
    public withPriority(priority: Array<number>): ListTrafficMirrorFilterRulesRequest {
        this['priority'] = priority;
        return this;
    }
    public withLimit(limit: number): ListTrafficMirrorFilterRulesRequest {
        this['limit'] = limit;
        return this;
    }
    public withMarker(marker: string): ListTrafficMirrorFilterRulesRequest {
        this['marker'] = marker;
        return this;
    }
    public withType(type: Array<string>): ListTrafficMirrorFilterRulesRequest {
        this['type'] = type;
        return this;
    }
}