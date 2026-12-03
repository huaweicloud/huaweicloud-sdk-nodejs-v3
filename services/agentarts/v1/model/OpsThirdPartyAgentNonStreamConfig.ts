

export class OpsThirdPartyAgentNonStreamConfig {
    private 'output_key'?: string;
    public constructor(outputKey?: string) { 
        this['output_key'] = outputKey;
    }
    public withOutputKey(outputKey: string): OpsThirdPartyAgentNonStreamConfig {
        this['output_key'] = outputKey;
        return this;
    }
    public set outputKey(outputKey: string  | undefined) {
        this['output_key'] = outputKey;
    }
    public get outputKey(): string | undefined {
        return this['output_key'];
    }
}