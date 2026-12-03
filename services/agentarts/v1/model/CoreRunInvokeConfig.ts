import { CoreRunFileTransferConfig } from './CoreRunFileTransferConfig';


export class CoreRunInvokeConfig {
    public port?: number;
    public protocol?: CoreRunInvokeConfigProtocolEnum | string;
    private 'file_transfer_config'?: CoreRunFileTransferConfig;
    public constructor() { 
    }
    public withPort(port: number): CoreRunInvokeConfig {
        this['port'] = port;
        return this;
    }
    public withProtocol(protocol: CoreRunInvokeConfigProtocolEnum | string): CoreRunInvokeConfig {
        this['protocol'] = protocol;
        return this;
    }
    public withFileTransferConfig(fileTransferConfig: CoreRunFileTransferConfig): CoreRunInvokeConfig {
        this['file_transfer_config'] = fileTransferConfig;
        return this;
    }
    public set fileTransferConfig(fileTransferConfig: CoreRunFileTransferConfig  | undefined) {
        this['file_transfer_config'] = fileTransferConfig;
    }
    public get fileTransferConfig(): CoreRunFileTransferConfig | undefined {
        return this['file_transfer_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunInvokeConfigProtocolEnum {
    HTTP = 'HTTP',
    MCP = 'MCP'
}
