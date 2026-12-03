

export class CoreGatewayObsConfiguration {
    private 'bucket_name'?: string;
    private 'object_key'?: string;
    public constructor(bucketName?: string, objectKey?: string) { 
        this['bucket_name'] = bucketName;
        this['object_key'] = objectKey;
    }
    public withBucketName(bucketName: string): CoreGatewayObsConfiguration {
        this['bucket_name'] = bucketName;
        return this;
    }
    public set bucketName(bucketName: string  | undefined) {
        this['bucket_name'] = bucketName;
    }
    public get bucketName(): string | undefined {
        return this['bucket_name'];
    }
    public withObjectKey(objectKey: string): CoreGatewayObsConfiguration {
        this['object_key'] = objectKey;
        return this;
    }
    public set objectKey(objectKey: string  | undefined) {
        this['object_key'] = objectKey;
    }
    public get objectKey(): string | undefined {
        return this['object_key'];
    }
}