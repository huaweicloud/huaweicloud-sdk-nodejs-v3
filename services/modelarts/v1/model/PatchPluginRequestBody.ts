import { PluginSpec } from './PluginSpec';


export class PatchPluginRequestBody {
    public spec?: PluginSpec;
    public constructor(spec?: PluginSpec) { 
        this['spec'] = spec;
    }
    public withSpec(spec: PluginSpec): PatchPluginRequestBody {
        this['spec'] = spec;
        return this;
    }
}