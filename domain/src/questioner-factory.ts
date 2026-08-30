import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';
import { AgileQuestioner } from './agile-questioner.js';
import { SecurityQuestioner } from './security-questioner.js';
import { DSAQuestioner } from './dsa-questioner.js';
import { FrontendQuestioner } from './frontend-questioner.js';
import { CodeQualityQuestioner } from './code-quality-questioner.js';
import { CleanCodeBookQuestioner } from './clean-code-book-questioner.js';
import { SoftwareTestingQuestioner } from './software-testing-questioner.js';
import { WorkStyleQuestioner } from './work-style-questioner.js';
import { LeadershipQuestioner } from './leadership-questioner.js';
import { FolkloreQuestioner } from './folklore-questioner.js';
import { GradeTheClaimQuestioner } from './grade-the-claim-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        if (questionerType === 'devops') return new DevOpsQuestioner();
        if (questionerType === 'agile') return new AgileQuestioner();
        if (questionerType === 'security') return new SecurityQuestioner();
        if (questionerType === 'dsa') return new DSAQuestioner();
        if (questionerType === 'frontend') return new FrontendQuestioner();
        if (questionerType === 'code-quality') return new CodeQualityQuestioner();
        if (questionerType === 'clean-code-book') return new CleanCodeBookQuestioner();
        if (questionerType === 'software-testing') return new SoftwareTestingQuestioner();
        if (questionerType === 'work-style') return new WorkStyleQuestioner();
        if (questionerType === 'leadership') return new LeadershipQuestioner();
        if (questionerType === 'folklore') return new FolkloreQuestioner();
        if (questionerType === 'grade-the-claim') return new GradeTheClaimQuestioner();
        return new Questioner();
    }
}

