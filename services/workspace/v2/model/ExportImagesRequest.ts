

export class ExportImagesRequest {
    private 'os_type'?: string;
    private 'os_version'?: string;
    private 'image_type'?: string;
    private 'business_type'?: string;
    public platform?: string;
    public architecture?: string;
    private 'package_type'?: string;
    public name?: string;
    public id?: string;
    private 'image_group_id'?: string;
    private 'image_ids'?: string;
    public status?: string;
    private 'enterprise_project_id'?: string;
    private 'period_type'?: number;
    private 'is_gpu'?: boolean;
    private 'support_gpu_type'?: string;
    private 'is_vdi'?: boolean;
    private 'product_id'?: string;
    private 'product_code'?: string;
    private 'flavor_id'?: string;
    public limit?: number;
    public offset?: number;
    private 'agent_version'?: string;
    private 'sort_field'?: string;
    private 'sort_type'?: string;
    public language?: ExportImagesRequestLanguageEnum | string;
    public constructor(imageType?: string) { 
        this['image_type'] = imageType;
    }
    public withOsType(osType: string): ExportImagesRequest {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withOsVersion(osVersion: string): ExportImagesRequest {
        this['os_version'] = osVersion;
        return this;
    }
    public set osVersion(osVersion: string  | undefined) {
        this['os_version'] = osVersion;
    }
    public get osVersion(): string | undefined {
        return this['os_version'];
    }
    public withImageType(imageType: string): ExportImagesRequest {
        this['image_type'] = imageType;
        return this;
    }
    public set imageType(imageType: string  | undefined) {
        this['image_type'] = imageType;
    }
    public get imageType(): string | undefined {
        return this['image_type'];
    }
    public withBusinessType(businessType: string): ExportImagesRequest {
        this['business_type'] = businessType;
        return this;
    }
    public set businessType(businessType: string  | undefined) {
        this['business_type'] = businessType;
    }
    public get businessType(): string | undefined {
        return this['business_type'];
    }
    public withPlatform(platform: string): ExportImagesRequest {
        this['platform'] = platform;
        return this;
    }
    public withArchitecture(architecture: string): ExportImagesRequest {
        this['architecture'] = architecture;
        return this;
    }
    public withPackageType(packageType: string): ExportImagesRequest {
        this['package_type'] = packageType;
        return this;
    }
    public set packageType(packageType: string  | undefined) {
        this['package_type'] = packageType;
    }
    public get packageType(): string | undefined {
        return this['package_type'];
    }
    public withName(name: string): ExportImagesRequest {
        this['name'] = name;
        return this;
    }
    public withId(id: string): ExportImagesRequest {
        this['id'] = id;
        return this;
    }
    public withImageGroupId(imageGroupId: string): ExportImagesRequest {
        this['image_group_id'] = imageGroupId;
        return this;
    }
    public set imageGroupId(imageGroupId: string  | undefined) {
        this['image_group_id'] = imageGroupId;
    }
    public get imageGroupId(): string | undefined {
        return this['image_group_id'];
    }
    public withImageIds(imageIds: string): ExportImagesRequest {
        this['image_ids'] = imageIds;
        return this;
    }
    public set imageIds(imageIds: string  | undefined) {
        this['image_ids'] = imageIds;
    }
    public get imageIds(): string | undefined {
        return this['image_ids'];
    }
    public withStatus(status: string): ExportImagesRequest {
        this['status'] = status;
        return this;
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): ExportImagesRequest {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withPeriodType(periodType: number): ExportImagesRequest {
        this['period_type'] = periodType;
        return this;
    }
    public set periodType(periodType: number  | undefined) {
        this['period_type'] = periodType;
    }
    public get periodType(): number | undefined {
        return this['period_type'];
    }
    public withIsGpu(isGpu: boolean): ExportImagesRequest {
        this['is_gpu'] = isGpu;
        return this;
    }
    public set isGpu(isGpu: boolean  | undefined) {
        this['is_gpu'] = isGpu;
    }
    public get isGpu(): boolean | undefined {
        return this['is_gpu'];
    }
    public withSupportGpuType(supportGpuType: string): ExportImagesRequest {
        this['support_gpu_type'] = supportGpuType;
        return this;
    }
    public set supportGpuType(supportGpuType: string  | undefined) {
        this['support_gpu_type'] = supportGpuType;
    }
    public get supportGpuType(): string | undefined {
        return this['support_gpu_type'];
    }
    public withIsVdi(isVdi: boolean): ExportImagesRequest {
        this['is_vdi'] = isVdi;
        return this;
    }
    public set isVdi(isVdi: boolean  | undefined) {
        this['is_vdi'] = isVdi;
    }
    public get isVdi(): boolean | undefined {
        return this['is_vdi'];
    }
    public withProductId(productId: string): ExportImagesRequest {
        this['product_id'] = productId;
        return this;
    }
    public set productId(productId: string  | undefined) {
        this['product_id'] = productId;
    }
    public get productId(): string | undefined {
        return this['product_id'];
    }
    public withProductCode(productCode: string): ExportImagesRequest {
        this['product_code'] = productCode;
        return this;
    }
    public set productCode(productCode: string  | undefined) {
        this['product_code'] = productCode;
    }
    public get productCode(): string | undefined {
        return this['product_code'];
    }
    public withFlavorId(flavorId: string): ExportImagesRequest {
        this['flavor_id'] = flavorId;
        return this;
    }
    public set flavorId(flavorId: string  | undefined) {
        this['flavor_id'] = flavorId;
    }
    public get flavorId(): string | undefined {
        return this['flavor_id'];
    }
    public withLimit(limit: number): ExportImagesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ExportImagesRequest {
        this['offset'] = offset;
        return this;
    }
    public withAgentVersion(agentVersion: string): ExportImagesRequest {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withSortField(sortField: string): ExportImagesRequest {
        this['sort_field'] = sortField;
        return this;
    }
    public set sortField(sortField: string  | undefined) {
        this['sort_field'] = sortField;
    }
    public get sortField(): string | undefined {
        return this['sort_field'];
    }
    public withSortType(sortType: string): ExportImagesRequest {
        this['sort_type'] = sortType;
        return this;
    }
    public set sortType(sortType: string  | undefined) {
        this['sort_type'] = sortType;
    }
    public get sortType(): string | undefined {
        return this['sort_type'];
    }
    public withLanguage(language: ExportImagesRequestLanguageEnum | string): ExportImagesRequest {
        this['language'] = language;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExportImagesRequestLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
