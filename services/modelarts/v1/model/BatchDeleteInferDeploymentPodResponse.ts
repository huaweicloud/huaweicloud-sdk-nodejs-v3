import { BatchDeletePodFailureItem } from './BatchDeletePodFailureItem';
import { BatchDeletePodSuccessItem } from './BatchDeletePodSuccessItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchDeleteInferDeploymentPodResponse extends SdkResponse {
    public total?: number;
    private 'success_count'?: number;
    private 'failure_count'?: number;
    private 'success_items'?: Array<BatchDeletePodSuccessItem>;
    private 'failure_items'?: Array<BatchDeletePodFailureItem>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): BatchDeleteInferDeploymentPodResponse {
        this['total'] = total;
        return this;
    }
    public withSuccessCount(successCount: number): BatchDeleteInferDeploymentPodResponse {
        this['success_count'] = successCount;
        return this;
    }
    public set successCount(successCount: number  | undefined) {
        this['success_count'] = successCount;
    }
    public get successCount(): number | undefined {
        return this['success_count'];
    }
    public withFailureCount(failureCount: number): BatchDeleteInferDeploymentPodResponse {
        this['failure_count'] = failureCount;
        return this;
    }
    public set failureCount(failureCount: number  | undefined) {
        this['failure_count'] = failureCount;
    }
    public get failureCount(): number | undefined {
        return this['failure_count'];
    }
    public withSuccessItems(successItems: Array<BatchDeletePodSuccessItem>): BatchDeleteInferDeploymentPodResponse {
        this['success_items'] = successItems;
        return this;
    }
    public set successItems(successItems: Array<BatchDeletePodSuccessItem>  | undefined) {
        this['success_items'] = successItems;
    }
    public get successItems(): Array<BatchDeletePodSuccessItem> | undefined {
        return this['success_items'];
    }
    public withFailureItems(failureItems: Array<BatchDeletePodFailureItem>): BatchDeleteInferDeploymentPodResponse {
        this['failure_items'] = failureItems;
        return this;
    }
    public set failureItems(failureItems: Array<BatchDeletePodFailureItem>  | undefined) {
        this['failure_items'] = failureItems;
    }
    public get failureItems(): Array<BatchDeletePodFailureItem> | undefined {
        return this['failure_items'];
    }
}