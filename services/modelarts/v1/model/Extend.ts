

export class Extend {
    public field?: string;
    public cn?: string;
    private 'des_cn'?: string;
    public en?: string;
    private 'des_en'?: string;
    public unit?: string;
    public constructor() { 
    }
    public withField(field: string): Extend {
        this['field'] = field;
        return this;
    }
    public withCn(cn: string): Extend {
        this['cn'] = cn;
        return this;
    }
    public withDesCn(desCn: string): Extend {
        this['des_cn'] = desCn;
        return this;
    }
    public set desCn(desCn: string  | undefined) {
        this['des_cn'] = desCn;
    }
    public get desCn(): string | undefined {
        return this['des_cn'];
    }
    public withEn(en: string): Extend {
        this['en'] = en;
        return this;
    }
    public withDesEn(desEn: string): Extend {
        this['des_en'] = desEn;
        return this;
    }
    public set desEn(desEn: string  | undefined) {
        this['des_en'] = desEn;
    }
    public get desEn(): string | undefined {
        return this['des_en'];
    }
    public withUnit(unit: string): Extend {
        this['unit'] = unit;
        return this;
    }
}