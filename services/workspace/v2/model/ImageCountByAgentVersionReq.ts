import { AgentVersionOsType } from './AgentVersionOsType';


export class ImageCountByAgentVersionReq {
    public items?: Array<AgentVersionOsType>;
    public constructor(items?: Array<AgentVersionOsType>) { 
        this['items'] = items;
    }
    public withItems(items: Array<AgentVersionOsType>): ImageCountByAgentVersionReq {
        this['items'] = items;
        return this;
    }
}