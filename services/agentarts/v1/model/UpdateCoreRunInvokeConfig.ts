

export class UpdateCoreRunInvokeConfig {
    public port?: number;
    public protocol?: UpdateCoreRunInvokeConfigProtocolEnum | string;
    public constructor() { 
    }
    public withPort(port: number): UpdateCoreRunInvokeConfig {
        this['port'] = port;
        return this;
    }
    public withProtocol(protocol: UpdateCoreRunInvokeConfigProtocolEnum | string): UpdateCoreRunInvokeConfig {
        this['protocol'] = protocol;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreRunInvokeConfigProtocolEnum {
    HTTP = 'HTTP',
    MCP = 'MCP'
}
