

export class CoreGatewayTargetInferenceModelEntry {
    public model?: string;
    public constructor(model?: string) { 
        this['model'] = model;
    }
    public withModel(model: string): CoreGatewayTargetInferenceModelEntry {
        this['model'] = model;
        return this;
    }
}