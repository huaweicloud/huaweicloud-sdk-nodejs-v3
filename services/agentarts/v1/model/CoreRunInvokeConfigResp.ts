import { CoreRunFileTransferConfig } from './CoreRunFileTransferConfig';
import { CoreRunInvokeConfig } from './CoreRunInvokeConfig';


export class CoreRunInvokeConfigResp {
    public port?: number;
    public protocol?: CoreRunInvokeConfigRespProtocolEnum | string;
    private 'file_transfer_config'?: CoreRunFileTransferConfig;
    private 'url_match_type'?: CoreRunInvokeConfigRespUrlMatchTypeEnum | string;
    public constructor() { 
    }
    public withPort(port: number): CoreRunInvokeConfigResp {
        this['port'] = port;
        return this;
    }
    public withProtocol(protocol: CoreRunInvokeConfigRespProtocolEnum | string): CoreRunInvokeConfigResp {
        this['protocol'] = protocol;
        return this;
    }
    public withFileTransferConfig(fileTransferConfig: CoreRunFileTransferConfig): CoreRunInvokeConfigResp {
        this['file_transfer_config'] = fileTransferConfig;
        return this;
    }
    public set fileTransferConfig(fileTransferConfig: CoreRunFileTransferConfig  | undefined) {
        this['file_transfer_config'] = fileTransferConfig;
    }
    public get fileTransferConfig(): CoreRunFileTransferConfig | undefined {
        return this['file_transfer_config'];
    }
    public withUrlMatchType(urlMatchType: CoreRunInvokeConfigRespUrlMatchTypeEnum | string): CoreRunInvokeConfigResp {
        this['url_match_type'] = urlMatchType;
        return this;
    }
    public set urlMatchType(urlMatchType: CoreRunInvokeConfigRespUrlMatchTypeEnum | string  | undefined) {
        this['url_match_type'] = urlMatchType;
    }
    public get urlMatchType(): CoreRunInvokeConfigRespUrlMatchTypeEnum | string | undefined {
        return this['url_match_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunInvokeConfigRespProtocolEnum {
    HTTP = 'HTTP',
    MCP = 'MCP'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreRunInvokeConfigRespUrlMatchTypeEnum {
    ACCURATE_MATCH = 'ACCURATE_MATCH',
    PREFIX_MATCH = 'PREFIX_MATCH'
}
