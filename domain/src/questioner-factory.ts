import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        if (questionerType === 'devops') return new DevOpsQuestioner();
        return new Questioner();
    }
}

