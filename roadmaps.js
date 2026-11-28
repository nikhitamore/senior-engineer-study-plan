function stage(title, entries, level = 'Core') {
  return { title, level, entries: entries.trim().split('\n').map(line => line.split(' | ')) };
}

export const roadmaps = [
  {
    id: 'javascript-roadmap', group: 'Frontend', title: 'JavaScript Roadmap',
    overview: 'Start with how values and functions behave. Then study async execution and the browser APIs that React code relies on.',
    practice: ['javascript-fundamentals', 'javascript-async-browser', 'big-o'],
    ready: 'Predict the result of a closure, an object copy, and a promise timing example. Then explain how you would stop stale search results from overwriting newer results.',
    references: [['MDN JavaScript Guide', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide']],
    stages: [
      stage('Language basics', `
Values and types | Primitive types, objects, typeof, null, undefined, and NaN.
Declarations and scope | let, const, var, block scope, function scope, and shadowing.
Hoisting and temporal dead zone | Function declarations, var initialization, and accessing let or const before initialization.
Equality | Strict equality, coercive equality, Object.is, reference identity, and NaN.
Type conversion | Explicit string and number conversion, truthy and falsy values, and common coercion surprises.
Control flow | if, switch, for, for...of, early returns, and guard clauses.
Defaulting | Optional chaining, nullish coalescing, logical OR, and defaults that preserve zero and false.
`),
      stage('Functions and objects', `
Function forms | Declarations, expressions, arrow functions, default parameters, rest parameters, and callback arguments.
Closures | Lexical scope, independent state, captured bindings, and stale closures.
The this binding | Method calls, detached callbacks, lexical this in arrow functions, bind, call, and apply.
Object properties | Property lookup, computed keys, optional fields, and own versus inherited properties.
Object composition | Destructuring, object spread, shallow copies, and immutable nested updates.
Prototypes and classes | Prototype lookup, instance methods, constructors, extends, and composition versus inheritance.
Modules | Named and default exports, import boundaries, and basic ES module behavior.
Errors | throw, try/catch/finally, Error, error causes, and propagation across async calls.
`),
      stage('Collections and transformations', `
Arrays | Index access, insertion and removal, mutation, and when a copy is needed.
Array.map | Transform each element and return a new array.
Array.filter | Keep matching elements.
Array.find and findIndex | Find the first match or its index and handle no match.
Array.some and every | Short-circuit checks and behavior on empty arrays.
Array.reduce | Accumulator, initial value, and using a loop when it is clearer.
Array.sort and toSorted | Numeric comparators, tie-breaking, and mutating versus nonmutating sorting.
Map | Key identity, lookup, frequency counting, and when to prefer a map to an object.
Set | Membership, deduplication, and object identity.
`),
      stage('Asynchronous JavaScript', `
Call stack and runtime | Synchronous execution and where the environment performs async work.
Tasks and microtasks | Timer callbacks, promise continuations, and predicting output order.
Promises | Pending, fulfilled, rejected, chaining, and where thrown errors go.
Async and await | Returning versus awaiting a promise and handling rejection.
Promise.all | Aggregate success, early rejection, and lack of automatic cancellation.
Promise.allSettled | Partial outcomes and input order.
Promise.any and Promise.race | First fulfillment versus first settlement.
Cancellation | AbortController, deadlines, cleanup, and ignoring stale responses.
`),
      stage('Browser essentials', `
DOM events | Capturing, bubbling, delegation, default behavior, and listener cleanup.
Fetch | HTTP errors versus network errors, response parsing, and cancellation.
Search and input timing | Debouncing, throttling, and request races.
Browser storage | Cookies, localStorage, sessionStorage, and IndexedDB scope and lifetime.
Browser networking | Same-origin policy, CORS, caching headers, and using network tools.
`),
    ],
  },
  {
    id: 'react-roadmap', group: 'Frontend', title: 'React Roadmap',
    overview: 'Study in order from components to production behavior. Learn the class lifecycle methods for legacy code and interviews, then practice how function components synchronize with external systems.',
    practice: ['react-fundamentals', 'react-hooks-state', 'react-production', 'frontend-architecture', 'react'],
    ready: 'Be able to explain why a component rendered, which state was preserved, when effect cleanup runs, and how you would diagnose a slow or incorrect screen. Build one filterable list and one form without relying on unnecessary effects.',
    references: [
      ['React Learn', 'https://react.dev/learn'],
      ['Class component lifecycle methods', 'https://react.dev/reference/react/Component'],
      ['Built-in React Hooks', 'https://react.dev/reference/react/hooks'],
    ],
    stages: [
      stage('Components and JSX', `
Function components | Component purity, JSX expressions, fragments, and returning null.
Props | Passing inputs and callbacks, read-only props, and prop defaults.
Composition | Children, reusable layout, lifting behavior into components, and keeping boundaries small.
Conditional rendering | Loading, empty, success, and error states. Know the zero-and-logical-AND pitfall.
Lists | Rendering arrays, stable keys, reordering, insertion, and deletion.
React events | Passing versus calling handlers, propagation, preventing defaults, and form submission.
`),
      stage('Rendering and state', `
Render and commit | What triggers rendering, what React calculates, and when the DOM changes.
Reconciliation and identity | How element type, keys, and position affect reuse and resetting.
State snapshots | Why handlers and closures see the values from their render.
State queues and batching | Replacement updates versus functional updaters.
Immutable state updates | Updating objects and arrays without mutating a previous render’s state.
State ownership | Local state, lifting state, controlled components, and a single source of truth.
Derived state | Calculate values during render when possible. Know when storing a second copy causes drift.
Preserving and resetting state | Use position and keys deliberately when switching between forms or users.
`),
      stage('Class component lifecycle methods', `
Mounting | constructor initializes state, render calculates UI, and componentDidMount can set up a subscription after mount.
getDerivedStateFromProps | A rarely needed static method invoked before render on mount and updates. Know why deriving UI directly from props is usually simpler.
shouldComponentUpdate | An update optimization. Understand what returning false does and why correctness should never depend on it.
getSnapshotBeforeUpdate | Capture DOM information before React changes it, such as scroll position, and pass the snapshot to componentDidUpdate.
componentDidUpdate | Synchronize after an update. Compare previous props or state before changing subscriptions or calling setState.
Unmounting | componentWillUnmount and undoing timers, listeners, and subscriptions.
Errors and boundaries | static getDerivedStateFromError supplies fallback state, and componentDidCatch can report errors.
Class state and setState | Partial merge, updater function, callback, and how the setter differs from useState.
Legacy methods | Recognize UNSAFE_componentWillMount, UNSAFE_componentWillReceiveProps, and UNSAFE_componentWillUpdate in existing code.
Migration | Rebuild setup, resynchronization, and cleanup around the external system instead of mechanically renaming lifecycle methods.
`, 'Legacy code and interviews'),
      stage('Essential hooks', `
Rules of Hooks | Call ordinary hooks at the top level of a function component or custom hook. Understand stable call order.
useState | Initialization, setter, functional updater, and lazy initializers.
useEffect | Synchronizing with an external system, reactive dependencies, and setup and cleanup.
useRef | DOM refs and mutable values that do not trigger a render.
useReducer | State transitions, action payloads, and pure reducer logic.
useContext | Providing and reading shared values, provider scope, and consumer updates.
useMemo | Caching a calculation for performance after identifying a measurable cost.
useCallback | Keeping a function identity stable when a consumer actually depends on it.
Custom hooks | Extracting reusable stateful behavior. Each call can own separate state.
`),
      stage('Effect behavior and debugging', `
Effect lifecycle | Start and stop synchronization. Cleanup happens before re-synchronizing with new dependencies and on unmount.
Dependency arrays and stale closures | Which values are reactive, dependency linting, and choosing where an operation belongs.
Avoiding unnecessary effects | Move derived calculations into render and user actions into their event handlers.
Strict Mode | The extra initial effect cycle is a development check when Strict Mode wraps the root. The same initial cycle does not run with Strict Mode only below the root.
`),
      stage('Advanced hooks and newer React APIs', `
useLayoutEffect | Layout reads or visual adjustments before paint, plus the cost of blocking paint.
useId | Stable IDs for accessibility relationships, such as label and description IDs.
useTransition and useDeferredValue | Keeping urgent updates responsive while lower-priority rendering catches up.
useSyncExternalStore | Reading and subscribing to an external store with consistent snapshots.
useImperativeHandle | Exposing a small intentional ref API instead of an entire implementation.
Actions and optimistic UI | Recognize useActionState, useOptimistic, and useFormStatus when the role uses React Actions. Explain rollback on failure.
`, 'After the essential hooks'),
      stage('Forms and data flow', `
Controlled inputs | value and onChange, validation, and resetting state.
Uncontrolled inputs | defaultValue, refs or FormData, and when the DOM owns current edits.
Server state | Query keys, caching, stale data, invalidation, and optimistic updates.
Shared client state | Decide between props, context, reducer, and an external store with selectors.
Async UI | Loading, retry, error, empty, cancellation, and out-of-order responses.
Routing and URLs | Route parameters, shareable filters, navigation, and preserving state across screens.
Accessibility | Semantic elements, labeled fields, errors, keyboard focus, and dialog behavior.
`),
      stage('Performance and production React', `
Profiling | React DevTools, browser performance tooling, rerenders, and measuring before optimizing.
Memoization | React.memo, useMemo, and useCallback. Know identity, dependency, and maintenance trade-offs.
Large lists | Pagination, virtualization, stable keys, and accessibility trade-offs.
Code splitting | React.lazy, Suspense fallbacks, and boundaries around code or supported data sources.
Rendering modes | Client rendering, server rendering, static generation, and choosing between them.
Hydration | Matching initial markup and debugging time-dependent or browser-only rendering differences.
Server Components | Server and client boundaries, loading, what crosses the boundary, and where privileged data access belongs.
Web performance | LCP, INP, CLS, bundle size, and measuring realistic user flows.
`),
      stage('Testing and interview readiness', `
Unit tests | Test pure formatting, state transitions, and domain rules.
Component tests | Assert along user-visible behavior with accessible queries and realistic events.
Integration tests | Verify loading, success, validation, network failures, and recovery.
End-to-end tests | One critical workflow in the browser, with stable test data and minimal timing assumptions.
Error boundaries | Choose where to isolate rendering errors and where other errors should be handled.
Debugging | Describe evidence for a wrong key, stale closure, slow render, or outdated fetch.
`),
    ],
  },
  {
    id: 'web-foundations-roadmap', group: 'Frontend', title: 'TypeScript and Web Foundations',
    overview: 'Use this alongside JavaScript and React. Prioritize accessibility, browser behavior, and typed API boundaries.',
    practice: ['frontend-typescript', 'html-css-accessibility', 'frontend-architecture'],
    ready: 'Build a typed form that accepts validated server data, works with a keyboard, and does not shift or overflow on narrow screens.',
    references: [
      ['TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html'],
      ['MDN Learn Web Development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    ],
    stages: [
      stage('TypeScript fundamentals', `
Types and inference | Primitive types, arrays, tuples, object types, interfaces, and type aliases.
Unions and control flow | Narrowing, discriminated unions, and exhaustiveness with never.
Null and optional values | Strict null checks, optional properties, and distinguishing absent values.
Runtime boundaries | unknown, validators and type guards, and limits of type assertions.
Generics and utility types | Constraints, keyof, Pick, Omit, Partial, and Record.
React types | Props, callbacks, events, refs, children, and server responses.
`),
      stage('HTML CSS and accessibility', `
Semantic HTML | Buttons, links, landmarks, headings, forms, and correct element choice.
CSS fundamentals | Cascade, specificity, inheritance, box sizing, layout flow, and positioning.
Layout | Flexbox, Grid, alignment, overflow, and responsive breakpoints.
Accessibility | Labels and errors, keyboard navigation, focus, visible focus, contrast, and reduced motion.
Browser architecture | DOM, CSSOM, layout, paint, and preflight or caching seen in network tools.
Frontend delivery | Modules, build tooling, code splitting, source maps, user-facing telemetry, and test strategy.
`),
    ],
  },
  {
    id: 'node-roadmap', group: 'Node.js', title: 'Node.js Roadmap',
    overview: 'Study how Node runs your code first, then move from a single HTTP request to a production service.',
    practice: ['node-runtime', 'node-api', 'apis', 'testing'],
    ready: 'Explain why an async API can still stall. Build one validated endpoint with a transaction, a deadline, tests, and a graceful shutdown plan.',
    references: [['Node.js Learn', 'https://nodejs.org/learn']],
    stages: [
      stage('Runtime fundamentals', `
Runtime and modules | Node-specific APIs, CommonJS versus ES modules, module resolution, npm, lockfiles, and npm ci.
Event loop | Call stack, I/O scheduling, event-loop phases, timers, promise microtasks, and process.nextTick at a conceptual level.
Events | EventEmitter, error events, listener cleanup, and memory leaks.
Files and buffers | Async filesystem calls, paths, bytes, UTF-8, and when to use a stream.
Streams | Readable, writable, transform, pipeline, error propagation, and backpressure.
Concurrency | Bounded parallel requests, blocking versus nonblocking work, worker threads, processes, and queues.
`),
      stage('HTTP and application design', `
HTTP | Methods, status codes, headers, request/response lifecycle, and idempotency.
Routing and middleware | Express or Fastify, request context, middleware ordering, and centralized error handling.
API contracts | Input validation, body limits, stable errors, pagination, and compatible evolution.
Service boundaries | Route, business logic, persistence interfaces, and injected adapters.
Persistence | Parameterized queries, connection pools, transaction boundaries, and migrations.
Async workflows | Jobs, retries, deduplication, dead-letter queues, and replay.
`),
      stage('Production readiness', `
Security | Authentication, resource-level authorization, safe configuration, and defensive logging.
Downstream calls | Deadlines, timeouts, retry budgets, cancellation, and dependency failure.
Operations | Structured logs, metrics, traces, health endpoints, and graceful shutdown with SIGTERM.
Performance | CPU profiles, event-loop delay, memory, heap growth, and connection-pool saturation.
Testing | Unit, request-level integration, database integration, and contract tests.
`),
    ],
  },
  {
    id: 'python-roadmap', group: 'Python', title: 'Python Roadmap',
    overview: 'Refresh the language, then use it for one API or background-processing workflow.',
    practice: ['python-fundamentals', 'python-services'],
    ready: 'Implement a small FastAPI endpoint with validation and a transaction. Explain the mutable-default pitfall, why blocking code matters in an async route, and how you tested failure cases.',
    references: [['The Python Tutorial', 'https://docs.python.org/3/tutorial/']],
    stages: [
      stage('Language and data structures', `
Built-in types | Numbers, strings, booleans, None, list, tuple, dict, and set.
Mutability | Aliasing, copying, equality versus identity, and mutable default arguments.
Functions | Scope, keyword-only parameters, default parameters, args, kwargs, and return values.
Iteration | Comprehensions, iterables, iterators, generators, and lazy evaluation.
Exceptions | Specific exception types, else and finally, exception chaining, and error boundaries.
Classes | Instance versus class attributes, dataclasses, composition, and when a function is enough.
`),
      stage('Project structure and testing', `
Context managers | with, deterministic cleanup, and opening files or transactions safely.
Type hints | Optional and union values, Protocol, static checking, and runtime validation.
Packaging | Virtual environments, modules, imports, pyproject.toml, and pinned dependencies.
Testing | pytest fixtures, parametrization, mocks at boundaries, and failure cases.
`),
      stage('Python services', `
Web frameworks | FastAPI or Flask, request models, response schemas, OpenAPI, ASGI, and WSGI.
Asyncio | Coroutines, tasks, cancellation, deadlines, and identifying a blocking call.
Threads and processes | Choose among threads for blocking I/O, async I/O, or processes for CPU-bound work according to the runtime and workload.
Database access | Direct drivers or SQLAlchemy, session scope, rollback, and connection cleanup.
Operations | Dependency injection, structured logging, health checks, and background jobs.
`),
    ],
  },
  {
    id: 'databases-roadmap', group: 'Databases', title: 'Databases Roadmap',
    overview: 'Start with SQL and correctness. Study caches, search, and document stores after you can explain the relational model.',
    practice: ['database-queries', 'database-production', 'database-selection', 'sql'],
    ready: 'Write joins and a latest-row query, diagnose a slow query from its plan, and show why two simultaneous buyers cannot reserve the same unit.',
    references: [['PostgreSQL documentation', 'https://www.postgresql.org/docs/current/']],
    stages: [
      stage('SQL and relational modeling', `
Data modeling | Entities, one-to-many and many-to-many relationships, normalization, and deliberate denormalization.
Constraints | Primary key, foreign key, unique, check, nullable fields, and where each invariant lives.
Joins | INNER and LEFT JOIN, cardinality, duplicates, and filtering in ON versus WHERE.
Aggregation | GROUP BY, HAVING, COUNT, SUM, and NULL behavior.
Queries | Subqueries, CTEs, GROUP BY versus window functions, ROW_NUMBER, and deterministic sorting.
Pagination | Offset versus keyset or cursor pagination, stable ordering, and concurrent inserts.
`),
      stage('Performance and correctness', `
Indexes | B-tree basics, composite index order, selectivity, query plans, and write costs.
Query tuning | EXPLAIN and EXPLAIN ANALYZE, scan types, actual versus estimated rows, and measuring before and after.
Transactions | ACID, atomic changes, isolation levels, and what can occur across multiple sessions.
Concurrency | Lost updates, conditional writes, row locks, deadlocks, and transaction retries.
Migrations | Expand, backfill, verify, and contract with old and new app versions overlapping.
Operations | Connection pools, replica lag, restore testing, recovery time, and acceptable data loss.
`),
      stage('Other data stores', `
Document stores | Embedding versus references, access patterns, and consistency expectations.
Caches | Cache-aside, TTL, eviction, invalidation, and stampede prevention.
Search | Inverted indexes, ranking, and how to handle stale or rebuilt indexes.
Vector retrieval | Embeddings, similarity search, metadata filters, and recall trade-offs.
`, 'Role dependent'),
    ],
  },
  {
    id: 'ai-roadmap', group: 'AI, MCP and Skills', title: 'AI, MCP and Agent Skills Roadmap',
    overview: 'Learn the application basics first, then retrieval and evaluation. Study MCP and agent skills as separate layers of an agent workflow.',
    practice: ['ai-llm-basics', 'ai-rag-evals', 'mcp', 'agent-skills'],
    ready: 'Design a document assistant with permission-aware retrieval and a read-only MCP tool. Explain what would live in a skill, how to evaluate each layer, and when to require human approval.',
    references: [
      ['MCP architecture', 'https://modelcontextprotocol.io/docs/learn/architecture'],
      ['Agent Skills specification', 'https://agentskills.io/specification'],
    ],
    stages: [
      stage('LLM application fundamentals', `
Models and tokens | Input and output tokens, context windows, latency, cost, and model selection.
Prompt design | Instructions, clearly delimited data, examples, and cases where the model should abstain.
Structured outputs | Schemas, validating outputs, handling refusals, and retry boundaries.
Tool calling | Tool schema, argument validation, application authorization, execution, and result handling.
Operations | Streaming, cancellation, redacted telemetry, and model or prompt versioning.
`),
      stage('Retrieval and evaluation', `
Ingestion | Parsing, document IDs, metadata, versions, updates, and deletion.
Chunking | Chunk size, overlap, headings, and evidence spanning a boundary.
Retrieval | Embeddings, keyword and hybrid search, reranking, and filtering.
Access and grounding | Enforce document permissions before model context, cite evidence, and abstain on missing sources.
Evaluations | Labeled question set, recall at k, answer correctness, citation support, latency, cost, and regression tests.
`),
      stage('Model Context Protocol', `
Architecture | Host, client, server, initialization, protocol capabilities, and discovery.
Tools | Callable operations, input and output schemas, errors, and server-side authorization.
Resources | Addressable contextual data and read permissions.
Prompts | Reusable argument-driven message templates.
Transport | Local stdio versus remote Streamable HTTP, connection and failure behavior.
Safety and tests | Least privilege, input and output validation, timeouts, untrusted results, and approval before consequential actions.
`),
      stage('Agent skills and workflows', `
SKILL.md | Name, description, activation conditions, instructions, and compatibility.
Progressive disclosure | Keep the main procedure short and reference supporting material only when needed.
Scripts and tools | Distinguish reusable instructions from deterministic scripts and callable MCP tools.
Workflow design | Explicit inputs, output criteria, permission boundaries, and human review.
Skill evaluation | Activation tests, negative cases, failure cases, baseline comparisons, and updates.
`),
    ],
  },
  {
    id: 'backstage-roadmap', group: 'Backstage', title: 'Backstage Platform Roadmap',
    overview: 'Understand the portal architecture, then trace catalog data and one user action end to end.',
    practice: ['backstage-catalog', 'backstage-plugins', 'software-factories'],
    ready: 'Explain why a source descriptor might not appear in the catalog and how you would diagnose it. Sketch one plugin or template from UI to backend authorization and verification.',
    references: [['Backstage architecture overview', 'https://backstage.io/docs/overview/architecture-overview/']],
    stages: [
      stage('Portal and catalog', `
Architecture | App, frontend, backend, databases, plugins, and where delivery systems sit.
Catalog entity model | Component, API, Resource, System, Domain, Group, and User.
Entity references | Kind, namespace, name, ownership, and relations such as consumes, provides, and depends on.
Ingestion | Descriptor YAML, locations, discovery, providers, processors, and checking stale or invalid data.
TechDocs and search | Docs metadata, publishing and retrieval, and how users discover information.
`),
      stage('Extending and securing Backstage', `
Frontend | Routes, extensions, pages, entity context, and where errors or permissions are displayed.
Backend | Plugins, modules, extension points, plugin services, configuration, discovery, and testing.
Identity | Sign-in, resolved user identity, group ownership, service credentials, and permissions.
Permissions | Define an action, enforce it at the backend, and test allow and deny cases.
Software Templates | Parameters, actions, outputs, skeletons, registration, and failure recovery.
`),
      stage('Running and evolving the platform', `
Integrations | Source control, organizational data, service APIs, configuration, and secret references.
Packaging and deployment | Plugin compatibility, dynamic plugins where supported, configuration overlays, canary rollout, and rollback.
Operations | Ingestion logs, processing errors, dependency failures, portal metrics, and authenticated workflow verification.
Platform value | Ownership coverage, catalog freshness, template success, and time to first successful deploy.
`),
    ],
  },
  {
    id: 'system-design-roadmap', group: 'System Design', title: 'System Design Roadmap',
    overview: 'Learn the building blocks first. Then use the same interview sequence for several domains so you can explain the trade-offs under pressure.',
    practice: ['design-building-blocks', 'design-failure-mocks', 'system-design', 'factory-patterns'],
    ready: 'Complete a 40-minute design with requirements, capacity, architecture, one failure deep-dive, and an operational metric. Repeat for notifications, checkout, or a developer portal.',
    references: [['AWS reliability guidance on retry limits', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html']],
    stages: [
      stage('Requirements and sizing', `
Scope | Users, workflows, in-scope and out-of-scope behavior, and assumptions.
Quality attributes | Latency, throughput, availability, durability, privacy, ordering, and consistency.
Capacity | Average and peak requests, storage growth, worker throughput, and only the assumptions that drive decisions.
`),
      stage('Architecture building blocks', `
Interfaces and ownership | API contracts, schemas, write path, read path, ownership, and failure responses.
Deployment boundaries | Modular monolith, service separation, scaling, and team ownership.
Networking | Load balancers, proxies, health checks, and isolation across zones.
Data | Relational versus nonrelational stores, caches, replication, sharding, and hot partitions.
Async systems | Queues and streams, ordering, delivery guarantees, retention, and consumer models.
`),
      stage('Reliability and distributed failure', `
Timeouts and retries | End-to-end deadlines, capped backoff, jitter, and retry budgets.
Idempotency | Stable keys, uniqueness, duplicate delivery, and safe external calls.
Transactional outbox | Durable event publication and why consumers must still deduplicate.
Consistency | Strong versus eventual consistency, cache staleness, and behavior during partitions.
Overload and recovery | Backpressure, rate limits, load shedding, dead-letter queues, and controlled replay.
Observability | Service-level indicators and objectives, queue age, alerting, and rollback verification.
`),
      stage('Mock interview sequence', `
First 5 minutes | Clarify workflows and constraints.
Next 5 minutes | Estimate peak load and storage where they affect the design.
Next 10 minutes | Draw API, data model, components, and critical path.
Next 15 minutes | Deep-dive into one failure or trade-off with an example.
Final 5 minutes | Summarize alternatives, decision, and what to monitor.
Low-level design follow-up | Practice interfaces, state machines, dependency injection, Factory, Strategy, and Adapter.
`),
    ],
  },
  {
    id: 'software-factories-roadmap', group: 'Software Factories', title: 'Software Factories Roadmap',
    overview: 'Follow the lifecycle from self-service onboarding to a verified production release. Then learn how the platform team governs and improves it.',
    practice: ['factory-supply-chain', 'factory-operating-model', 'software-factories'],
    ready: 'Design a golden path for a team launching a service. Explain what runs in the portal, CI, registry, and deployment system, then walk through a breaking upgrade and recovery.',
    references: [['Red Hat Developer Hub golden path walkthrough', 'https://developers.redhat.com/index.php/articles/2026/09/25/build-golden-path-cicd-workflows-red-hat-developer-hub']],
    stages: [
      stage('From idea to service', `
Software factory responsibilities | Portal, templates, shared pipeline, artifact registry, deployment controller, catalog, and who owns each.
Golden paths | Supported service archetype, templates, defaults, input validation, documentation, and self-service onboarding.
Build and test | Workflow triggers, pipeline stages, reliable tests, reusable components, and version pinning.
`),
      stage('Supply chain and deployment', `
Artifact identity | Build once, immutable digests, retention, and promotion between environments.
SBOM | Component inventory, versions, identifiers, and dependency visibility.
Provenance and signing | Links among source, builder, and artifact. Verify trusted attestations and signatures during deployment.
Access and policy | Scoped CI identity, environment approvals, policy checks, and auditable evidence.
GitOps | Desired state, reconciliation, drift, rollback, and production verification.
`),
      stage('Governance and platform operations', `
Lifecycle ownership | Platform team versus service team, copied template files versus centrally maintained pipeline, support, and incidents.
Upgrades and exceptions | Compatibility windows, pilot rollouts, exceptions with owners and expiry, and safe rollback.
Metrics | Adoption, time to first deploy, lead time, deployment failures, and developer feedback.
AI-assisted delivery | Where an agent can draft changes and where tests, human review, and deployment approval still apply.
`),
    ],
  },
  {
    id: 'coding-roadmap', group: 'Coding', title: 'Coding and Data Structures Roadmap',
    overview: 'Start with simple collections and complexity, then work up to traversal and problem-solving patterns.',
    practice: ['big-o', 'trees-graphs', 'testing'],
    ready: 'Solve one array or map problem and one traversal problem from a blank editor. State your invariant, test edge cases, and explain time and extra space.',
    references: [['MIT algorithms practice', 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/practice-problems/']],
    stages: [
      stage('Complexity and collections', `
Big O time | Constant, logarithmic, linear, linearithmic, and quadratic growth. Count operations and explain the dominant term.
Big O space | Distinguish input, output, and auxiliary space. Include recursion stack and copied collections.
Arrays and strings | Indexing, scans, insertion, deletion, and immutable operations.
Maps and sets | Frequency counting, lookup, membership, duplicate handling, and expected complexity.
Stacks and queues | LIFO and FIFO, stack-based parsing, queues for traversal, and why repeated array shifting can be expensive.
Linked lists | Node references, insertion and deletion, reversal, and a slow/fast-pointer cycle check.
`),
      stage('Patterns and traversals', `
Two pointers | Sorted pairs, in-place reversal, and knowing which candidates can be discarded.
Sliding window | Fixed and variable windows, frequency maps, and maintaining a valid range.
Binary search | Sorted data, search invariant, lower bound, and duplicate values.
Sorting and intervals | Comparators, overlapping intervals, and deciding the meaning of touching endpoints.
Trees | DFS and BFS, recursion, traversal order, and binary search tree ordering.
Heaps | Priority queues, top k, push and pop costs, and when sorting everything is simpler.
Graphs | Adjacency lists, visited tracking, BFS shortest paths in unweighted graphs, DFS, and topological sort.
`),
      stage('Interview execution', `
Communication | Clarify input, give a simple approach first, and explain the improvement.
Verification | Test empty input, duplicates, boundaries, and a typical input before ending.
Dynamic programming | State, recurrence, base case, evaluation order, and unreachable values.
`),
    ],
  },
  {
    id: 'backend-roadmap', group: 'Backend', title: 'Backend APIs and Security Roadmap',
    overview: 'Learn the web protocol and API contract first. Then study authorization, reliability, and defensive design.',
    practice: ['apis', 'security', 'node-api', 'python-services'],
    ready: 'Design an API that handles retries, concurrent duplicate creation, and cross-tenant access. Explain which checks catch each failure and where they run.',
    references: [
      ['MDN HTTP reference', 'https://developer.mozilla.org/en-US/docs/Web/HTTP'],
      ['OWASP Application Security Verification Standard', 'https://asvs.owasp.org/'],
    ],
    stages: [
      stage('Networking and HTTP', `
Request path | DNS, TCP, TLS, reverse proxy or ingress, app process, and database.
HTTP semantics | Methods, safe and idempotent requests, headers, status codes, and caching.
API contracts | JSON schemas or OpenAPI, input validation, error shape, and backward compatibility.
Delivery models | Request-response, polling, server-sent events, WebSockets, and webhooks.
Pagination | Offset and cursor pagination, stable ordering, filtering, and what happens when data changes between pages.
`),
      stage('Application and data boundaries', `
Domain model | Business rules, invariants, services, repositories, and adapter boundaries.
Idempotency | Client keys, server-side scoping, uniqueness, stored outcomes, and how to reject mismatched retries.
Concurrent updates | Transactions, conditional updates, conflict responses, and optimistic concurrency.
Background jobs | Job states, deduplication, retry limits, timeouts, and operational visibility.
`),
      stage('Identity and application security', `
Authentication | Sessions, cookies, OAuth 2.0, OIDC, and token issuer, audience, and expiration.
Authorization | Action and resource checks, roles, ownership, tenant isolation, and least privilege.
Browser boundaries | Same-origin policy, CORS, CSRF, and output encoding.
Safe persistence and logs | Parameterized queries, secret references, redaction, retention, and audit events.
Testing | Unit, integration, contract, and end-to-end coverage for allowed, denied, and failure paths.
`),
    ],
  },
  {
    id: 'production-roadmap', group: 'Production', title: 'Cloud and Reliability Roadmap',
    overview: 'Trace one service from local runtime through Kubernetes, then learn how to ship, observe, and recover it.',
    practice: ['cloud', 'reliability', 'testing', 'factory-supply-chain'],
    ready: 'Explain a safe rollout, how you would detect a user-facing failure, which evidence would trigger rollback, and how you would confirm recovery.',
    references: [['Google SRE Workbook', 'https://sre.google/workbook/table-of-contents/']],
    stages: [
      stage('Runtime and cloud foundations', `
Linux basics | Process, thread, signals, file permissions, network sockets, and CPU versus memory constraints.
Containers | Images, layers, multi-stage builds, runtime config, and graceful shutdown.
Kubernetes | Pod, Deployment, Service, ingress or Route, and how traffic reaches a container.
Resource management | Readiness versus liveness, requests and limits, scaling, and scheduling failures.
Cloud primitives | IAM, network boundaries, object storage, managed SQL, queues, and infrastructure as code.
`),
      stage('Delivery and recovery', `
CI/CD | Build, test, artifact, promotion, and production verification.
Deployment strategies | Feature flags, rolling deployments, canaries, and rollback criteria.
Safe data changes | Backward-compatible migrations and the order of application and schema changes.
Troubleshooting | Events, rollout history, application logs, network requests, and signed-in user verification.
Recovery plans | Backups and restore drills, recovery time, acceptable data loss, and incident ownership.
`),
      stage('Observability and incidents', `
Logs metrics and traces | Structured records, key metrics, request correlation, trace context, and sampling basics.
Latency and saturation | Throughput, error rates, averages versus percentiles, CPU, connections, and queue age.
SLIs and SLOs | Define eligible events and acceptable failures, pick user-visible targets, and explain error budgets.
Incident response | Determine impact, prioritize mitigation, communicate, verify recovery, and write follow-up actions.
Performance testing | Compare fixed request mixes, measure before and after, and account for trade-offs and cost.
`),
    ],
  },
  {
    id: 'behavioral-roadmap', group: 'Interview', title: 'Senior Interview and Project Stories Roadmap',
    overview: 'Prepare a small set of truthful examples you can adapt to architecture, leadership, and production questions.',
    practice: ['project-stories', 'role-tracks', 'system-design'],
    ready: 'Tell three two-minute stories. For each, answer what you owned, what alternatives you considered, and what evidence supports the outcome.',
    references: [['GitLab senior full-stack competencies', 'https://handbook.gitlab.com/handbook/engineering/careers/matrix/development/dev/fullstack/senior/']],
    stages: [
      stage('Project selection and evidence', `
Introduction | Scope, technologies, and one relevant accomplishment you can explain under follow-up.
Design story | Requirement, constraints, alternatives, decision, trade-off, testing, and rollout.
Incident story | Symptoms, user impact, diagnosis, mitigation, verification, and a concrete follow-up.
Migration story | Old and new behavior, compatibility, rollout stages, rollback, and how parity was verified.
Measurement | Baseline, population, metric definition, what changed, and what you cannot infer.
`),
      stage('Leadership and follow-up', `
Ownership | Separate your contributions from team outcomes and state what you personally decided or delivered.
Mentoring | Specific feedback, a change you enabled, and what you learned.
Disagreement | Competing constraints, how you gathered evidence, resolution, and what changed your view.
Cross-team delivery | Dependencies, handoffs, clear escalation paths, and communicating rollout risk.
Role-specific examples | For fintech, discuss correctness and auditability. For platform, discuss adoption and recovery. For frontend, discuss accessibility, responsiveness, and measurement.
`),
    ],
  },
];
