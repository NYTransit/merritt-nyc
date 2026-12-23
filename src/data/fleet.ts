export interface FleetAgent {
  id: string;
  name: string;
  role: string;
  specialty: string;
  description: string;
  inputs: string[];
  outputs: string[];
  example: string;
  lesson: string;
  next: string;
}

export const agents: FleetAgent[] = [
  {
    id: 'captain-orbit', name: 'Captain Orbit', role: 'Engineering lead',
    specialty: 'Coordinates the mission',
    description: 'Captain Orbit manages the task queue and moves work between specialists. The coordinator keeps each job bounded, tracks its state and brings the results back for review.',
    inputs: ['Ideas and queued tasks', 'Project policies and available tools'],
    outputs: ['Assigned work', 'A traceable task status'],
    example: 'An idea enters the queue. Orbit routes it to Compass for scoping, then schedules the implementation and checks.',
    lesson: 'A reliable handoff needs a clear owner and a recorded outcome.',
    next: 'compass',
  },
  {
    id: 'compass', name: 'Compass', role: 'Product lead',
    specialty: 'Turns ideas into direction',
    description: 'Compass translates an idea into a small, testable product increment. It identifies the user problem and writes acceptance criteria that the rest of the crew can follow.',
    inputs: ['A product idea', 'Relevant product context'],
    outputs: ['A focused problem statement', 'Acceptance criteria'],
    example: 'For a resume feature, Compass defines what a user should see when returning to an unfinished session.',
    lesson: 'Specific acceptance criteria make it easier to distinguish progress from activity.',
    next: 'pixel',
  },
  {
    id: 'pixel', name: 'Pixel', role: 'Product designer',
    specialty: 'Shapes usable experiences',
    description: 'Pixel reviews interface changes for clarity, accessibility and consistency. Its guidance focuses on the user journey and can be checked in the resulting change.',
    inputs: ['A scoped UI task', 'Relevant interface source'],
    outputs: ['Usability guidance', 'Accessibility considerations'],
    example: 'Pixel suggests that a navigation control communicate its active state to assistive technology.',
    lesson: 'A visual cue should have an accessible equivalent.',
    next: 'forge',
  },
  {
    id: 'forge', name: 'Forge', role: 'Muse developer',
    specialty: 'Builds bounded changes',
    description: 'Forge uses the local Muse coding model to draft focused source changes. The coordinator validates the proposed edit and places it in an isolated worktree for review.',
    inputs: ['A scoped task and criteria', 'A bounded source excerpt'],
    outputs: ['A proposed code change', 'A reviewable patch'],
    example: 'Forge drafts a small change that adds an accessible current-page indication to navigation.',
    lesson: 'Small, isolated edits are easier to inspect and validate.',
    next: 'checkmate',
  },
  {
    id: 'checkmate', name: 'Checkmate', role: 'QA engineer',
    specialty: 'Checks the mechanics',
    description: 'Checkmate runs deterministic checks on proposed changes. The current workflow checks patch integrity and source syntax, and records the limits of those checks.',
    inputs: ['The proposed patch', 'Changed source'],
    outputs: ['Validation results', 'Explicit coverage limits'],
    example: 'Checkmate parses a changed TypeScript file and checks that the patch has no whitespace errors.',
    lesson: 'A syntax pass is useful evidence, while runtime behavior still needs tests.',
    next: 'lens',
  },
  {
    id: 'lens', name: 'Lens', role: 'Code reviewer',
    specialty: 'Reviews the evidence',
    description: 'Lens independently compares the diff with the requested outcome and validation results. It records a review decision and explains its reasoning.',
    inputs: ['The diff and acceptance criteria', 'Validation results'],
    outputs: ['A review decision', 'A concise review rationale'],
    example: 'Lens checks whether the proposed accessibility attribute follows the existing active-state logic.',
    lesson: 'Review should connect each change to the original acceptance criteria.',
    next: 'scribe',
  },
  {
    id: 'scout', name: 'Scout', role: 'Discovery reviewer',
    specialty: 'Finds useful opportunities',
    description: 'Scout examines a bounded portion of source for concrete improvement opportunities. Findings need source evidence before they can enter the queue.',
    inputs: ['A selected source file', 'Discovery guidelines'],
    outputs: ['An evidence-backed proposal', 'Or no finding when evidence is weak'],
    example: 'Scout notices an interface control whose state is only conveyed visually and suggests a focused review.',
    lesson: 'Evidence makes discovery actionable and reduces speculative work.',
    next: 'compass',
  },
  {
    id: 'scribe', name: 'Scribe', role: 'Knowledge curator',
    specialty: 'Preserves useful lessons',
    description: 'Scribe records review evidence and short reusable engineering lessons. Lessons can inform later tasks, with their origin retained for review.',
    inputs: ['Reviewed outcomes', 'Reusable observations'],
    outputs: ['A recorded review trail', 'A short shared lesson'],
    example: 'Scribe records a general lesson about communicating dynamic state accessibly.',
    lesson: 'Keep reusable lessons general and link them to their evidence.',
    next: 'captain-orbit',
  },
  {
    id: 'gearbox', name: 'Gearbox', role: 'Tooling steward',
    specialty: 'Keeps tools ready',
    description: 'Gearbox inventories local prerequisites and provisions an approved parser when needed. System tools and unreviewed installation commands remain outside automatic provisioning.',
    inputs: ['Tool requirements', 'Local tool inventory'],
    outputs: ['A readiness report', 'Approved local provisioning'],
    example: 'Gearbox checks for the TypeScript parser and prepares the approved local copy if it is missing.',
    lesson: 'Check for existing tools before installing anything new.',
    next: 'captain-orbit',
  },
];

export const exampleActivity = [
  { agent: 'compass', title: 'Scoped a product idea', detail: 'Turned a broad request into a testable increment.' },
  { agent: 'forge', title: 'Drafted a focused change', detail: 'Prepared an isolated patch for the review workflow.' },
  { agent: 'checkmate', title: 'Checked a proposed patch', detail: 'Verified syntax and recorded the checks performed.' },
];

export const infrastructure = [
  { name: 'Coordinator and queue', detail: 'A local coordinator tracks jobs in SQLite and schedules bounded work one step at a time.' },
  { name: 'Model routing', detail: 'The local MCP router directs coding to Muse and planning or review to a reasoning model. Admission controls limit concurrent inference.' },
  { name: 'Git isolation', detail: 'Filtered source snapshots and separate Git worktrees keep proposed edits isolated. Review branches preserve changes for inspection.' },
  { name: 'Validation and review', detail: 'Deterministic patch and syntax checks run before an independent model review. Human review and integration remain separate steps.' },
  { name: 'Shared knowledge', detail: 'Project notes, role playbooks and short lessons provide context across runs. Lessons carry task provenance and are treated as suggestions.' },
  { name: 'Read-only dashboard', detail: 'A private dashboard reads fleet state and displays activity. The educational pages are static and have no connection to the live fleet.' },
];
