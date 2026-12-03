import { CoreRunVersionWeightResp } from './CoreRunVersionWeightResp';


export class CoreRunRoutingConfigurationResp {
    private 'version_weights'?: Array<CoreRunVersionWeightResp>;
    public constructor() { 
    }
    public withVersionWeights(versionWeights: Array<CoreRunVersionWeightResp>): CoreRunRoutingConfigurationResp {
        this['version_weights'] = versionWeights;
        return this;
    }
    public set versionWeights(versionWeights: Array<CoreRunVersionWeightResp>  | undefined) {
        this['version_weights'] = versionWeights;
    }
    public get versionWeights(): Array<CoreRunVersionWeightResp> | undefined {
        return this['version_weights'];
    }
}