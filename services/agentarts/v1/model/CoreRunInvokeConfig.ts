import { CoreRunFileTransferConfig } from './CoreRunFileTransferConfig';


export class CoreRunInvokeConfig {
    public port?: number;
    public protocol?: CoreRunInvokeConfigProtocolEnum | string;
    private 'file_transfer_config'?: CoreRunFileTransferConfig;
    private 'url_match_type'?: CoreRunInvokeConfigUrlMatchTypeEnum | string;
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
    public withUrlMatchType(urlMatchType: CoreRunInvokeConfigUrlMatchTypeEnum | string): CoreRunInvokeConfig {
        this['url_match_type'] = urlMatchType;
        return this;
    }
    public set urlMatchType(urlMatchType: CoreRunInvokeConfigUrlMatchTypeEnum | string  | undefined) {
        this['url_match_type'] = urlMatchType;
    }
    public get urlMatchType(): CoreRunInvokeConfigUrlMatchTypeEnum | string | undefined {
        return this['url_match_type'];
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
/**
    * @export
    * @enum {string}
    */
export enum CoreRunInvokeConfigUrlMatchTypeEnum {
    ACCURATE_MATCH = 'ACCURATE_MATCH',
    PREFIX_MATCH = 'PREFIX_MATCH'
}
