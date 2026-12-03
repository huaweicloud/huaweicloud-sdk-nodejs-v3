

export class ListCoreGatewaySupportedServicesItem {
    public name?: string;
    private 'description_zh'?: string;
    private 'description_en'?: string;
    public constructor(name?: string, descriptionZh?: string, descriptionEn?: string) { 
        this['name'] = name;
        this['description_zh'] = descriptionZh;
        this['description_en'] = descriptionEn;
    }
    public withName(name: string): ListCoreGatewaySupportedServicesItem {
        this['name'] = name;
        return this;
    }
    public withDescriptionZh(descriptionZh: string): ListCoreGatewaySupportedServicesItem {
        this['description_zh'] = descriptionZh;
        return this;
    }
    public set descriptionZh(descriptionZh: string  | undefined) {
        this['description_zh'] = descriptionZh;
    }
    public get descriptionZh(): string | undefined {
        return this['description_zh'];
    }
    public withDescriptionEn(descriptionEn: string): ListCoreGatewaySupportedServicesItem {
        this['description_en'] = descriptionEn;
        return this;
    }
    public set descriptionEn(descriptionEn: string  | undefined) {
        this['description_en'] = descriptionEn;
    }
    public get descriptionEn(): string | undefined {
        return this['description_en'];
    }
}