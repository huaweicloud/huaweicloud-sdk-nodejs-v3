import { ExportFilterConditions } from './ExportFilterConditions';


export class CreateCoreSpaceExportJobRequestBody {
    public format?: CreateCoreSpaceExportJobRequestBodyFormatEnum | string;
    public bucket?: string;
    private 'file_path_prefix'?: string;
    private 'agency_name'?: string;
    public filters?: ExportFilterConditions;
    public constructor(bucket?: string, filePathPrefix?: string, agencyName?: string) { 
        this['bucket'] = bucket;
        this['file_path_prefix'] = filePathPrefix;
        this['agency_name'] = agencyName;
    }
    public withFormat(format: CreateCoreSpaceExportJobRequestBodyFormatEnum | string): CreateCoreSpaceExportJobRequestBody {
        this['format'] = format;
        return this;
    }
    public withBucket(bucket: string): CreateCoreSpaceExportJobRequestBody {
        this['bucket'] = bucket;
        return this;
    }
    public withFilePathPrefix(filePathPrefix: string): CreateCoreSpaceExportJobRequestBody {
        this['file_path_prefix'] = filePathPrefix;
        return this;
    }
    public set filePathPrefix(filePathPrefix: string  | undefined) {
        this['file_path_prefix'] = filePathPrefix;
    }
    public get filePathPrefix(): string | undefined {
        return this['file_path_prefix'];
    }
    public withAgencyName(agencyName: string): CreateCoreSpaceExportJobRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withFilters(filters: ExportFilterConditions): CreateCoreSpaceExportJobRequestBody {
        this['filters'] = filters;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceExportJobRequestBodyFormatEnum {
    JSONL = 'jsonl'
}
