import { PortConfig } from './PortConfig';


export class InternalAccess {
    public domain?: string;
    public ports?: Array<PortConfig>;
    public constructor() { 
    }
    public withDomain(domain: string): InternalAccess {
        this['domain'] = domain;
        return this;
    }
    public withPorts(ports: Array<PortConfig>): InternalAccess {
        this['ports'] = ports;
        return this;
    }
}