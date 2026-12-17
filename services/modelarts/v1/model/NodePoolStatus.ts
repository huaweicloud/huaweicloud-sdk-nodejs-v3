import { NodeFragmentation } from './NodeFragmentation';
import { NodePoolStatusResources } from './NodePoolStatusResources';


export class NodePoolStatus {
    public resources?: NodePoolStatusResources;
    public nodeFragmentation?: NodeFragmentation;
    public constructor() { 
    }
    public withResources(resources: NodePoolStatusResources): NodePoolStatus {
        this['resources'] = resources;
        return this;
    }
    public withNodeFragmentation(nodeFragmentation: NodeFragmentation): NodePoolStatus {
        this['nodeFragmentation'] = nodeFragmentation;
        return this;
    }
}