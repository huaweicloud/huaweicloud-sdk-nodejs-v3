import { NetworkMetadataAnnotations } from './NetworkMetadataAnnotations';
import { NetworkUpdateLabels } from './NetworkUpdateLabels';


export class NetworkMetadataUpdate {
    public annotations?: NetworkMetadataAnnotations;
    public labels?: NetworkUpdateLabels;
    public constructor() { 
    }
    public withAnnotations(annotations: NetworkMetadataAnnotations): NetworkMetadataUpdate {
        this['annotations'] = annotations;
        return this;
    }
    public withLabels(labels: NetworkUpdateLabels): NetworkMetadataUpdate {
        this['labels'] = labels;
        return this;
    }
}