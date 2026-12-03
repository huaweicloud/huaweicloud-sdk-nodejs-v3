import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsTag } from './CoreToolsTag';
import { CreateCoreCodeInterpreterRequestBodyRootCaCertificates } from './CreateCoreCodeInterpreterRequestBodyRootCaCertificates';


export class UpdateCoreCodeInterpreterRequestBody {
    public observability?: CoreToolsObservability;
    public tags?: Array<CoreToolsTag>;
    private 'root_ca_certificates'?: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>;
    public constructor() { 
    }
    public withObservability(observability: CoreToolsObservability): UpdateCoreCodeInterpreterRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreToolsTag>): UpdateCoreCodeInterpreterRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withRootCaCertificates(rootCaCertificates: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>): UpdateCoreCodeInterpreterRequestBody {
        this['root_ca_certificates'] = rootCaCertificates;
        return this;
    }
    public set rootCaCertificates(rootCaCertificates: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>  | undefined) {
        this['root_ca_certificates'] = rootCaCertificates;
    }
    public get rootCaCertificates(): Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates> | undefined {
        return this['root_ca_certificates'];
    }
}