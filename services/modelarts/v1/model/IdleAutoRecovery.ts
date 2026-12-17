

export class IdleAutoRecovery {
    public actions?: Array<string>;
    public mode?: string;
    public podBlackList?: Array<string>;
    public namespaceBlackList?: Array<string>;
    public constructor(actions?: Array<string>, mode?: string) { 
        this['actions'] = actions;
        this['mode'] = mode;
    }
    public withActions(actions: Array<string>): IdleAutoRecovery {
        this['actions'] = actions;
        return this;
    }
    public withMode(mode: string): IdleAutoRecovery {
        this['mode'] = mode;
        return this;
    }
    public withPodBlackList(podBlackList: Array<string>): IdleAutoRecovery {
        this['podBlackList'] = podBlackList;
        return this;
    }
    public withNamespaceBlackList(namespaceBlackList: Array<string>): IdleAutoRecovery {
        this['namespaceBlackList'] = namespaceBlackList;
        return this;
    }
}