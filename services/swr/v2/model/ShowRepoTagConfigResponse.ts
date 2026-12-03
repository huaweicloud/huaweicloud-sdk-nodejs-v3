import { ImageConfigHistory } from './ImageConfigHistory';
import { ImageConfigRootfs } from './ImageConfigRootfs';
import { ImageContainerConfig } from './ImageContainerConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowRepoTagConfigResponse extends SdkResponse {
    public architecture?: string;
    public config?: ImageContainerConfig;
    public container?: string;
    private 'container_config'?: ImageContainerConfig;
    public created?: string;
    private 'docker_version'?: string;
    public history?: Array<ImageConfigHistory>;
    public os?: string;
    public rootfs?: ImageConfigRootfs;
    public constructor() { 
        super();
    }
    public withArchitecture(architecture: string): ShowRepoTagConfigResponse {
        this['architecture'] = architecture;
        return this;
    }
    public withConfig(config: ImageContainerConfig): ShowRepoTagConfigResponse {
        this['config'] = config;
        return this;
    }
    public withContainer(container: string): ShowRepoTagConfigResponse {
        this['container'] = container;
        return this;
    }
    public withContainerConfig(containerConfig: ImageContainerConfig): ShowRepoTagConfigResponse {
        this['container_config'] = containerConfig;
        return this;
    }
    public set containerConfig(containerConfig: ImageContainerConfig  | undefined) {
        this['container_config'] = containerConfig;
    }
    public get containerConfig(): ImageContainerConfig | undefined {
        return this['container_config'];
    }
    public withCreated(created: string): ShowRepoTagConfigResponse {
        this['created'] = created;
        return this;
    }
    public withDockerVersion(dockerVersion: string): ShowRepoTagConfigResponse {
        this['docker_version'] = dockerVersion;
        return this;
    }
    public set dockerVersion(dockerVersion: string  | undefined) {
        this['docker_version'] = dockerVersion;
    }
    public get dockerVersion(): string | undefined {
        return this['docker_version'];
    }
    public withHistory(history: Array<ImageConfigHistory>): ShowRepoTagConfigResponse {
        this['history'] = history;
        return this;
    }
    public withOs(os: string): ShowRepoTagConfigResponse {
        this['os'] = os;
        return this;
    }
    public withRootfs(rootfs: ImageConfigRootfs): ShowRepoTagConfigResponse {
        this['rootfs'] = rootfs;
        return this;
    }
}