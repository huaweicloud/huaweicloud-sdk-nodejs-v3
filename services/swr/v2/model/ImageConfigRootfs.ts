

export class ImageConfigRootfs {
    public type?: string;
    private 'diff_ids'?: Array<string>;
    public constructor() { 
    }
    public withType(type: string): ImageConfigRootfs {
        this['type'] = type;
        return this;
    }
    public withDiffIds(diffIds: Array<string>): ImageConfigRootfs {
        this['diff_ids'] = diffIds;
        return this;
    }
    public set diffIds(diffIds: Array<string>  | undefined) {
        this['diff_ids'] = diffIds;
    }
    public get diffIds(): Array<string> | undefined {
        return this['diff_ids'];
    }
}