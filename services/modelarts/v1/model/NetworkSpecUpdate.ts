import { ExpressGateway } from './ExpressGateway';
import { NetworkConnection } from './NetworkConnection';
import { Subnet } from './Subnet';


export class NetworkSpecUpdate {
    public ipv6enable?: boolean;
    public extendCidrs?: Array<string>;
    public subnets?: Array<Subnet>;
    public expressGateway?: ExpressGateway;
    public connection?: NetworkConnection;
    public constructor() { 
    }
    public withIpv6enable(ipv6enable: boolean): NetworkSpecUpdate {
        this['ipv6enable'] = ipv6enable;
        return this;
    }
    public withExtendCidrs(extendCidrs: Array<string>): NetworkSpecUpdate {
        this['extendCidrs'] = extendCidrs;
        return this;
    }
    public withSubnets(subnets: Array<Subnet>): NetworkSpecUpdate {
        this['subnets'] = subnets;
        return this;
    }
    public withExpressGateway(expressGateway: ExpressGateway): NetworkSpecUpdate {
        this['expressGateway'] = expressGateway;
        return this;
    }
    public withConnection(connection: NetworkConnection): NetworkSpecUpdate {
        this['connection'] = connection;
        return this;
    }
}