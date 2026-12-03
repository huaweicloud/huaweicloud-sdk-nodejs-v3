

export class UpdateCustomVersionConfigReq {
    private 'custom_release_note'?: string;
    private 'version_download_url'?: string;
    public constructor(customReleaseNote?: string) { 
        this['custom_release_note'] = customReleaseNote;
    }
    public withCustomReleaseNote(customReleaseNote: string): UpdateCustomVersionConfigReq {
        this['custom_release_note'] = customReleaseNote;
        return this;
    }
    public set customReleaseNote(customReleaseNote: string  | undefined) {
        this['custom_release_note'] = customReleaseNote;
    }
    public get customReleaseNote(): string | undefined {
        return this['custom_release_note'];
    }
    public withVersionDownloadUrl(versionDownloadUrl: string): UpdateCustomVersionConfigReq {
        this['version_download_url'] = versionDownloadUrl;
        return this;
    }
    public set versionDownloadUrl(versionDownloadUrl: string  | undefined) {
        this['version_download_url'] = versionDownloadUrl;
    }
    public get versionDownloadUrl(): string | undefined {
        return this['version_download_url'];
    }
}