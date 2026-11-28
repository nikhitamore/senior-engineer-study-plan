// Each line names one concept and describes a small exercise.
function lesson(id, category, title, exercises, ready, reference) {
  return {
    id, category, title, ready, reference,
    tasks: exercises.trim().split('\n').map(line => {
      const separator = line.indexOf(' | ');
      return { title: line.slice(0, separator), body: line.slice(separator + 3) };
    }),
  };
}

const mdn = { name: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' };
const react = { name: 'React Learn', url: 'https://react.dev/learn' };
const node = { name: 'Node.js Learn', url: 'https://nodejs.org/learn' };
const python = { name: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/' };
const postgres = { name: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/current/' };
const backstage = { name: 'Backstage documentation', url: 'https://backstage.io/docs/overview/what-is-backstage/' };

export const curriculum = [
  lesson('javascript-fundamentals', 'Frontend', 'JavaScript Fundamentals', `
Variables and scope | Rewrite a loop using let, const, and var. Predict which variables are visible after the block and what callbacks capture on each iteration.
Hoisting and the temporal dead zone | Call a function declaration before its definition, then try to read a let binding before initialization. Predict the result of each.
Primitive values and reference identity | Compare two identical object literals, two references to one object, and two equal strings. Predict each comparison and explain the difference.
Equality and coercion | Predict and run comparisons involving 0, an empty string, null, undefined, and NaN. Explain when strict equality, Object.is, and explicit conversion are useful.
Truthy values and defaulting | Use nullish coalescing and logical OR to default a quantity. Test 0, false, an empty string, null, and undefined.
Optional chaining | Read an optional nested preference safely. Distinguish a missing field from an explicit false value.
Functions and parameters | Implement a function declaration and an arrow function with default and rest parameters. Explain which form can access its own arguments object.
Closures | Build a counter factory, create two counters, and explain why their state is independent. Use the same idea to explain a stale callback.
The this binding | Predict what happens when you call an object method directly, pass it as a callback, and bind it explicitly. Compare an arrow function.
Destructuring and spread | Extract nested properties and merge defaults with overrides. Mutate a nested copy and identify what remains shared.
Array transformations | Given a list of orders, write separate examples with map, filter, find, some, every, and reduce. Explain which functions return arrays and which stop early.
Maps and sets | Use a Set to remove duplicate IDs and a Map to count orders by status. Explain when an ordinary object also works.
Sorting without mutation | Sort a copy of order totals numerically. Compare default string sorting and in-place sort, and explain how you would sort ties.
Prototypes and classes | Create two instances that share a method. Locate the method on the prototype and compare a class method with an own property.
Modules and error handling | Split a small app into imported modules. Throw a meaningful error for invalid input and preserve its cause when adding context.
`, 'Convert raw orders into grouped totals from a blank editor. Explain scope, closure, equality, and which operations mutate the input.', mdn),
  lesson('javascript-async-browser', 'Frontend', 'JavaScript Async and Browser APIs', `
Call stack | Trace a nested function call and a thrown error. Use the stack trace to locate the first relevant application frame.
Tasks and microtasks | Predict the order of synchronous logs, a Promise.then callback, queueMicrotask, and setTimeout. Run the snippet and explain the result.
Promise states | Wrap a delayed operation in a promise and handle both fulfillment and rejection. Show what happens when a handler throws.
Async and await | Refactor promise chaining into async and await. Catch a rejected operation and distinguish returning a promise from waiting for it inside try/catch.
Promise combinators | Run the same three requests with all, allSettled, any, and race. Include one failure and explain what happens to requests already in flight.
Cancellation and deadlines | Cancel an outdated search with AbortController. Check that cancellation and a network failure produce appropriate UI states.
Fetch and HTTP errors | Fetch a JSON response and handle a 404, invalid JSON, and a network error separately. Check response.ok before reading the data.
DOM event propagation | Add listeners to a button and its parent. Predict capturing and bubbling order, then try preventDefault and stopPropagation separately.
Event delegation | Use one listener on a list to handle clicks on items added later. Verify that clicking a nested icon still finds the right item.
Debouncing and throttling | Debounce a search field and throttle a scroll handler. Use a fake clock to demonstrate which invocations run.
Browser storage | Compare cookies, sessionStorage, localStorage, and IndexedDB by scope and lifetime. Store only a harmless preference in the exercise.
Browser request lifecycle | Use the Network panel to inspect request headers, response headers, caching, and request timing. Explain how a browser enforces cross-origin access.
`, 'Build a search field that debounces input, handles bad responses, and never lets an older result overwrite the latest result.', mdn),
  lesson('frontend-typescript', 'Frontend', 'TypeScript for Frontend', `
Inference and annotations | Type a function that formats an order total. Compare inferred and explicit return types, and enable strict checking.
Unions and narrowing | Model local request states as a discriminated union. Make impossible combinations unrepresentable and check all branches with never.
Optional and nullable values | Turn on strict null checks. Handle absent, null, and zero values in a form field without erasing their distinctions.
Unknown and runtime validation | Accept an API response as unknown and narrow or validate it. Demonstrate why a type assertion does not validate JSON.
Generics | Write a reusable Page<T> and an ID lookup constrained by the shape of its input. Verify that the caller retains its specific return type.
Utility types | Use Pick, Omit, Partial, and Record with a small user model. Check whether making each field optional expresses the update contract.
Interfaces and structural typing | Assign objects with compatible shapes, then test an inline excess property. Explain when you would use a type alias.
React props and events | Type component props, a submit handler, and a ref. Use a union for two mutually exclusive variants of a button.
`, 'Build a typed React screen whose API responses are validated and whose state transitions compile without unsafe casts.',
  { name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' }),
  lesson('html-css-accessibility', 'Frontend', 'HTML CSS and Accessibility', `
Semantic HTML | Replace clickable divs with real links or buttons. Check keyboard behavior and inspect the accessibility tree.
Forms and labels | Build a labeled form with validation and an accessible description. Move focus appropriately after an invalid submission.
HTML landmarks and headings | Add main, nav, and a consistent heading hierarchy. Navigate the page with a screen reader or its accessibility tooling.
CSS cascade and specificity | Predict which styles win with a class, element selector, inherited value, and inline style. Fix an override with a simpler style structure.
Box model and sizing | Compare content-box and border-box. Diagnose unexpected horizontal overflow from padding or an unbreakable string.
Flexbox and Grid | Build a toolbar using Flexbox and a card layout using Grid. Explain the main axis, alignment, and responsive column behavior.
Responsive layouts | Test narrow, wide, and zoomed views. Choose appropriate breakpoints and verify touch targets and wrapping.
Focus and dialogs | Build a keyboard-operable dialog. Verify initial focus, Escape, focus restoration, and background interaction.
Contrast and preferences | Check normal text contrast and visible focus. Respect reduced-motion preferences for nonessential animations.
`, 'Audit a small form with keyboard and accessibility tools, then fix the first three issues you can reproduce.',
  { name: 'MDN Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }),
  lesson('react-fundamentals', 'Frontend', 'React Fundamentals', `
Components and JSX | Split a notification screen into components. Render a label, expression, and nested child using JSX.
Props and composition | Pass data and callbacks through props. Use children to build a reusable layout without coupling it to one screen.
Conditional rendering | Render loading, empty, loaded, and error states. Test rendering a count of zero and explain how JavaScript expressions affect JSX.
Lists and keys | Reorder a list whose rows contain input state. Compare stable IDs and array indices and explain which row state React preserves.
Events | Pass an event handler without calling it during render. Compare click and form submission behavior.
State as a snapshot | Log state before and after a setter and in a delayed callback. Explain why the callback sees a value from its render.
Updater functions and batching | Queue three increments in one event with the current value, then with functional updaters. Compare the result.
Immutable object updates | Update a nested preference without changing the previous object. Verify which references are shared afterward.
Lifting state | Coordinate two panels by moving the selection into their nearest shared parent. Keep one source of truth.
Derived state | Store the selected ID and derive the selected record during render. Edit the list and verify it cannot become out of sync.
Controlled and uncontrolled inputs | Implement both versions of a form field. Explain initial values, validation, and when the DOM owns the current value.
Render and commit | Add logs during render and inspect the DOM after commit. Explain why render must remain pure.
`, 'Build a filterable list and form without extra effects. Explain state ownership, keys, batching, and which values are derived.', react),
  lesson('react-hooks-state', 'Frontend', 'React Hooks and State Management', `
Rules of Hooks | Fix a component that calls a hook only on one branch. Explain why hook call order must stay stable.
Effects and dependencies | Synchronize a component with an external subscription. Include the dependencies and point out which render values the effect reads.
Cleanup and Strict Mode | Place Strict Mode at the app root in development. Log setup → cleanup → setup and verify that only one subscription remains. Compare with a production build and with Strict Mode enabled only below the root, where the initial extra effect cycle does not run.
Avoiding unnecessary effects | Replace an effect that derives filtered results with a render-time calculation. Move a post-submit action into its event handler.
Stale closures | Reproduce a callback that sees an old value. Correct it with a functional update or a properly synchronized dependency.
Refs | Focus a field with a ref and store a timer handle in another. Show that changing a ref does not request a render.
Custom hooks | Extract browser online-status subscription into a hook. Verify two consumers can use it and explain which state is independent.
Reducers | Model form transitions as actions in a reducer. Unit-test an invalid transition and describe when useState is enough.
Context | Provide theme or user settings through context. Change the provider value and inspect which consumers render.
External stores | Compare local state, context, and a Redux-style store using a shared cart example. Explain subscriptions, selectors, and why server data has its own lifecycle.
Server state | Define a query key with filters, invalidate after a mutation, and reason through optimistic update rollback.
`, 'Implement a component that subscribes to an external source with cleanup, and explain why each remaining effect is needed.', react),
  lesson('react-production', 'Frontend', 'React Testing Performance and Next.js', `
React Testing Library | Test a form by accessible label and visible outcome. Avoid assertions on hook internals or component state.
Async tests | Simulate a failed and successful request. Prove that the interface shows pending, success, and retry states.
Error boundaries | Add an error boundary around a widget and trigger a render failure. Explain why event handler and asynchronous errors need their own handling.
Memoization | Use the profiler to identify a costly rerender. Compare React.memo, useMemo, and useCallback on that case before keeping an optimization.
Large lists | Compare pagination and virtualization for a long list. Measure work and verify selection and keyboard behavior.
Code splitting | Load a secondary screen lazily and observe its network request. Add an appropriate loading fallback and recover from a failed chunk.
Rendering modes | Explain what the browser receives under client rendering, server rendering, and static generation. Choose a mode for a public docs page and a personalized dashboard.
Hydration | Reproduce a server/client mismatch using a time-dependent value. Make the initial output deterministic and verify the mismatch disappears.
Server and client components | In a Next.js example, draw where data is fetched, which component needs event handlers, and which values cross the boundary.
Routing and cache boundaries | Design list and detail pages with route parameters, loading UI, and invalidation after an edit. Explain which cached data can be shared.
Web performance | Measure LCP, INP, and CLS on a local page. Fix one issue and record a before-and-after result under comparable conditions.
`, 'Debug a slow screen with measurements and sketch the rendering and caching strategy for a Next.js feature.', react),
  lesson('frontend-architecture', 'Frontend', 'Frontend Architecture and Delivery', `
Feature boundaries | Organize a small order dashboard around features. Put domain rules in pure functions and define how components access data.
Reusable component APIs | Design a button and dialog with sensible defaults, accessible behavior, and a limited set of variants. Show two use cases without adding feature-specific props.
Form and URL state | Model an editable form and a shareable filter. Explain which values belong in component state, the URL, or a server cache.
Build tooling | Compare a development server with a production build. Inspect the emitted chunks and explain how tree shaking, source maps, and polyfills affect delivery.
Browser security | Explain the role of the same-origin policy, CORS, and content security policy. Review a component that renders untrusted content and choose a safe rendering approach.
Frontend testing strategy | Cover formatting with a unit test, interactions with a component test, and one complete sign-in or checkout with a browser test. Explain how to reduce flakiness.
Release and observability | Define a rollout flag and a browser error metric for a new workflow. Verify the release on desktop and mobile, and describe how to roll back.
`, 'Design a dashboard for a team, including component boundaries, state ownership, loading and error states, tests, and release verification.'),
  lesson('node-runtime', 'Node.js', 'Node.js Runtime and Concurrency', `
Node versus the browser | List browser-only and Node-only APIs. Build a script that reads a local file and compare it with a browser file picker.
CommonJS and ES modules | Export and import the same helper in both formats. Explain how package type and file extensions affect resolution.
npm and lockfiles | Create scripts for development, tests, and builds. Compare an ordinary install with npm ci and explain what the lockfile guarantees.
Event loop and blocking | Run a CPU-heavy synchronous calculation while serving requests. Measure delays and identify what monopolizes the event loop.
EventEmitter | Implement a small publisher and subscriber. Remove a listener, handle an error event, and explain how listeners can accumulate.
Buffers and encoding | Read a UTF-8 file as bytes and as text. Compare character count and byte length using a non-ASCII character.
Streams and backpressure | Copy a large file using pipeline. Explain how a slow writable limits the readable and what happens when either side fails.
Bounded concurrency | Implement a pool capped at five requests. Track the maximum concurrent count and handle cancellation and partial failures.
Worker threads and processes | Move a CPU-bound task into a worker and measure its effect. Explain when an independent process or separate job is a better fit.
Shutdown and process signals | Handle SIGTERM. Stop accepting new requests, drain in-flight work within a deadline, and close connections.
`, 'Explain why asynchronous I/O still leaves room for event-loop stalls, and demonstrate a bounded or streamed implementation.', node),
  lesson('node-api', 'Node.js', 'Node.js APIs and Services', `
HTTP server | Build a GET and POST endpoint with the Node HTTP module. Set status, headers, and a JSON response explicitly.
Express or Fastify routing | Implement separate routes, handlers, and middleware. Verify middleware order with a request ID and centralized error handling.
Input validation | Reject a malformed request with a field-level error. Set a request body limit and use validated values at the service boundary.
Service and persistence boundaries | Put the business rule in a service and persistence in an adapter. Test the business rule with a fake repository.
Connection pools | Use a parameterized PostgreSQL query. Return connections on success and failure, and explain what happens when the pool is saturated.
Background work | Accept a job and return an ID. Model pending, running, failed, and complete states. Write down what happens on retries.
Timeouts and retries | Add a deadline to an outbound call. Retry a temporary failure only where the operation can be safely repeated.
Tests and health checks | Write a request-level integration test with a real test database. Separate shallow liveness from readiness to accept work.
Profiling and observability | Add structured logs with request IDs and measure endpoint latency. Use a profiler or timing to explain a local bottleneck.
`, 'Implement and test a create endpoint with validation, a meaningful conflict response, and safe handling of retries.', node),
  lesson('python-fundamentals', 'Python', 'Python Fundamentals', `
Values and mutability | Compare lists, tuples, dicts, and sets. Demonstrate aliasing, shallow copying, and the mutable-default-argument pitfall.
Control flow and comprehensions | Filter and group a list of orders. Compare a loop and a comprehension for readability and complexity.
Functions and signatures | Write functions with optional, keyword-only, and variadic parameters. Explain how arguments bind with two call examples.
Iteration protocol | Build an iterator over paginated results and a generator yielding one record at a time. Explain lazy evaluation.
Exceptions | Catch specific parsing and validation errors and attach context with exception chaining. Verify that unexpected errors remain visible.
Context managers | Read a file with a with block and show it closes after an exception. Build a small context manager that times an operation.
Classes and dataclasses | Represent an order with a dataclass and add a small domain rule. Compare a frozen value object with a mutable model.
Type hints and protocols | Define a typed storage protocol, inject a fake implementation, and run a type checker. Explain the role of runtime validation.
Modules environments and packaging | Create a virtual environment, install pinned dependencies, and structure a module and tests. Explain what pyproject.toml is used for.
Testing with pytest | Parametrize valid and invalid inputs. Use a fixture for setup and demonstrate one failure case that previously passed unnoticed.
`, 'Build a typed function that lazily reads and validates input records, then test its success, invalid input, and cleanup paths.', python),
  lesson('python-services', 'Python', 'Python APIs and Concurrency', `
FastAPI data models | Build a FastAPI POST route with a request model and a typed response. Inspect generated OpenAPI and an invalid request response.
ASGI and WSGI | Compare how FastAPI and Flask applications receive a request. Explain where the production server fits.
Asyncio | Run two I/O-bound coroutines concurrently and compare wall time with sequential execution. Add a timeout and show cancellation.
Blocking calls in async code | Insert a synchronous blocking call into an async route and observe concurrent requests. Move it off the event loop or use an async driver.
Threads and processes | Choose a model for a CPU-heavy transformation and for blocking I/O. Explain the relevant limitations of your Python runtime.
Database sessions | Handle one transaction per operation with SQLAlchemy or a direct driver. Verify a failed write rolls back and a session is released.
Dependency injection | Inject a database or provider into a route and substitute a fake in testing. Verify route behavior independently of the provider.
Logging and background jobs | Log request IDs, queue longer work, and define retry and deduplication behavior. Explain what changes if a process restarts.
`, 'Build and test a small FastAPI service with validation, transaction handling, and a bounded timeout on a dependency.', python),
  lesson('database-queries', 'Databases', 'SQL Queries and Schema Design', `
Tables and keys | Model customers, orders, and line items. Add a primary key, foreign key, and a uniqueness rule that prevents duplicate line numbers.
Schema constraints | Use NOT NULL, UNIQUE, CHECK, and a foreign key to express valid state. Insert invalid rows and see which constraints reject them.
Joins and cardinality | Predict results from INNER and LEFT JOIN for customers with zero, one, or several orders. Explain row multiplication across one-to-many joins.
Null and three-valued logic | Compare IS NULL, ordinary equality, and COALESCE. Explain the difference between COUNT(*) and COUNT(column).
Grouping and aggregates | Find customers with at least two paid orders. Use WHERE before grouping and HAVING after grouping, and compare the output.
CTEs and subqueries | Write the same reporting query using a CTE and a subquery. Choose the form that makes the intermediate result easier to explain.
Window functions | Use ROW_NUMBER to get the most recent order per user and SUM OVER to calculate a running total. Add a tie-breaker for deterministic results.
Normalization | Split duplicated customer details from orders and explain the update anomaly that disappears. Give one valid reason to denormalize a read model.
`, 'Write a latest-order-per-customer query that includes customers with no orders, and explain each constraint in the schema.', postgres),
  lesson('database-production', 'Databases', 'Indexes Transactions and Production Data', `
Composite indexes | Query orders by customer and time. Compare index column orders and use EXPLAIN ANALYZE with enough rows to see a meaningful change.
Read and write cost | Measure inserts and common reads before and after adding an index. Explain why a sequential scan can be the right plan.
Transactions and ACID | Transfer a balance in two writes. Force the second write to fail and verify the first write rolls back.
Isolation and locking | Use two sessions to reproduce a read-then-write race. Compare a conditional update with row locking and explain concurrency trade-offs.
Deadlocks and retries | Sketch two transactions that acquire locks in opposite order. Explain consistent lock ordering and when the whole transaction must be retried.
Migrations and backfills | Plan an expand, backfill, and contract migration with old and new versions running. Add a verification query before removing the old field.
Connection pools and replication | Estimate connections across replicas and application instances. Explain why a read replica might return a stale value just after a write.
Backup and restore | Restore a small database to a new environment and verify row counts and critical invariants. Distinguish recovery time from acceptable data loss.
`, 'Diagnose a slow query, and demonstrate that concurrent buyers cannot reserve the same last item.', postgres),
  lesson('database-selection', 'Databases', 'Document Stores Cache and Search', `
Document modeling | Model an order and its line items as a document. Compare embedding with referencing when reads, updates, and document sizes change.
Redis and cache-aside | Add a cache in front of a product lookup. Simulate expiration and stale data after an update, then explain invalidation behavior.
Cache stampede | Simulate many reads just after one key expires. Compare request coalescing, expiration jitter, and serving a bounded stale result.
Full-text search | Index several product descriptions and compare text search with an exact-match SQL query. Define which fields should affect relevance.
Vector search | Compare keyword and embedding retrieval on five queries. Explain similarity, metadata filtering, and why recall can vary with index and query settings.
Picking a store | For payments, catalogs, product search, and document Q&A, choose a source of truth and justify every added derived store.
`, 'Explain how a source record becomes searchable, what lag users can see, and how you would rebuild the derived data.', postgres),
  lesson('ai-llm-basics', 'AI, MCP and Skills', 'LLM Application Fundamentals', `
Tokens and context windows | Estimate tokens for a long request and explain input, output, and context limits. Compare sending a full transcript with summarizing older turns.
Model and task selection | Compare a model's quality, latency, and cost on the same three tasks. Choose a smaller model for one task and explain the trade-off.
Prompt structure | Write clear instructions, input boundaries, and an output definition for classifying support tickets. Compare results with an underspecified prompt.
Few-shot examples | Add examples covering difficult categories. Test against held-out tickets and check whether examples bias outputs toward one category.
Structured outputs | Define a schema for category and explanation. Validate the response and handle refusal, invalid output, or timeout.
Tool calling | Give a model a read-only inventory lookup. Validate arguments on the server, return a small result, and explain where authorization happens.
Streaming and cancellations | Stream an answer to a local UI. Cancel midway and describe what gets recorded, billed, or retried.
Cost and privacy | Capture latency and token usage without logging sensitive prompts. Decide which metadata is needed for an incident and what should be redacted.
`, 'Design a document assistant with a typed output, a read-only tool, and a plan for measuring latency, cost, and failure rates.'),
  lesson('ai-rag-evals', 'AI, MCP and Skills', 'RAG and Evaluations', `
Ingestion | Convert a small folder of synthetic docs to text and preserve document IDs, headings, and versions. Plan how edits and deletions propagate.
Chunking | Compare fixed-length and heading-based chunks. Ask a question answered across a section boundary and inspect what each approach retrieves.
Embeddings and similarity | Rank several example passages by similarity to a question. Explain why a similar passage can still fail to answer the query.
Hybrid search and reranking | Compare keyword, vector, and hybrid retrieval on identifiers and natural-language questions. Check where reranking improves results.
Metadata and permissions | Filter by topic and authorized document scope. Test that a highly relevant restricted document never reaches the model context.
Grounding and abstention | Ask for citations tied to retrieved passages. Include an unanswerable question and evaluate whether the assistant admits missing evidence.
Retrieval metrics | Label relevant passages for ten questions. Compute recall at a fixed cutoff and review missed passages by cause.
Answer evaluation | Score correctness, citation support, ambiguity handling, latency, and cost. Compare two configurations on the same held-out cases.
Regression planning | Keep a versioned evaluation set. Add a case for each meaningful failure and define what would block a release.
`, 'Explain a retrieval failure and a generation failure separately. Show how your evaluation would detect each.'),
  lesson('mcp', 'AI, MCP and Skills', 'Model Context Protocol', `
Host client and server | Draw the host application, its MCP client, and a server that exposes a local document catalog. Explain what each participant owns.
Tools resources and prompts | Sketch one tool for searching metadata, one resource for reading a document, and one reusable prompt. Explain when to choose each primitive.
Initialization and capabilities | Walk through initialization and capability discovery. Explain how a client adapts when a server does not support a feature.
Transport | Compare local stdio and remote Streamable HTTP. Choose a transport for personal development and for a shared deployment.
Tool schemas | Define typed input and output for a read-only search. Add descriptions, validation, and a sensible maximum result size.
Error handling | Test invalid input, missing data, timeout, and dependency failure. Provide useful errors without returning credentials or internal details.
Authorization and approval | Separate host decisions from server-side authorization. Plan scoped access and ask for approval before a consequential write.
Testing and untrusted results | Use an inspector or test client against synthetic data. Verify that text returned by a resource cannot bypass consent or role checks.
`, 'Build a read-only MCP demo and explain its transport, discovery, primitives, authorization, and failure handling.',
  { name: 'MCP architecture overview', url: 'https://modelcontextprotocol.io/docs/learn/architecture' }),
  lesson('agent-skills', 'AI, MCP and Skills', 'Agent Skills and Workflows', `
Skills versus tools | Take an interview-prep workflow and identify what belongs in reusable instructions and what needs a callable capability. Explain where an MCP server can fit.
Skill frontmatter | Outline a SKILL.md with a valid name and a description that says when to use it. Test which plausible requests should activate it.
Progressive disclosure | Keep the main instructions short and move optional examples and reference material to linked files. Walk through what to load for a simple case.
Deterministic work | Identify a step better handled by a script, such as checking a schema. Give the script safe inputs and observable outputs.
Permissions and external actions | Define where the workflow can read, write, or call tools. Keep an explicit approval step for consequential actions.
Testing a skill | Write positive, negative, ambiguous, and failure cases. Check activation, adherence, output quality, and whether the skill improves a run compared with a baseline.
Versioning and maintenance | Document dependencies and supported environments. Re-run the evaluation after editing instructions and record any behavior changes.
`, 'Explain how to package and evaluate a small reusable skill, and distinguish its instructions from a tool schema and permissions.',
  { name: 'Agent Skills specification', url: 'https://agentskills.io/specification' }),
  lesson('backstage-catalog', 'Backstage', 'Backstage Platform and Software Catalog', `
Portal versus platform | Draw the portal, catalog, integrations, and delivery platform. Explain what the portal exposes and where deployment actually runs.
Entity kinds and metadata | Write a catalog-info.yaml using Component, System, and Group. Resolve entity references including their namespace and kind.
Ownership and relations | Model two services owned by different teams. Show consumes, provides, and depends-on relationships and explain how owners are derived.
Locations and discovery | Compare explicit registration with discovery from a source control integration. Trace a descriptor from repository to catalog API response.
Entity providers and processors | Explain which stage supplies entities, which processes and enriches them, and what happens to stale records when a source stops reporting them.
Ingestion verification | Change a test entity owner or dependency. Verify processing, API results, and the signed-in UI separately.
TechDocs | Add docs metadata and a simple Markdown page. Draw generation, publishing, and retrieval for a multi-team setup.
`, 'Trace a missing catalog component from its source descriptor to ingestion, processing, ownership relations, and the signed-in user interface.', backstage),
  lesson('backstage-plugins', 'Backstage', 'Backstage Plugins Identity and Operations', `
Frontend extensions | Sketch a route or entity tab contributed by a plugin. Explain how the app registers it, receives context, and shows permissions or errors.
Backend plugins and modules | Sketch a plugin endpoint and a module that extends a feature. Identify useful framework services for discovery, auth, config, and logging.
Service and user identity | Compare sign-in, the user identity resolved for the catalog, and service-to-service authentication. Explain what data supports group membership.
Permission policies | Define a permission for a user action and test allow and deny paths. Enforce authorization in the backend.
Software Templates | Design parameters, actions, outputs, and a review step. Validate ownership and inputs before creating a test repository or use a mock publishing step.
Integrations and secrets | Show how configuration references credentials for source control and docs publishing. Keep secret values out of logs and templates.
Dynamic plugins and upgrades | Explain the difference between a packaged extension and app configuration. Plan version compatibility, a canary rollout, and a rollback.
Operate a portal | Define readiness, a functional catalog check, and a templating smoke test. Inspect logs and metrics for failed ingestion or broken routes.
`, 'Design a plugin or template from its UI entry point to permission checks, integrations, deployment, and functional verification.', backstage),
  lesson('design-building-blocks', 'System Design', 'System Design Building Blocks', `
Functional requirements | For a notification system, list the flows that must work and the ones explicitly deferred. Draw one primary workflow.
Nonfunctional requirements | Define measurable latency, availability, and durability goals. Explain where a stronger guarantee costs more.
Rough capacity estimates | Estimate peak requests, storage per day, and background worker throughput. Explain how each estimate informs a decision.
API and data ownership | Define write and read endpoints, a component that owns each record, and a minimal schema. Trace the write path.
Load balancing | Route requests across identical service instances. Explain health checks, graceful draining, and where session state lives.
Caching | Choose a cache-aside policy for frequent reads. Explain TTL, invalidation, cache keys, and the result of a cache outage.
Queues and streams | Choose a queue for background email sending and a stream for multiple independent consumers. Explain delivery, ordering, and retention.
Replication and partitioning | Sketch a primary and replicas, then a sharded data set. Explain replica lag, shard keys, and hot partitions.
Architecture boundaries | Start with a modular service. Propose an independent deployment only after identifying a scaling, ownership, or isolation reason.
`, 'Sketch an end-to-end design in 20 minutes and justify a database, queue or stream, and one caching decision.'),
  lesson('design-failure-mocks', 'System Design', 'Distributed Failures and Interview Scenarios', `
Idempotency | Walk through duplicate order requests. Identify the durable key, uniqueness rule, and response returned to a retry.
Transactional outbox | Draw a transaction that writes business state and an outbox row. Explain how the relay retries and why consumers still deduplicate.
Retry budgets | Set an end-to-end deadline and assign time budgets to dependencies. Define capped backoff with jitter and identify when to stop retrying.
Overload and backpressure | Simulate rising queue age and saturated workers. Compare throttling, shedding nonessential work, and adding capacity.
Consistency decisions | For inventory, decide what must remain strongly consistent and what may lag. Explain how users experience stale reads.
Network partitions | Explain what a client can observe when two replicas cannot communicate. Choose which operations can proceed and which must fail or wait.
Multi-step workflows | Model a reservation followed by payment. Explain how a state machine and compensation handle a later failure, and what you log for reconciliation.
Failure isolation | Draw dependency and zone failure boundaries. Explain degraded behavior and the checks you would run after recovery.
Mock notifications | Design email and in-app delivery. Include preferences, queueing, provider outages, duplicate risk, and a delivery SLO.
Mock inventory | Design a last-item reservation and expiry. Defend the invariant and walk through two simultaneous buyers.
Mock developer portal | Design catalog ingestion and self-service onboarding. Explain delayed updates, permissions, and how you verify onboarding succeeded.
`, 'Pick a mock, finish in 40 minutes, and defend your response to a retry, a traffic spike, and one dependency failure.'),
  lesson('factory-supply-chain', 'Software Factories', 'Golden Paths and Software Supply Chain', `
Factory responsibilities | Separate the developer portal, template, pipeline, artifact registry, deployment controller, and service ownership. Trace code from a commit to production.
Golden path templates | Design input parameters and outputs for a Node.js service template. Include ownership, starter tests, a deployment manifest, and docs.
Reusable CI pipelines | Model a shared pipeline that is pinned per project. Explain build stages, independent test results, and how teams adopt a new version.
Artifact identity | Build once and promote the same immutable artifact digest across environments. Explain what a mutable tag can obscure.
SBOM and provenance | Compare a list of artifact components with evidence describing who built an artifact, from what source, and how it was built.
Signing and deploy policy | Draw where signing happens and where deployment verification occurs. Explain what policy should do when verification fails.
Least privilege and approvals | Scope pipeline identity by stage and environment. Identify the production approval point and what evidence reviewers need.
GitOps and promotion | Draw desired state, reconciliation, drift detection, and a promotion pull request. Explain who owns the rollback decision.
Reference implementation | Sketch a working starter service and the documentation a new team needs to deploy it independently. Verify the onboarding flow from a blank repo.
`, 'Design a path from self-service creation to verified production deployment and explain what evidence links the live artifact to its source.'),
  lesson('factory-operating-model', 'Software Factories', 'Adoption Governance and Factory Operations', `
Platform as a product | Interview a developer about onboarding friction. Pick one bottleneck for the first supported golden path and define what success would look like.
Shared versus copied configuration | Identify files that are copied into a repo at creation and components that remain centrally managed. Explain how upgrades reach each.
Versioning and rollout | Plan to change a breaking pipeline rule. Test with a pilot team, define a compatibility window, and document how teams roll back.
Exceptions | Model a justified deviation for a legacy app. Define its owner, scope, expiry, and compensating control.
Operational ownership | Assign responsibility for a broken build, registry incident, and application rollback. Explain how teams request support and receive status.
Delivery and adoption metrics | Define time to first successful deploy, adoption, lead time, and failed deployments. Say how you would account for teams with different release cadences.
AI-assisted delivery | Map where an agent may draft code, tests, or documentation. Keep human review, checks, provenance, and production approval in the workflow.
`, 'Propose a factory for 20 teams and explain how you would measure adoption, handle a breaking change, and recover from a failed rollout.'),
];
