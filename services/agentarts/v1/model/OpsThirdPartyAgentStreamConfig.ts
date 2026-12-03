import { OpsThirdPartyAgentDataMatchCondition } from './OpsThirdPartyAgentDataMatchCondition';


export class OpsThirdPartyAgentStreamConfig {
    private 'event_type'?: string;
    private 'match_condition'?: OpsThirdPartyAgentDataMatchCondition;
    private 'output_key'?: string;
    private 'end_condition'?: OpsThirdPartyAgentDataMatchCondition;
    private 'end_event_type'?: string;
    public constructor(matchCondition?: OpsThirdPartyAgentDataMatchCondition, outputKey?: string) { 
        this['match_condition'] = matchCondition;
        this['output_key'] = outputKey;
    }
    public withEventType(eventType: string): OpsThirdPartyAgentStreamConfig {
        this['event_type'] = eventType;
        return this;
    }
    public set eventType(eventType: string  | undefined) {
        this['event_type'] = eventType;
    }
    public get eventType(): string | undefined {
        return this['event_type'];
    }
    public withMatchCondition(matchCondition: OpsThirdPartyAgentDataMatchCondition): OpsThirdPartyAgentStreamConfig {
        this['match_condition'] = matchCondition;
        return this;
    }
    public set matchCondition(matchCondition: OpsThirdPartyAgentDataMatchCondition  | undefined) {
        this['match_condition'] = matchCondition;
    }
    public get matchCondition(): OpsThirdPartyAgentDataMatchCondition | undefined {
        return this['match_condition'];
    }
    public withOutputKey(outputKey: string): OpsThirdPartyAgentStreamConfig {
        this['output_key'] = outputKey;
        return this;
    }
    public set outputKey(outputKey: string  | undefined) {
        this['output_key'] = outputKey;
    }
    public get outputKey(): string | undefined {
        return this['output_key'];
    }
    public withEndCondition(endCondition: OpsThirdPartyAgentDataMatchCondition): OpsThirdPartyAgentStreamConfig {
        this['end_condition'] = endCondition;
        return this;
    }
    public set endCondition(endCondition: OpsThirdPartyAgentDataMatchCondition  | undefined) {
        this['end_condition'] = endCondition;
    }
    public get endCondition(): OpsThirdPartyAgentDataMatchCondition | undefined {
        return this['end_condition'];
    }
    public withEndEventType(endEventType: string): OpsThirdPartyAgentStreamConfig {
        this['end_event_type'] = endEventType;
        return this;
    }
    public set endEventType(endEventType: string  | undefined) {
        this['end_event_type'] = endEventType;
    }
    public get endEventType(): string | undefined {
        return this['end_event_type'];
    }
}