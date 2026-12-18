type Section = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  example?: { label: string; text: string };
};

export type Detail = {
  takeaway: string;
  facts: readonly (readonly [string, string])[];
  sections: readonly Section[];
  references?: readonly (readonly [string, string])[];
};

export const caseStudies: Record<string, Detail> = {
  'document-ai': {
    takeaway: '**Shipped:** procurement workflows could use validated invoice fields rather than interpret the original PDF themselves.',
    facts: [['Status','Shipped'],['My contribution','Invoice extraction and validation'],['Engineering focus','Field-level reliability']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['An invoice is designed to be read by a person. A procurement workflow needs named fields it can compare and use. Raw OCR text is not that interface, and a field that looks plausible is not necessarily correct.']},
      {id:'implementation',title:'What I built',bullets:[
        '**Extraction:** used document AI to turn invoice content into structured values for downstream processing.',
        '**Validation:** kept the checks separate from extraction so rules could be applied to returned values independently of the model.',
        '**Evaluation:** looked at quality at the field level, where missing values and wrong values are different failures and can be investigated separately.',
      ]},
      {id:'tradeoff',title:'The decision that mattered',paragraphs:['I treated extraction as a best-effort step and validation as a separate engineering responsibility. This makes it possible to diagnose whether the model read something incorrectly or the workflow interpreted a returned value incorrectly.'],example:{label:'Illustrative example',text:'If a PDF shows a subtotal and a grand total, finding a numeric string is not enough. A useful evaluation asks whether the right amount landed in the right field.'}},
      {id:'outcome',title:'Outcome and next evidence',paragraphs:['The extraction and validation path shipped as part of procurement processing. **Business value:** downstream steps could consume structured fields instead of rereading the file.'],bullets:['**What I would publish next:** a synthetic invoice set with per-field accuracy, missing-field rates and example failures. No customer documents or private results are shown here.']},
    ],
  },
  'realtime-voice': {
    takeaway: '**Built and demoed:** live voice commands could trigger validated simulator actions. A convincing spoken reply alone did not count as success.',
    facts: [['Status','Built and demoed'],['My contribution','Realtime integration and action validation'],['Engineering focus','Correct actions under failure']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['The interface had to listen, respond naturally and control a simulated system. These are different responsibilities: the model can sound as if it understood a request and still choose the wrong tool or pass the wrong arguments.']},
      {id:'implementation',title:'How the pieces fit',bullets:[
        '**Voice transport:** used WebRTC for the realtime interaction.',
        '**Action boundary:** let the model interpret speech and propose a structured tool call, then validated the action inputs in application code.',
        '**Failure handling:** added explicit retry and failure paths for recoverable issues rather than relying on prompt wording alone.',
      ]},
      {id:'tradeoff',title:'What I chose to verify',paragraphs:['I separated conversational quality from action correctness. The first asks whether the interface is usable; the second asks whether the simulator did what the user requested. A single “good response” score cannot tell those failures apart.'],example:{label:'Illustrative test',text:'A synthetic command specifies an action and a target. Check the actual tool, its arguments and the simulated state. A polite confirmation is not a passing result if any of those are wrong.'}},
      {id:'outcome',title:'Outcome and next evidence',paragraphs:['I demonstrated the end-to-end voice-to-action flow in a simulator. **Scope:** client demo, not a production deployment.'],bullets:['**Next benchmark:** report correct tool selection, argument accuracy, invalid actions blocked and time to first audio separately.']},
    ],
  },
  'agent-reliability': {
    takeaway: '**In progress:** turn routing and tool-call failures into regression checks that do not depend on whether the final reply sounds good.',
    facts: [['Status','In progress'],['My contribution','Behavior and regression coverage'],['Engineering focus','Deterministic checks and traces']],
    sections: [
      {id:'problem',title:'The failure mode',paragraphs:['A prompt change can fix one path and quietly break another. If only the final answer is graded, a fluent response can hide the wrong route, an incorrect action or an unnecessary escalation.']},
      {id:'implementation',title:'What I’m working on',bullets:[
        '**Define the contract:** expected route or tool, key inputs, and when the agent should hand off or do nothing.',
        '**Test separate layers:** use a smoke check for broad availability, targeted regression cases for behavior, and qualitative review where the response cannot be scored with a rule.',
        '**Use the trace to diagnose:** locate whether intent routing, tool arguments, execution or the response caused the failure.',
      ]},
      {id:'tradeoff',title:'What should be deterministic',paragraphs:['When the expected route, identifier or state is known, use code to assert it. Reserve a human or model rubric for genuinely qualitative questions, such as whether a clarification was useful.'],example:{label:'Illustrative test',text:'An ambiguous request should ask one clarification and make no tool call. Assert the absence of a call in code; assess the clarity of the question separately.'}},
      {id:'outcome',title:'Progress and next evidence',paragraphs:['This is ongoing engineering work, not a released standalone evaluation product. The goal is to catch a behavior change before rollout and know which boundary changed.'],bullets:['**Next proof:** replay a synthetic set against baseline and candidate versions, repeat nondeterministic cases and report regressions by category.']},
    ],
    references:[['Engineering note: test the tool call','/articles/tool-calls-beyond-the-transcript']],
  },
  'slack-handoffs': {
    takeaway: '**Working experiment:** agents relay known plans, progress and decisions in Slack. Humans still make new commitments.',
    facts: [['Status','Experiment'],['My contribution','Set up the workflow with my manager'],['Engineering focus','Context sharing and escalation']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['Writing code was not the slowest part of every task. A teammate could be blocked waiting for a decision that had already been made, while the person with the answer had to stop focused work to repeat it in Slack.']},
      {id:'implementation',title:'How the handoff works',bullets:[
        '**Capture:** voice and meeting notes preserve the plan and why a decision was made, not only the final status.',
        '**Relay:** an agent can answer routine questions about current work, an existing plan or the reason behind a choice in a shared Slack channel.',
        '**Escalate:** a new deadline, a blocker requiring judgment or a scope change goes back to the person responsible.',
      ]},
      {id:'tradeoff',title:'The boundary I wanted',paragraphs:['An agent can repeat a decision without acquiring the authority to make a new one. I would rather see a well-placed clarification than a confident answer sourced from an out-of-date note.'],example:{label:'Illustrative handoff',text:'“We planned to review the draft next week” can be relayed as a plan. “We can promise delivery on Tuesday” needs a person to make that commitment.'}},
      {id:'outcome',title:'Result and how I’d measure it',paragraphs:['The setup gave agents a way to exchange routine updates without a person relaying each message. No time-saving or adoption metrics were collected for this write-up.'],bullets:['**Success signal:** fewer interruptions for routine questions, without increasing stale answers, missed escalations or unintended commitments.']},
    ],
    references:[['Engineering note: what a handoff should carry','/articles/handoffs-without-context-switches']],
  },
  'prompt-analyzer': {
    takeaway: '**Built:** inspect a prompt’s estimated token footprint and see where it risks exceeding the selected model’s context budget.',
    facts: [['Status','Public prototype'],['Stack','Vite, FastAPI, tiktoken'],['Engineering focus','Model limits and honest estimates']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['Prompt size is hard to judge visually. Instructions, sample inputs and retrieved text can fit comfortably in a text editor while consuming more context than expected.']},
      {id:'implementation',title:'How it works',bullets:[
        '**Input and API:** the Vite UI sends the prompt and model selection to FastAPI’s tokenizer endpoint.',
        '**Counting:** the service uses a model-specific tokenizer where available and falls back to a generic tokenizer otherwise.',
        '**Feedback:** the UI can show context pressure and the text beyond the configured limit, so a developer understands what to remove rather than seeing only a count.',
      ]},
      {id:'tradeoff',title:'Where the numbers stop being exact',paragraphs:['The current build uses a static context-limit catalog. A fallback tokenizer is an estimate, particularly across model providers. A preflight count is also not the provider’s billed token usage, because the full request can include history, tool definitions and other framing.'],example:{label:'Illustrative budget',text:'On a hypothetical 8,000-token budget, reserve 1,500 for output. If instructions, tools and history use 2,500, that leaves 4,000 for input-specific material. Shorten retrieval before removing information the task cannot work without.'}},
      {id:'outcome',title:'What’s available',paragraphs:['The public project gives a developer early feedback without first making a model call. **Not in the public build:** version comparison, provider-aware estimates and a CLI budget check explored in follow-up work.']},
    ],
    references:[['Claude API: token counting','https://platform.claude.com/docs/en/build-with-claude/token-counting']],
  },
  'meetowl': {
    takeaway: '**Built:** browser-based meeting automation produces a WAV audio artifact that downstream tools can process independently.',
    facts: [['Status','Personal prototype'],['Stack','Node.js, Express, Playwright, Socket.IO'],['Engineering focus','Audio capture and boundaries']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['The browser session and the output artifact have different lifecycles. A downstream tool should not need access to the browser just to work with a completed recording.']},
      {id:'implementation',title:'How it works',bullets:[
        '**Meeting automation:** the Express backend starts a per-meeting child process; Playwright drives Chromium in the worker.',
        '**Audio artifact:** browser MediaRecorder captures WebM/Opus chunks. The worker groups and orders them by meeting, then FFmpeg converts the consolidated recording to WAV.',
        '**Chunk interface:** the Socket.IO handler receives chunks with identifiers and timestamps. Receiving chunks is not the same thing as running live transcription.',
      ]},
      {id:'tradeoff',title:'Why separate capture from processing',paragraphs:['An audio file is a simple handoff format, making offline processing possible without coupling the project to one transcription service. The tradeoff is that post-meeting processing does not satisfy a use case that requires captions in real time.']},
      {id:'outcome',title:'Outcome and production gaps',paragraphs:['This is a prototype for authorized recording and is not a hosted meeting assistant. It does not claim production consent enforcement or retention controls.'],bullets:['**Next:** define session states, capture explicit consent, enforce retention and test browser disconnects and partial recordings.']},
    ],
  },
  'ai-chat': {
    takeaway: '**Built:** ask a question about an uploaded PDF and send retrieved passages, rather than the whole document, to the answer model.',
    facts: [['Status','Public prototype'],['Stack','Angular, FastAPI, PyMuPDF, FAISS'],['Engineering focus','Inspecting retrieval before generation']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['Skimming a long PDF is slow, and placing an entire PDF into a model prompt does not tell you which source material matters. This prototype explores a smaller context chosen for the question.']},
      {id:'implementation',title:'The retrieval pipeline',bullets:[
        '**Parse and split:** extract PDF text with PyMuPDF, then split it into 500-word chunks with a 50-word overlap.',
        '**Embed and index:** use MiniLM embeddings and a per-file, in-memory FAISS index.',
        '**Retrieve and answer:** return up to five candidate passages for the question, then send those and the question to the model.',
      ]},
      {id:'tradeoff',title:'Tradeoffs and failure modes',paragraphs:['A flat in-memory index is straightforward for a prototype, but it is not a durable store. Fixed-size windows can split meaning across section boundaries. A model can also produce an answer when the passages do not contain enough evidence.'],example:{label:'Illustrative evaluation',text:'Label which passage contains a policy exception. If that passage never reaches the model, count a retrieval miss even if the response happens to guess the answer.'}},
      {id:'outcome',title:'What works and what I’d add',paragraphs:['The public prototype demonstrates PDF-backed Q&A. **Not implemented:** OCR for scanned PDFs, durable indexing, verifiable citations or retrieval benchmarks.'],bullets:['**Next:** evaluate recall at five on a labeled set, add evidence links and test abstention on unanswerable questions.']},
    ],
  },
  'tasko': {
    takeaway: '**Built:** a Go terminal task list with JSON persistence and a hard cap of ten retained entries.',
    facts: [['Status','Public CLI'],['Stack','Go, local JSON'],['Engineering focus','Explicit limits and predictable behavior']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['A task list can get long without forcing any decision about what to finish. I wanted a local utility where adding, reviewing and updating tasks stayed simple.']},
      {id:'implementation',title:'What it does',bullets:[
        '**Core workflow:** add, list, update and remove tasks in the terminal; store them in a local JSON file.',
        '**Limit:** the implementation caps retained tasks at ten. Completed items still count until removed.',
        '**Scope:** no service, account or synchronization is needed for the local workflow.',
      ]},
      {id:'tradeoff',title:'The storage tradeoff',paragraphs:['JSON keeps the data easy to inspect and makes sense at this small scale. It does not provide database transactions. IDs are currently tied to list ordering and can change after a deletion; that would be surprising if scripts depended on them.']},
      {id:'outcome',title:'Outcome and next work',paragraphs:['The CLI works as a small local list. The code also makes the next design choices easy to identify.'],bullets:['**Next:** stable IDs, validated status transitions, a cap based only on active tasks, and atomic file replacement to reduce corruption risk.']},
    ],
  },
  'desktop-search-engine': {
    takeaway: '**Built:** index terms from local documents so repeated searches can consult stored data instead of reopening every source file.',
    facts: [['Status','Public Python prototype'],['Stack','Python, SQLite'],['Engineering focus','Indexing versus query-time work']],
    sections: [
      {id:'problem',title:'The problem',paragraphs:['Reading every file for every query repeats extraction work. An index shifts that cost to ingestion and lets users repeat lookups without parsing the same directory again.']},
      {id:'implementation',title:'What I built',bullets:[
        '**Walk and extract:** traverse nested folders and extract text from supported PDFs, DOCX files and text files.',
        '**Store:** persist file metadata and searchable terms in SQLite, with separate records for documents and their indexed values.',
        '**Retrieve:** return matching file paths by exact term or filename search. The current prototype does not implement relevance ranking.',
      ]},
      {id:'tradeoff',title:'The cost of a prebuilt index',paragraphs:['Moving work to ingestion makes queries simpler but introduces freshness and storage costs. A changed or deleted document has to be reconciled with its index entries. A filename substring lookup and an exact indexed-term lookup are also different query paths, so I would benchmark them independently.']},
      {id:'outcome',title:'Outcome and next work',paragraphs:['The current Python implementation demonstrates storing searchable data separately from the source files. **Future work, not a shipped feature:** incremental indexing and a C++/SQLite FTS5 version.'],bullets:['**Next benchmark:** compare cold indexing time, incremental update time, query p95 and memory across a reproducible synthetic corpus.']},
    ],
  },
};

