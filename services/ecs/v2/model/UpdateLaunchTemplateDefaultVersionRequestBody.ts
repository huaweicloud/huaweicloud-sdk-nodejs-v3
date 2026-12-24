

export class UpdateLaunchTemplateDefaultVersionRequestBody {
    private 'default_version'?: number;
    public constructor(defaultVersion?: number) { 
        this['default_version'] = defaultVersion;
    }
    public withDefaultVersion(defaultVersion: number): UpdateLaunchTemplateDefaultVersionRequestBody {
        this['default_version'] = defaultVersion;
        return this;
    }
    public set defaultVersion(defaultVersion: number  | undefined) {
        this['default_version'] = defaultVersion;
    }
    public get defaultVersion(): number | undefined {
        return this['default_version'];
    }
}