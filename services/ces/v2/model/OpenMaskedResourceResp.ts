import { MetricDimensionResp } from './MetricDimensionResp';


export class OpenMaskedResourceResp {
    public namespace?: string;
    public dimensions?: Array<MetricDimensionResp>;
    public constructor() { 
    }
    public withNamespace(namespace: string): OpenMaskedResourceResp {
        this['namespace'] = namespace;
        return this;
    }
    public withDimensions(dimensions: Array<MetricDimensionResp>): OpenMaskedResourceResp {
        this['dimensions'] = dimensions;
        return this;
    }
}