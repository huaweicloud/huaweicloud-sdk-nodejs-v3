import { ExpressGateway } from './ExpressGateway';
import { NetworkConnection } from './NetworkConnection';
import { Subnet } from './Subnet';


export class NetworkSpec {
    public ipv6enable?: boolean;
    public cidr?: string;
    public extendCidrs?: Array<string>;
    public subnets?: Array<Subnet>;
    public expressGateway?: ExpressGateway;
    public connection?: NetworkConnection;
    public constructor(cidr?: string) { 
        this['cidr'] = cidr;
    }
    public withIpv6enable(ipv6enable: boolean): NetworkSpec {
        this['ipv6enable'] = ipv6enable;
        return this;
    }
    public withCidr(cidr: string): NetworkSpec {
        this['cidr'] = cidr;
        return this;
    }
    public withExtendCidrs(extendCidrs: Array<string>): NetworkSpec {
        this['extendCidrs'] = extendCidrs;
        return this;
    }
    public withSubnets(subnets: Array<Subnet>): NetworkSpec {
        this['subnets'] = subnets;
        return this;
    }
    public withExpressGateway(expressGateway: ExpressGateway): NetworkSpec {
        this['expressGateway'] = expressGateway;
        return this;
    }
    public withConnection(connection: NetworkConnection): NetworkSpec {
        this['connection'] = connection;
        return this;
    }
}