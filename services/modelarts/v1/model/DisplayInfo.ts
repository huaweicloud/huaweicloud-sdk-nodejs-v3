

export class DisplayInfo {
    private 'zh_CN'?: string;
    private 'en_US'?: string;
    public constructor() { 
    }
    public withZhCN(zhCN: string): DisplayInfo {
        this['zh_CN'] = zhCN;
        return this;
    }
    public set zhCN(zhCN: string  | undefined) {
        this['zh_CN'] = zhCN;
    }
    public get zhCN(): string | undefined {
        return this['zh_CN'];
    }
    public withEnUS(enUS: string): DisplayInfo {
        this['en_US'] = enUS;
        return this;
    }
    public set enUS(enUS: string  | undefined) {
        this['en_US'] = enUS;
    }
    public get enUS(): string | undefined {
        return this['en_US'];
    }
}