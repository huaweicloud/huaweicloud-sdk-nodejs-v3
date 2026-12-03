

export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo {
    public benchmark?: string;
    private 'user_manual_url'?: string;
    public vendor?: string;
    private 'vendor_url'?: string;
    public constructor() { 
    }
    public withBenchmark(benchmark: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo {
        this['benchmark'] = benchmark;
        return this;
    }
    public withUserManualUrl(userManualUrl: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo {
        this['user_manual_url'] = userManualUrl;
        return this;
    }
    public set userManualUrl(userManualUrl: string  | undefined) {
        this['user_manual_url'] = userManualUrl;
    }
    public get userManualUrl(): string | undefined {
        return this['user_manual_url'];
    }
    public withVendor(vendor: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo {
        this['vendor'] = vendor;
        return this;
    }
    public withVendorUrl(vendorUrl: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo {
        this['vendor_url'] = vendorUrl;
        return this;
    }
    public set vendorUrl(vendorUrl: string  | undefined) {
        this['vendor_url'] = vendorUrl;
    }
    public get vendorUrl(): string | undefined {
        return this['vendor_url'];
    }
}