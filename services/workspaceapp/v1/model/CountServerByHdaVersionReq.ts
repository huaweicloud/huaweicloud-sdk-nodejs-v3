import { HdaVersionFilter } from './HdaVersionFilter';


export class CountServerByHdaVersionReq {
    private 'agent_version_filters'?: Array<HdaVersionFilter>;
    public constructor(agentVersionFilters?: Array<HdaVersionFilter>) { 
        this['agent_version_filters'] = agentVersionFilters;
    }
    public withAgentVersionFilters(agentVersionFilters: Array<HdaVersionFilter>): CountServerByHdaVersionReq {
        this['agent_version_filters'] = agentVersionFilters;
        return this;
    }
    public set agentVersionFilters(agentVersionFilters: Array<HdaVersionFilter>  | undefined) {
        this['agent_version_filters'] = agentVersionFilters;
    }
    public get agentVersionFilters(): Array<HdaVersionFilter> | undefined {
        return this['agent_version_filters'];
    }
}