

export class NodeFragmentation {
    public totalNodes?: number;
    public partiallyAllocatedNodes?: number;
    public idleNodes?: number;
    public fullyAllocatedNodes?: number;
    public totalCards?: string;
    public usedCards?: string;
    public fragmentCards?: string;
    public idleNodeCards?: string;
    public nodePool?: string;
    public constructor() { 
    }
    public withTotalNodes(totalNodes: number): NodeFragmentation {
        this['totalNodes'] = totalNodes;
        return this;
    }
    public withPartiallyAllocatedNodes(partiallyAllocatedNodes: number): NodeFragmentation {
        this['partiallyAllocatedNodes'] = partiallyAllocatedNodes;
        return this;
    }
    public withIdleNodes(idleNodes: number): NodeFragmentation {
        this['idleNodes'] = idleNodes;
        return this;
    }
    public withFullyAllocatedNodes(fullyAllocatedNodes: number): NodeFragmentation {
        this['fullyAllocatedNodes'] = fullyAllocatedNodes;
        return this;
    }
    public withTotalCards(totalCards: string): NodeFragmentation {
        this['totalCards'] = totalCards;
        return this;
    }
    public withUsedCards(usedCards: string): NodeFragmentation {
        this['usedCards'] = usedCards;
        return this;
    }
    public withFragmentCards(fragmentCards: string): NodeFragmentation {
        this['fragmentCards'] = fragmentCards;
        return this;
    }
    public withIdleNodeCards(idleNodeCards: string): NodeFragmentation {
        this['idleNodeCards'] = idleNodeCards;
        return this;
    }
    public withNodePool(nodePool: string): NodeFragmentation {
        this['nodePool'] = nodePool;
        return this;
    }
}