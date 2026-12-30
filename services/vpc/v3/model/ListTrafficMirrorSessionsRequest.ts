

export class ListTrafficMirrorSessionsRequest {
    public id?: Array<string>;
    public name?: Array<string>;
    public description?: Array<string>;
    private 'traffic_mirror_filter_id'?: Array<string>;
    private 'traffic_mirror_target_id'?: Array<string>;
    private 'traffic_mirror_target_type'?: Array<string>;
    private 'virtual_network_id'?: Array<number>;
    private 'packet_length'?: Array<number>;
    public priority?: Array<number>;
    public enabled?: boolean;
    public type?: Array<string>;
    public limit?: number;
    public marker?: string;
    public constructor() { 
    }
    public withId(id: Array<string>): ListTrafficMirrorSessionsRequest {
        this['id'] = id;
        return this;
    }
    public withName(name: Array<string>): ListTrafficMirrorSessionsRequest {
        this['name'] = name;
        return this;
    }
    public withDescription(description: Array<string>): ListTrafficMirrorSessionsRequest {
        this['description'] = description;
        return this;
    }
    public withTrafficMirrorFilterId(trafficMirrorFilterId: Array<string>): ListTrafficMirrorSessionsRequest {
        this['traffic_mirror_filter_id'] = trafficMirrorFilterId;
        return this;
    }
    public set trafficMirrorFilterId(trafficMirrorFilterId: Array<string>  | undefined) {
        this['traffic_mirror_filter_id'] = trafficMirrorFilterId;
    }
    public get trafficMirrorFilterId(): Array<string> | undefined {
        return this['traffic_mirror_filter_id'];
    }
    public withTrafficMirrorTargetId(trafficMirrorTargetId: Array<string>): ListTrafficMirrorSessionsRequest {
        this['traffic_mirror_target_id'] = trafficMirrorTargetId;
        return this;
    }
    public set trafficMirrorTargetId(trafficMirrorTargetId: Array<string>  | undefined) {
        this['traffic_mirror_target_id'] = trafficMirrorTargetId;
    }
    public get trafficMirrorTargetId(): Array<string> | undefined {
        return this['traffic_mirror_target_id'];
    }
    public withTrafficMirrorTargetType(trafficMirrorTargetType: Array<string>): ListTrafficMirrorSessionsRequest {
        this['traffic_mirror_target_type'] = trafficMirrorTargetType;
        return this;
    }
    public set trafficMirrorTargetType(trafficMirrorTargetType: Array<string>  | undefined) {
        this['traffic_mirror_target_type'] = trafficMirrorTargetType;
    }
    public get trafficMirrorTargetType(): Array<string> | undefined {
        return this['traffic_mirror_target_type'];
    }
    public withVirtualNetworkId(virtualNetworkId: Array<number>): ListTrafficMirrorSessionsRequest {
        this['virtual_network_id'] = virtualNetworkId;
        return this;
    }
    public set virtualNetworkId(virtualNetworkId: Array<number>  | undefined) {
        this['virtual_network_id'] = virtualNetworkId;
    }
    public get virtualNetworkId(): Array<number> | undefined {
        return this['virtual_network_id'];
    }
    public withPacketLength(packetLength: Array<number>): ListTrafficMirrorSessionsRequest {
        this['packet_length'] = packetLength;
        return this;
    }
    public set packetLength(packetLength: Array<number>  | undefined) {
        this['packet_length'] = packetLength;
    }
    public get packetLength(): Array<number> | undefined {
        return this['packet_length'];
    }
    public withPriority(priority: Array<number>): ListTrafficMirrorSessionsRequest {
        this['priority'] = priority;
        return this;
    }
    public withEnabled(enabled: boolean): ListTrafficMirrorSessionsRequest {
        this['enabled'] = enabled;
        return this;
    }
    public withType(type: Array<string>): ListTrafficMirrorSessionsRequest {
        this['type'] = type;
        return this;
    }
    public withLimit(limit: number): ListTrafficMirrorSessionsRequest {
        this['limit'] = limit;
        return this;
    }
    public withMarker(marker: string): ListTrafficMirrorSessionsRequest {
        this['marker'] = marker;
        return this;
    }
}