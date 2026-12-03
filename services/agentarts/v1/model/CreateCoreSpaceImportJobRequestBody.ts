

export class CreateCoreSpaceImportJobRequestBody {
    public format?: CreateCoreSpaceImportJobRequestBodyFormatEnum | string;
    public bucket?: string;
    private 'file_path'?: string;
    private 'agency_name'?: string;
    public constructor(bucket?: string, filePath?: string, agencyName?: string) { 
        this['bucket'] = bucket;
        this['file_path'] = filePath;
        this['agency_name'] = agencyName;
    }
    public withFormat(format: CreateCoreSpaceImportJobRequestBodyFormatEnum | string): CreateCoreSpaceImportJobRequestBody {
        this['format'] = format;
        return this;
    }
    public withBucket(bucket: string): CreateCoreSpaceImportJobRequestBody {
        this['bucket'] = bucket;
        return this;
    }
    public withFilePath(filePath: string): CreateCoreSpaceImportJobRequestBody {
        this['file_path'] = filePath;
        return this;
    }
    public set filePath(filePath: string  | undefined) {
        this['file_path'] = filePath;
    }
    public get filePath(): string | undefined {
        return this['file_path'];
    }
    public withAgencyName(agencyName: string): CreateCoreSpaceImportJobRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceImportJobRequestBodyFormatEnum {
    JSONL = 'jsonl'
}