export const articleGuides: Record<string, Detail> = {
  'tool-calls-beyond-the-transcript': {
    takeaway: '**Grade what changed in the application**, not just what the model said it changed.',
    facts: [['Format','Engineering note'],['Example','Synthetic tool trace'],['Key distinction','Task outcome vs. reply quality']],
    sections: [
      {id:'why-transcripts-fall-short',title:'A smooth reply can mask a failure',paragraphs:['Imagine an agent that says it updated the requested draft. The reply looks right. The actual request included two drafts with similar names, and the tool wrote to the wrong one. The text has passed a language test; the task has failed.']},
      {id:'design-the-eval',title:'Define success before running the model',bullets:[
        '**Setup:** seed the application with known data and give the user request a stable fixture ID.',
        '**Check the action:** assert the route or tool, the important arguments and whether the application accepted the call.',
        '**Check the resulting state:** verify the intended draft changed and the other did not. A successful tool return alone is not enough.',
        '**Grade the reply separately:** evaluate whether it communicates the result honestly and asks for useful clarification when needed.',
      ],example:{label:'Synthetic trace',text:'Request: update draft A. Tool called: updateDraft(draft B). Tool result: success. Final reply: “Done.” **Grade:** fail, because the wrong record changed.'}},
      {id:'cover-failure-paths',title:'Add cases that should not take an action',paragraphs:['Some successful outcomes involve no writes. When the target is ambiguous, the correct result may be to ask one useful question. If a call times out after it could have taken effect, reconcile the actual state rather than retry a write blindly.'],bullets:['Test missing arguments, ambiguous requests, failures with no side effect and uncertain outcomes after a timeout.','When more than one execution path is valid, prefer checking required invariants and final state over pinning the entire trace.']},
      {id:'use-it-on-rollouts',title:'Make regressions easy to reproduce',paragraphs:['Replay the same fixtures against a baseline and a candidate configuration. Keep the prompt and model versions with the trace, repeat flaky cases and report failures by category. Use deterministic graders for structured checks and a separate rubric for qualitative response quality.'],bullets:['**Release signal:** review new wrong-action and incorrect-state failures individually. A higher average reply score does not compensate for them.']},
    ],
    references:[['Anthropic: Demystifying evals for AI agents','https://www.anthropic.com/research/demystifying-evals-for-ai-agents'],['OpenAI: Agent evaluations','https://developers.openai.com/api/docs/guides/agent-evals']],
  },
  'report-jobs-that-survive-retries': {
    takeaway: '**One request should produce one published report**, even when clients retry or workers crash. This is a design exercise, not a deployed service.',
    facts: [['Format','System design exercise'],['Example','Monthly purchase report'],['Key tradeoff','Simple queue vs. durable recovery']],
    sections: [
      {id:'start-with-the-contract',title:'Start with the user contract',paragraphs:['A small export can return a file immediately. For a large monthly Excel export, return a job ID promptly, show progress and offer a download once the file is ready. The same user should see an existing request rather than unknowingly starting a duplicate.'],bullets:['**API:** submit a report, read job status and download the completed result. Authorize status and download separately from job creation.','**States:** queued, running, succeeded, failed or cancelled. Bound retries; do not retry invalid input or permanent failures indefinitely.']},
      {id:'dedupe-and-claim',title:'Make retries safe at both boundaries',bullets:[
        '**Client retry:** scope an idempotency key to the caller, store a fingerprint of the normalized request and return the same job ID for a matching retry. Reject key reuse with different parameters.',
        '**Worker retry:** atomically claim the job with a lease and a unique attempt identifier. A lease expiry allows recovery, but it does not make the old worker stop instantly.',
        '**Publish once:** stage the file under an attempt-specific key, validate it, then transactionally write the result reference only if that attempt still owns the lease. Delete orphaned staging files later.',
      ],example:{label:'Crash walkthrough',text:'Worker A uploads a file then crashes before publishing. Worker B takes over and publishes its validated file. If A resumes, its stale attempt cannot overwrite B’s result.'}},
      {id:'publish-and-notify',title:'Notify after publication, not before',paragraphs:['Save a uniquely keyed notification event in the same database transaction as the published result. A separate outbox worker sends notifications. This closes the gap where a report is committed but an email job is never recorded. It does not magically give the email provider exactly-once delivery.'],bullets:['Use a provider idempotency key where supported; otherwise handle uncertain delivery explicitly and document duplicate risk.','If cancellation wins before the publish transaction, suppress release and notification. After publication, do not claim that an already-sent email can be recalled.']},
      {id:'prove-it',title:'How I would test and measure it',bullets:[
        '**Integration cases:** concurrent identical submissions, changed parameters under the same key, worker crash before and after publish, stale lease owner, cancellation racing with publication, and an email timeout.',
        '**Correctness:** generated files open, rows match the request and unauthorized users cannot download another report.',
        '**Operations:** track queue wait and completion p95 separately, along with retry counts, stale-lease recoveries and duplicate notifications. Start with one API and worker backed by a database; add a broker only when the bottleneck justifies it.',
      ]},
    ],
    references:[['Amazon Builders’ Library: Making retries safe with idempotent APIs','https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/'],['AWS Prescriptive Guidance: Transactional outbox pattern','https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html']],
  },
  'handoffs-without-context-switches': {
    takeaway: '**Pass the decision and its reasoning.** A handoff fails if the next person still has to ask what was decided or who needs to act.',
    facts: [['Format','Engineering workflow note'],['Example','Illustrative Slack handoff'],['Key boundary','Context can travel; authority does not']],
    sections: [
      {id:'context-not-chatter',title:'A status update is not a handoff',paragraphs:['“In progress” says almost nothing about what someone should do next. A useful handoff preserves the outcome, the reasoning and any uncertainty so the receiver can act without reconstructing the original conversation.']},
      {id:'minimum-content',title:'What I’d put in every handoff',bullets:[
        '**What changed:** the current state and the next expected action.',
        '**Why it changed:** the decision and the constraint that drove it, with a pointer to the source when possible.',
        '**Who owns the next step:** a named owner or role, and whether timing is confirmed or tentative.',
        '**What is still unknown:** any blocked choice, stale information or unresolved question.',
      ],example:{label:'Illustrative handoff',text:'“The export stays asynchronous because large files exceed the interactive target. The team agreed on polling for the first version. Notifications still need a decision; no delivery date was committed.”'}},
      {id:'escalation',title:'When the agent should stop',paragraphs:['A useful agent can summarize an agreed plan. It should not turn a tentative date into a commitment or infer priorities from a stale note. If sources disagree, the agent should surface the disagreement and ask the person who owns the choice.'],bullets:['**Relay:** already-confirmed status, plan or reasoning.','**Escalate:** new scope, schedule commitments, conflicting sources or real blockers.','**Withhold:** private information that does not belong in the receiving channel.']},
      {id:'measure',title:'Measure interruptions, not Slack messages',paragraphs:['Message volume rewards noise. I would instead count routine questions answered without interruption, check whether answers agree with source notes, and review cases where an agent should have escalated but didn’t. A quiet team is not a success if assumptions are accumulating silently.']},
    ],
    references:[['Related experiment: agent-to-agent Slack handoffs','/projects/slack-handoffs']],
  },
};
