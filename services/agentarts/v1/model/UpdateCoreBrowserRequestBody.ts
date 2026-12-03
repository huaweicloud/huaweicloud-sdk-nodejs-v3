import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsTag } from './CoreToolsTag';
import { CreateCoreCodeInterpreterRequestBodyRootCaCertificates } from './CreateCoreCodeInterpreterRequestBodyRootCaCertificates';


export class UpdateCoreBrowserRequestBody {
    public observability?: CoreToolsObservability;
    public tags?: Array<CoreToolsTag>;
    private 'root_ca_certificates'?: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>;
    public constructor() { 
    }
    public withObservability(observability: CoreToolsObservability): UpdateCoreBrowserRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreToolsTag>): UpdateCoreBrowserRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withRootCaCertificates(rootCaCertificates: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>): UpdateCoreBrowserRequestBody {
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