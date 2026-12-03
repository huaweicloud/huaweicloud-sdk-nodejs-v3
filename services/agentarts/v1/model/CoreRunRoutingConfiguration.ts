import { CoreRunVersionWeight } from './CoreRunVersionWeight';


export class CoreRunRoutingConfiguration {
    private 'version_weights'?: Array<CoreRunVersionWeight>;
    public constructor() { 
    }
    public withVersionWeights(versionWeights: Array<CoreRunVersionWeight>): CoreRunRoutingConfiguration {
        this['version_weights'] = versionWeights;
        return this;
    }
    public set versionWeights(versionWeights: Array<CoreRunVersionWeight>  | undefined) {
        this['version_weights'] = versionWeights;
    }
    public get versionWeights(): Array<CoreRunVersionWeight> | undefined {
        return this['version_weights'];
    }
}