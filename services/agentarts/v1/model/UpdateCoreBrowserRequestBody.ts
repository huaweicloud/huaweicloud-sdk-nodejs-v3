import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsTag } from './CoreToolsTag';
import { RootCaCertificate } from './RootCaCertificate';


export class UpdateCoreBrowserRequestBody {
    public observability?: CoreToolsObservability;
    public tags?: Array<CoreToolsTag>;
    private 'root_ca_certificates'?: Array<RootCaCertificate>;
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
    public withRootCaCertificates(rootCaCertificates: Array<RootCaCertificate>): UpdateCoreBrowserRequestBody {
        this['root_ca_certificates'] = rootCaCertificates;
        return this;
    }
    public set rootCaCertificates(rootCaCertificates: Array<RootCaCertificate>  | undefined) {
        this['root_ca_certificates'] = rootCaCertificates;
    }
    public get rootCaCertificates(): Array<RootCaCertificate> | undefined {
        return this['root_ca_certificates'];
    }
}