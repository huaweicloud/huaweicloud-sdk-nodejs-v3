
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowColdVolumeResponse extends SdkResponse {
    private 'total_size'?: string;
    private 'used_size'?: string;
    public constructor() { 
        super();
    }
    public withTotalSize(totalSize: string): ShowColdVolumeResponse {
        this['total_size'] = totalSize;
        return this;
    }
    public set totalSize(totalSize: string  | undefined) {
        this['total_size'] = totalSize;
    }
    public get totalSize(): string | undefined {
        return this['total_size'];
    }
    public withUsedSize(usedSize: string): ShowColdVolumeResponse {
        this['used_size'] = usedSize;
        return this;
    }
    public set usedSize(usedSize: string  | undefined) {
        this['used_size'] = usedSize;
    }
    public get usedSize(): string | undefined {
        return this['used_size'];
    }
}