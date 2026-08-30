"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const platformQuestions = [
    {
        setup: 'Your contract promises 99.9 percent uptime to the customer.',
        question: 'Where should the internal target sit?',
        a: 'At the contract',
        b: 'Below the contract',
        c: 'Above the contract',
        d: 'At one hundred',
        e: 'Unset entirely',
        f: 'Per customer',
        mmr: 350,
        tags: ['SRE', 'Reliability'],
        explanation: 'The internal objective is set stricter than the contractual one so you breach your own number first ' +
            'and have room to react before anyone outside notices. A target set at the contract gives no warning, and one ' +
            'set below it guarantees the contract breaks before the alarm does. Aiming at a hundred percent is a different ' +
            'error: it removes the budget that makes shipping possible at all.'
    },
    {
        setup: 'Your service has burned ninety percent of its error budget with a month of the quarter left.',
        question: 'What should change?',
        a: 'Nothing yet',
        b: 'Budget increase',
        c: 'Shipping pause',
        d: 'Objective decrease',
        e: 'Total freeze',
        f: 'More alerting',
        mmr: 350,
        tags: ['SRE', 'Delivery'],
        explanation: 'The budget exists to make the trade explicit: while it lasts you may spend it on shipping, and when ' +
            'it runs low reliability work takes priority until it recovers. Stopping every deploy is the overreaction and ' +
            'blocks the fixes too. Raising the budget or lowering the objective removes the signal instead of responding ' +
            'to it, which is the tempting move because it makes the dashboard green.'
    },
    {
        setup: 'A leader asks why the DevOps rollout stalled when every tool was bought and installed.',
        question: 'What most commonly blocks adoption?',
        a: 'Tooling gaps',
        b: 'Budget limits',
        c: 'Organisational culture',
        d: 'Vendor support',
        e: 'Hardware capacity',
        f: 'Licence terms',
        mmr: 350,
        tags: ['DevOps Culture', 'Delivery'],
        explanation: 'Reviews of adoption put organisational culture at the front of what hinders it, alongside technical ' +
            'infrastructure gaps, skill gaps and compliance requirements. The success factors span technical, ' +
            'organisational and social dimensions together, and team collaboration and communication is the capability most ' +
            'consistently reinforced across the literature. Tools are the part you can buy, which is why they get bought first.'
    },
    {
        setup: 'Six teams have each hand-rolled retries, mutual TLS and tracing inside their own services.',
        question: 'What consolidates those concerns?',
        a: 'A shared library',
        b: 'A single gateway',
        c: 'A service mesh',
        d: 'A message broker',
        e: 'A config server',
        f: 'A monorepo',
        mmr: 350,
        tags: ['Microservices', 'Network Security'],
        explanation: 'A mesh moves retries, transport security and tracing into the infrastructure layer, so the behaviour ' +
            'is consistent across services and nobody edits application code to change it. A shared library is the closest ' +
            'wrong answer and the one most teams try first: it works and it still requires every service to upgrade and ' +
            'redeploy, which is where consistency quietly breaks down.'
    },
    {
        setup: 'After an outage a manager asks who pushed the bad change.',
        question: 'Why is naming the person costly?',
        a: 'It is unfair',
        b: 'It wastes time',
        c: 'It suppresses learning',
        d: 'It breaks policy',
        e: 'It slows recovery',
        f: 'It duplicates effort',
        mmr: 350,
        tags: ['DevOps Culture', 'Reliability'],
        explanation: 'Psychological safety predicts team learning behaviour and team performance, with learning behaviour ' +
            'carrying the effect, and in agile teams it is what makes developers willing to admit mistakes and take ' +
            'initiative on quality. A retrospective that assigns fault teaches everyone present to disclose less next ' +
            'time. The output that helps is contributing factors and owned actions, which needs the same safety to produce.'
    },
    {
        setup: 'Someone edits a deployment by hand at two in the morning and the change vanishes twenty minutes later.',
        question: 'What is running?',
        a: 'A cron job',
        b: 'An admission webhook',
        c: 'A reconciler',
        d: 'An autoscaler',
        e: 'A backup restore',
        f: 'A rolling update',
        mmr: 350,
        tags: ['Infrastructure as Code', 'Kubernetes'],
        explanation: 'A reconciler continuously compares the cluster against the definition in version control and puts it ' +
            'back when the two differ. The manual edit was never rejected, which is what an admission webhook would have ' +
            'done; it was accepted and then undone. That is the property being bought: the repository is the state, and ' +
            'anything not in it is temporary by design.'
    },
    {
        setup: 'You run forty HTTP services, each with its own cloud load balancer, and the bill is climbing.',
        question: 'What reduces the balancer count?',
        a: 'Fewer replicas',
        b: 'Node ports',
        c: 'Ingress routing',
        d: 'Service mesh',
        e: 'Smaller instances',
        f: 'Reserved pricing',
        mmr: 350,
        tags: ['Kubernetes', 'Cost'],
        explanation: 'A single ingress fronts many services and routes by host and path, so forty provisioned load ' +
            'balancers become one. Node ports also avoid the per-service balancer and give up the managed routing and TLS ' +
            'that made the balancers worth having. Reserved pricing pays less for the same forty, which is a discount ' +
            'rather than a fix.'
    },
    {
        setup: 'Checkout takes eight seconds, crosses nine services, and nobody can say which one is slow.',
        question: 'What is missing?',
        a: 'More logging',
        b: 'Better metrics',
        c: 'Distributed tracing',
        d: 'Longer retention',
        e: 'More dashboards',
        f: 'Load testing',
        mmr: 350,
        tags: ['Observability', 'Microservices'],
        explanation: 'Tracing follows one request across every service it touches and times each hop, which is the only one ' +
            'of these that answers "which of the nine". Metrics tell you each service\'s aggregate latency and cannot ' +
            'attribute this request. Logs hold the detail and no thread connecting them. More of either is the natural ' +
            'response and does not produce the missing view.'
    },
    {
        setup: 'Two servers built from the same script have drifted apart after a year of patching.',
        question: 'What prevents that drift?',
        a: 'Stricter change control',
        b: 'More frequent patching',
        c: 'Replacing not patching',
        d: 'Configuration audits',
        e: 'Longer test cycles',
        f: 'Identical hardware',
        mmr: 350,
        tags: ['Infrastructure as Code', 'Reliability'],
        explanation: 'Every in-place change is a chance for two machines to diverge, and a year of them guarantees it. ' +
            'Building a new image and replacing the server means the running state always came from a definition someone ' +
            'can read. Audits detect drift after it exists and change control slows how fast it accumulates; neither ' +
            'removes the mechanism that creates it.'
    },
    {
        setup: 'One malformed message keeps failing, retrying, and blocking the queue behind it.',
        question: 'Where should the message go?',
        a: 'Back to queue',
        b: 'Back to sender',
        c: 'Into a sideline',
        d: 'Into the logs',
        e: 'To queue front',
        f: 'Deleted entirely',
        mmr: 350,
        tags: ['Messaging', 'Reliability'],
        explanation: 'Once its retries are exhausted the message moves aside to a dead-letter queue, so the rest of the ' +
            'work flows and the bad message is still there to investigate. Discarding it unblocks the queue and destroys ' +
            'the evidence, which is the fast answer and the one that makes the next occurrence unexplainable. Returning it ' +
            'to the queue is what is already happening and is why nothing else is moving.'
    }
];
exports.default = platformQuestions;
