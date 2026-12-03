

export class AgentLogContent {
    public content?: string;
    private 'line_num'?: string;
    public labels?: { [key: string]: string; };
    public constructor() { 
    }
    public withContent(content: string): AgentLogContent {
        this['content'] = content;
        return this;
    }
    public withLineNum(lineNum: string): AgentLogContent {
        this['line_num'] = lineNum;
        return this;
    }
    public set lineNum(lineNum: string  | undefined) {
        this['line_num'] = lineNum;
    }
    public get lineNum(): string | undefined {
        return this['line_num'];
    }
    public withLabels(labels: { [key: string]: string; }): AgentLogContent {
        this['labels'] = labels;
        return this;
    }
}