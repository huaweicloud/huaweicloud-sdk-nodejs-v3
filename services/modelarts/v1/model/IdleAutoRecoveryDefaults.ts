

export class IdleAutoRecoveryDefaults {
    public namespaceBlackList?: Array<string>;
    public podBlackList?: Array<string>;
    public excludeDaemonSet?: boolean;
    public maxBlackListItems?: number;
    public constructor() { 
    }
    public withNamespaceBlackList(namespaceBlackList: Array<string>): IdleAutoRecoveryDefaults {
        this['namespaceBlackList'] = namespaceBlackList;
        return this;
    }
    public withPodBlackList(podBlackList: Array<string>): IdleAutoRecoveryDefaults {
        this['podBlackList'] = podBlackList;
        return this;
    }
    public withExcludeDaemonSet(excludeDaemonSet: boolean): IdleAutoRecoveryDefaults {
        this['excludeDaemonSet'] = excludeDaemonSet;
        return this;
    }
    public withMaxBlackListItems(maxBlackListItems: number): IdleAutoRecoveryDefaults {
        this['maxBlackListItems'] = maxBlackListItems;
        return this;
    }
}