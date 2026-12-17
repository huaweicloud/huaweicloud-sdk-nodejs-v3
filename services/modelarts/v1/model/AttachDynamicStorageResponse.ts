
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class AttachDynamicStorageResponse extends SdkResponse {
    public category?: AttachDynamicStorageResponseCategoryEnum | string;
    public id?: string;
    private 'mount_path'?: string;
    public status?: string;
    public uri?: string;
    private 'failure_reason'?: string;
    private 'mount_type'?: string;
    private 'efs_id'?: string;
    private 'mount_options'?: Array<string>;
    private 'read_only'?: boolean;
    public constructor() { 
        super();
    }
    public withCategory(category: AttachDynamicStorageResponseCategoryEnum | string): AttachDynamicStorageResponse {
        this['category'] = category;
        return this;
    }
    public withId(id: string): AttachDynamicStorageResponse {
        this['id'] = id;
        return this;
    }
    public withMountPath(mountPath: string): AttachDynamicStorageResponse {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withStatus(status: string): AttachDynamicStorageResponse {
        this['status'] = status;
        return this;
    }
    public withUri(uri: string): AttachDynamicStorageResponse {
        this['uri'] = uri;
        return this;
    }
    public withFailureReason(failureReason: string): AttachDynamicStorageResponse {
        this['failure_reason'] = failureReason;
        return this;
    }
    public set failureReason(failureReason: string  | undefined) {
        this['failure_reason'] = failureReason;
    }
    public get failureReason(): string | undefined {
        return this['failure_reason'];
    }
    public withMountType(mountType: string): AttachDynamicStorageResponse {
        this['mount_type'] = mountType;
        return this;
    }
    public set mountType(mountType: string  | undefined) {
        this['mount_type'] = mountType;
    }
    public get mountType(): string | undefined {
        return this['mount_type'];
    }
    public withEfsId(efsId: string): AttachDynamicStorageResponse {
        this['efs_id'] = efsId;
        return this;
    }
    public set efsId(efsId: string  | undefined) {
        this['efs_id'] = efsId;
    }
    public get efsId(): string | undefined {
        return this['efs_id'];
    }
    public withMountOptions(mountOptions: Array<string>): AttachDynamicStorageResponse {
        this['mount_options'] = mountOptions;
        return this;
    }
    public set mountOptions(mountOptions: Array<string>  | undefined) {
        this['mount_options'] = mountOptions;
    }
    public get mountOptions(): Array<string> | undefined {
        return this['mount_options'];
    }
    public withReadOnly(readOnly: boolean): AttachDynamicStorageResponse {
        this['read_only'] = readOnly;
        return this;
    }
    public set readOnly(readOnly: boolean  | undefined) {
        this['read_only'] = readOnly;
    }
    public get readOnly(): boolean | undefined {
        return this['read_only'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum AttachDynamicStorageResponseCategoryEnum {
    OBSFS = 'OBSFS'
}
