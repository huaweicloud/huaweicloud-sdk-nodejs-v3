import { CoreGatewayTargetInferenceModelMapping } from './CoreGatewayTargetInferenceModelMapping';
import { CoreGatewayTargetInferenceOperationConfiguration } from './CoreGatewayTargetInferenceOperationConfiguration';


export class CoreGatewayTargetInferenceConfiguration {
    public endpoint?: string;
    public operations?: Array<CoreGatewayTargetInferenceOperationConfiguration>;
    private 'model_mapping'?: CoreGatewayTargetInferenceModelMapping;
    public constructor(endpoint?: string, operations?: Array<CoreGatewayTargetInferenceOperationConfiguration>) { 
        this['endpoint'] = endpoint;
        this['operations'] = operations;
    }
    public withEndpoint(endpoint: string): CoreGatewayTargetInferenceConfiguration {
        this['endpoint'] = endpoint;
        return this;
    }
    public withOperations(operations: Array<CoreGatewayTargetInferenceOperationConfiguration>): CoreGatewayTargetInferenceConfiguration {
        this['operations'] = operations;
        return this;
    }
    public withModelMapping(modelMapping: CoreGatewayTargetInferenceModelMapping): CoreGatewayTargetInferenceConfiguration {
        this['model_mapping'] = modelMapping;
        return this;
    }
    public set modelMapping(modelMapping: CoreGatewayTargetInferenceModelMapping  | undefined) {
        this['model_mapping'] = modelMapping;
    }
    public get modelMapping(): CoreGatewayTargetInferenceModelMapping | undefined {
        return this['model_mapping'];
    }
}