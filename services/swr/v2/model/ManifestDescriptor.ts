

export class ManifestDescriptor {
    public mediaType?: string;
    public size?: number;
    public digest?: string;
    public constructor() { 
    }
    public withMediaType(mediaType: string): ManifestDescriptor {
        this['mediaType'] = mediaType;
        return this;
    }
    public withSize(size: number): ManifestDescriptor {
        this['size'] = size;
        return this;
    }
    public withDigest(digest: string): ManifestDescriptor {
        this['digest'] = digest;
        return this;
    }
}