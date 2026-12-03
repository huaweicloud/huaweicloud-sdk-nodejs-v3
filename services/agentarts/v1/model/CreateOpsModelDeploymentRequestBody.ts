

export class CreateOpsModelDeploymentRequestBody {
    private 'product_id'?: string;
    private 'ma_pool_type'?: string;
    private 'ma_pool_id'?: string;
    private 'ma_instance_flavor'?: string;
    private 'ma_instance_count'?: number;
    private 'model_name'?: string;
    private 'model_service_name'?: string;
    private 'secret_name'?: string;
    private 'agency_name'?: string;
    public constructor(productId?: string, maPoolType?: string, maInstanceFlavor?: string, maInstanceCount?: number, modelName?: string, modelServiceName?: string, secretName?: string, agencyName?: string) { 
        this['product_id'] = productId;
        this['ma_pool_type'] = maPoolType;
        this['ma_instance_flavor'] = maInstanceFlavor;
        this['ma_instance_count'] = maInstanceCount;
        this['model_name'] = modelName;
        this['model_service_name'] = modelServiceName;
        this['secret_name'] = secretName;
        this['agency_name'] = agencyName;
    }
    public withProductId(productId: string): CreateOpsModelDeploymentRequestBody {
        this['product_id'] = productId;
        return this;
    }
    public set productId(productId: string  | undefined) {
        this['product_id'] = productId;
    }
    public get productId(): string | undefined {
        return this['product_id'];
    }
    public withMaPoolType(maPoolType: string): CreateOpsModelDeploymentRequestBody {
        this['ma_pool_type'] = maPoolType;
        return this;
    }
    public set maPoolType(maPoolType: string  | undefined) {
        this['ma_pool_type'] = maPoolType;
    }
    public get maPoolType(): string | undefined {
        return this['ma_pool_type'];
    }
    public withMaPoolId(maPoolId: string): CreateOpsModelDeploymentRequestBody {
        this['ma_pool_id'] = maPoolId;
        return this;
    }
    public set maPoolId(maPoolId: string  | undefined) {
        this['ma_pool_id'] = maPoolId;
    }
    public get maPoolId(): string | undefined {
        return this['ma_pool_id'];
    }
    public withMaInstanceFlavor(maInstanceFlavor: string): CreateOpsModelDeploymentRequestBody {
        this['ma_instance_flavor'] = maInstanceFlavor;
        return this;
    }
    public set maInstanceFlavor(maInstanceFlavor: string  | undefined) {
        this['ma_instance_flavor'] = maInstanceFlavor;
    }
    public get maInstanceFlavor(): string | undefined {
        return this['ma_instance_flavor'];
    }
    public withMaInstanceCount(maInstanceCount: number): CreateOpsModelDeploymentRequestBody {
        this['ma_instance_count'] = maInstanceCount;
        return this;
    }
    public set maInstanceCount(maInstanceCount: number  | undefined) {
        this['ma_instance_count'] = maInstanceCount;
    }
    public get maInstanceCount(): number | undefined {
        return this['ma_instance_count'];
    }
    public withModelName(modelName: string): CreateOpsModelDeploymentRequestBody {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withModelServiceName(modelServiceName: string): CreateOpsModelDeploymentRequestBody {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withSecretName(secretName: string): CreateOpsModelDeploymentRequestBody {
        this['secret_name'] = secretName;
        return this;
    }
    public set secretName(secretName: string  | undefined) {
        this['secret_name'] = secretName;
    }
    public get secretName(): string | undefined {
        return this['secret_name'];
    }
    public withAgencyName(agencyName: string): CreateOpsModelDeploymentRequestBody {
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