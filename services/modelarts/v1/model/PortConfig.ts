

export class PortConfig {
    public port?: number;
    public protocol?: string;
    public constructor(port?: number, protocol?: string) { 
        this['port'] = port;
        this['protocol'] = protocol;
    }
    public withPort(port: number): PortConfig {
        this['port'] = port;
        return this;
    }
    public withProtocol(protocol: string): PortConfig {
        this['protocol'] = protocol;
        return this;
    }
}