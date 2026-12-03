

export class GenerateOpsMultimodalUploadUrlRequestBody {
    private 'file_suffix'?: GenerateOpsMultimodalUploadUrlRequestBodyFileSuffixEnum | string;
    private 'file_hash'?: string;
    public constructor(fileSuffix?: string, fileHash?: string) { 
        this['file_suffix'] = fileSuffix;
        this['file_hash'] = fileHash;
    }
    public withFileSuffix(fileSuffix: GenerateOpsMultimodalUploadUrlRequestBodyFileSuffixEnum | string): GenerateOpsMultimodalUploadUrlRequestBody {
        this['file_suffix'] = fileSuffix;
        return this;
    }
    public set fileSuffix(fileSuffix: GenerateOpsMultimodalUploadUrlRequestBodyFileSuffixEnum | string  | undefined) {
        this['file_suffix'] = fileSuffix;
    }
    public get fileSuffix(): GenerateOpsMultimodalUploadUrlRequestBodyFileSuffixEnum | string | undefined {
        return this['file_suffix'];
    }
    public withFileHash(fileHash: string): GenerateOpsMultimodalUploadUrlRequestBody {
        this['file_hash'] = fileHash;
        return this;
    }
    public set fileHash(fileHash: string  | undefined) {
        this['file_hash'] = fileHash;
    }
    public get fileHash(): string | undefined {
        return this['file_hash'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum GenerateOpsMultimodalUploadUrlRequestBodyFileSuffixEnum {
    PPT = 'ppt',
    PPTX = 'pptx'
}
