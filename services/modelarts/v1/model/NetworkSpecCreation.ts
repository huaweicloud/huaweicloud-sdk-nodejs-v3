import { ExpressGateway } from './ExpressGateway';
import { Subnet } from './Subnet';


export class NetworkSpecCreation {
    public ipv6enable?: boolean;
    public cidr?: string;
    public extendCidrs?: Array<string>;
    public subnets?: Array<Subnet>;
    public expressGateway?: ExpressGateway;
    public constructor(cidr?: string) { 
        this['cidr'] = cidr;
    }
    public withIpv6enable(ipv6enable: boolean): NetworkSpecCreation {
        this['ipv6enable'] = ipv6enable;
        return this;
    }
    public withCidr(cidr: string): NetworkSpecCreation {
        this['cidr'] = cidr;
        return this;
    }
    public withExtendCidrs(extendCidrs: Array<string>): NetworkSpecCreation {
        this['extendCidrs'] = extendCidrs;
        return this;
    }
    public withSubnets(subnets: Array<Subnet>): NetworkSpecCreation {
        this['subnets'] = subnets;
        return this;
    }
    public withExpressGateway(expressGateway: ExpressGateway): NetworkSpecCreation {
        this['expressGateway'] = expressGateway;
        return this;
    }
}