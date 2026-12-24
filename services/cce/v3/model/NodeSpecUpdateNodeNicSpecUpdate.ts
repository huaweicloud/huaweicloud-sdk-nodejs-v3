import { NicSpec } from './NicSpec';
import { NodeSpecUpdateNodeNicSpecUpdatePrimaryNic } from './NodeSpecUpdateNodeNicSpecUpdatePrimaryNic';


export class NodeSpecUpdateNodeNicSpecUpdate {
    public primaryNic?: NodeSpecUpdateNodeNicSpecUpdatePrimaryNic;
    public extNics?: Array<NicSpec>;
    public constructor() { 
    }
    public withPrimaryNic(primaryNic: NodeSpecUpdateNodeNicSpecUpdatePrimaryNic): NodeSpecUpdateNodeNicSpecUpdate {
        this['primaryNic'] = primaryNic;
        return this;
    }
    public withExtNics(extNics: Array<NicSpec>): NodeSpecUpdateNodeNicSpecUpdate {
        this['extNics'] = extNics;
        return this;
    }
}