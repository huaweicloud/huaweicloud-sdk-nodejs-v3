import { ClusterDatastore } from './ClusterDatastore';
import { FeatureSpec } from './FeatureSpec';
import { InstanceTypeFlavorGroup } from './InstanceTypeFlavorGroup';


export class DatastoreFlavors {
    public datastore?: ClusterDatastore;
    private 'supported_features'?: Array<FeatureSpec>;
    private 'flavor_groups'?: Array<InstanceTypeFlavorGroup>;
    public constructor(datastore?: ClusterDatastore, supportedFeatures?: Array<FeatureSpec>, flavorGroups?: Array<InstanceTypeFlavorGroup>) { 
        this['datastore'] = datastore;
        this['supported_features'] = supportedFeatures;
        this['flavor_groups'] = flavorGroups;
    }
    public withDatastore(datastore: ClusterDatastore): DatastoreFlavors {
        this['datastore'] = datastore;
        return this;
    }
    public withSupportedFeatures(supportedFeatures: Array<FeatureSpec>): DatastoreFlavors {
        this['supported_features'] = supportedFeatures;
        return this;
    }
    public set supportedFeatures(supportedFeatures: Array<FeatureSpec>  | undefined) {
        this['supported_features'] = supportedFeatures;
    }
    public get supportedFeatures(): Array<FeatureSpec> | undefined {
        return this['supported_features'];
    }
    public withFlavorGroups(flavorGroups: Array<InstanceTypeFlavorGroup>): DatastoreFlavors {
        this['flavor_groups'] = flavorGroups;
        return this;
    }
    public set flavorGroups(flavorGroups: Array<InstanceTypeFlavorGroup>  | undefined) {
        this['flavor_groups'] = flavorGroups;
    }
    public get flavorGroups(): Array<InstanceTypeFlavorGroup> | undefined {
        return this['flavor_groups'];
    }
}