
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DebugOpsThirdPartyAgentResponse extends SdkResponse {
    private 'status_code'?: number;
    private 'response_time'?: number;
    public output?: string;
    private 'raw_response'?: string;
    private 'error_message'?: string;
    public constructor() { 
        super();
    }
    public withStatusCode(statusCode: number): DebugOpsThirdPartyAgentResponse {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: number  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): number | undefined {
        return this['status_code'];
    }
    public withResponseTime(responseTime: number): DebugOpsThirdPartyAgentResponse {
        this['response_time'] = responseTime;
        return this;
    }
    public set responseTime(responseTime: number  | undefined) {
        this['response_time'] = responseTime;
    }
    public get responseTime(): number | undefined {
        return this['response_time'];
    }
    public withOutput(output: string): DebugOpsThirdPartyAgentResponse {
        this['output'] = output;
        return this;
    }
    public withRawResponse(rawResponse: string): DebugOpsThirdPartyAgentResponse {
        this['raw_response'] = rawResponse;
        return this;
    }
    public set rawResponse(rawResponse: string  | undefined) {
        this['raw_response'] = rawResponse;
    }
    public get rawResponse(): string | undefined {
        return this['raw_response'];
    }
    public withErrorMessage(errorMessage: string): DebugOpsThirdPartyAgentResponse {
        this['error_message'] = errorMessage;
        return this;
    }
    public set errorMessage(errorMessage: string  | undefined) {
        this['error_message'] = errorMessage;
    }
    public get errorMessage(): string | undefined {
        return this['error_message'];
    }
}