import { ExpressGatewayStatus } from './ExpressGatewayStatus';
import { NetworkConnectionStatus } from './NetworkConnectionStatus';
import { SubnetStatus } from './SubnetStatus';


export class NetworkStatus {
    public phase?: string;
    public message?: string;
    public ipv6enable?: boolean;
    public vpcId?: string;
    public extendCidrs?: Array<string>;
    public subnets?: Array<SubnetStatus>;
    public expressGateway?: ExpressGatewayStatus;
    public connectionStatus?: NetworkConnectionStatus;
    public constructor(phase?: string) { 
        this['phase'] = phase;
    }
    public withPhase(phase: string): NetworkStatus {
        this['phase'] = phase;
        return this;
    }
    public withMessage(message: string): NetworkStatus {
        this['message'] = message;
        return this;
    }
    public withIpv6enable(ipv6enable: boolean): NetworkStatus {
        this['ipv6enable'] = ipv6enable;
        return this;
    }
    public withVpcId(vpcId: string): NetworkStatus {
        this['vpcId'] = vpcId;
        return this;
    }
    public withExtendCidrs(extendCidrs: Array<string>): NetworkStatus {
        this['extendCidrs'] = extendCidrs;
        return this;
    }
    public withSubnets(subnets: Array<SubnetStatus>): NetworkStatus {
        this['subnets'] = subnets;
        return this;
    }
    public withExpressGateway(expressGateway: ExpressGatewayStatus): NetworkStatus {
        this['expressGateway'] = expressGateway;
        return this;
    }
    public withConnectionStatus(connectionStatus: NetworkConnectionStatus): NetworkStatus {
        this['connectionStatus'] = connectionStatus;
        return this;
    }
}