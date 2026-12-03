import { OpsThirdPartyAgentNonStreamConfig } from './OpsThirdPartyAgentNonStreamConfig';
import { OpsThirdPartyAgentStreamConfig } from './OpsThirdPartyAgentStreamConfig';


export class OpsThirdPartyAgentResponseConfig {
    public type?: OpsThirdPartyAgentResponseConfigTypeEnum | string;
    private 'stream_config'?: OpsThirdPartyAgentStreamConfig;
    private 'non_stream_config'?: OpsThirdPartyAgentNonStreamConfig;
    public constructor(type?: string) { 
        this['type'] = type;
    }
    public withType(type: OpsThirdPartyAgentResponseConfigTypeEnum | string): OpsThirdPartyAgentResponseConfig {
        this['type'] = type;
        return this;
    }
    public withStreamConfig(streamConfig: OpsThirdPartyAgentStreamConfig): OpsThirdPartyAgentResponseConfig {
        this['stream_config'] = streamConfig;
        return this;
    }
    public set streamConfig(streamConfig: OpsThirdPartyAgentStreamConfig  | undefined) {
        this['stream_config'] = streamConfig;
    }
    public get streamConfig(): OpsThirdPartyAgentStreamConfig | undefined {
        return this['stream_config'];
    }
    public withNonStreamConfig(nonStreamConfig: OpsThirdPartyAgentNonStreamConfig): OpsThirdPartyAgentResponseConfig {
        this['non_stream_config'] = nonStreamConfig;
        return this;
    }
    public set nonStreamConfig(nonStreamConfig: OpsThirdPartyAgentNonStreamConfig  | undefined) {
        this['non_stream_config'] = nonStreamConfig;
    }
    public get nonStreamConfig(): OpsThirdPartyAgentNonStreamConfig | undefined {
        return this['non_stream_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentResponseConfigTypeEnum {
    STREAM = 'STREAM',
    NON_STREAM = 'NON_STREAM'
}
