export const interviewPaths = {
  fullstack: {
    name: 'Full-stack',
    topics: ['javascript-fundamentals', 'react-fundamentals', 'react-hooks-state', 'big-o', 'node-api', 'database-queries', 'database-production', 'system-design', 'project-stories'],
  },
  frontend: {
    name: 'Frontend',
    topics: ['javascript-fundamentals', 'javascript-async-browser', 'frontend-typescript', 'react-fundamentals', 'react-hooks-state', 'html-css-accessibility', 'react-production', 'frontend-architecture', 'project-stories'],
  },
  backend: {
    name: 'Backend',
    topics: ['node-runtime', 'node-api', 'database-queries', 'database-production', 'apis', 'security', 'design-failure-mocks', 'project-stories'],
  },
  python: {
    name: 'Python backend',
    topics: ['python-fundamentals', 'python-services', 'database-queries', 'database-production', 'apis', 'security', 'design-failure-mocks', 'project-stories'],
  },
  coding: {
    name: 'Coding round',
    topics: ['big-o', 'trees-graphs', 'javascript-fundamentals', 'testing'],
  },
  platform: {
    name: 'Platform and DevOps',
    topics: ['backstage-catalog', 'backstage-plugins', 'factory-supply-chain', 'factory-operating-model', 'cloud', 'reliability', 'design-failure-mocks', 'project-stories'],
  },
  ai: {
    name: 'Applied AI',
    topics: ['python-fundamentals', 'python-services', 'ai-llm-basics', 'ai-rag-evals', 'mcp', 'agent-skills', 'security', 'project-stories'],
  },
};

// A split carries the old checkbox to its first exercise. Other exercises get new, stable keys.
const splits = {
  'Array transformations': [
    ['Array.map', 'Use [2, 5, 8] as prices. Double each price, then write a second map that renders each as a dollar label.', 'The doubled result is [4, 10, 16]. The labels can be ["$2", "$5", "$8"]. map returns a new array, and the original prices stay intact.'],
    ['Array.filter', 'From [2, 5, 8], keep prices at least 5. Repeat with no matches. Explain whether the callback can stop after the first match.', 'The results are [5, 8] and []. filter tests each present element and returns an array of all matches.'],
    ['Array.find', 'From [2, 5, 8], return the first price at least 5. Change the threshold to 10 and handle the result.', 'The results are 5 and undefined. find stops on the first matching value. Check for undefined explicitly if zero can be a valid result.'],
    ['Array.some', 'Decide whether any price in [2, 5, 8] exceeds 4. Log the callback inputs, then try an empty array.', 'The first call returns true after checking 2 and 5. An empty array returns false.'],
    ['Array.every', 'Decide whether all prices in [2, 5, 8] are positive. Test [2, 0, 5] and an empty array. Add a check if your form requires at least one item.', 'The results are true, false, and true. every stops at the first failure. Use an explicit length check when an empty list is invalid.'],
    ['Array.reduce', 'Sum [2, 5, 8] with an initial value of zero. Test an empty input and trace the accumulator after each element.', 'The accumulator progresses 0 → 2 → 7 → 15. The empty input returns 0 with that initial value.'],
  ],
  'Maps and sets': [
    ['Map lookups', 'Count IDs in ["a", "b", "a"]. Read the count for a missing ID with a default of zero.', 'The counts are a → 2 and b → 1. Map.get returns undefined for an absent key. Use get(key) ?? 0 to default without replacing a stored zero.'],
    ['Set membership', 'Deduplicate ["a", "b", "a"] and check membership for "b". Repeat with two distinct object literals that have the same fields.', 'The string set contains a and b, in insertion order. Both distinct objects remain because their identities differ.'],
  ],
  'Promise combinators': [
    ['Promise.all', 'Start one promise that rejects first and another that resolves later. Predict the result of Promise.all and see whether the later work runs.', 'The combined promise rejects as soon as the first rejection is observed. It does not cancel the other work.'],
    ['Promise.allSettled', 'Run one successful request and one rejected request. Preserve successful results and build a list of retry candidates.', 'The results are ordered by input and record each item as fulfilled with a value or rejected with a reason.'],
    ['Promise.any', 'Try a fast rejection and a slower success. Then make every input reject.', 'The first run fulfills with the slower success. If every input rejects, the result rejects with an AggregateError.'],
    ['Promise.race', 'Race a request against a shorter timeout. Observe the request after the race settles and add explicit cancellation if available.', 'The first settlement determines the result, so the timeout can win. The race does not cancel the request by itself.'],
  ],
  'Updater functions and batching': [
    ['State updater functions', 'Start at zero and call setCount(count + 1) three times in one click handler. Repeat with setCount(current => current + 1).', 'The first click from zero ends at 1 because the render snapshot is the same for all three calls. The updater form ends at 3 because React applies each queued updater to the result of the previous one.'],
    ['Batching state updates', 'Update a loading flag and an error value during the same click. Inspect commits with React DevTools and explain when the UI sees both new values.', 'React batches the updates from this handler. The committed UI reflects both updates together. Reading state immediately in the handler still gives that render’s snapshot.'],
  ],
  'Controlled and uncontrolled inputs': [
    ['Controlled inputs', 'Build an input with value and onChange. Display the current text beside it and add a Reset button.', 'The displayed value comes from React state. onChange keeps state in sync and Reset can clear the state and input together.'],
    ['Uncontrolled inputs', 'Build the same form with defaultValue. Read the current input with FormData after the user edits it.', 'The DOM owns edits after initialization. FormData reads the current value on submit when the input has a name.'],
  ],
  'Props and composition': [
    ['Props and callbacks', 'Give a child a label and onSelect callback. Update a parent-owned selection when the child button is pressed.', 'The parent passes data and behavior down. The child calls the callback and the parent updates selection.'],
    ['Composition with children', 'Build a reusable Card that accepts children. Render a settings form and an activity list inside the same component.', 'The Card provides layout without needing to know either feature’s data or state.'],
  ],
  'Utility types': [
    ['TypeScript Pick', 'Starting with User = { id: string, name: string, email: string }, define a type that exposes only id and name.', 'Pick<User, "id" | "name"> keeps exactly those declared fields with their original types. Verify that reading email from the resulting type fails.'],
    ['TypeScript Omit', 'Define a version of User without email. Then add a phone number to User and inspect the resulting type.', 'Omit<User, "email"> excludes email and keeps other declared fields, including the newly added phone field. Use Pick when the public fields should be an explicit allowlist.'],
    ['TypeScript Partial', 'Make a Settings type with theme and locale. Type a patch that can update either one separately.', 'Partial<Settings> makes both properties optional at the top level. Check whether an empty patch is valid for your API and validate it if needed.'],
    ['TypeScript Record', 'Create a map of display labels keyed by the states "pending", "sent", and "failed". Omit one label and run the type checker.', 'Record<Status, string> requires a string for every member of the Status union. The missing label produces a type error.'],
  ],
  'Grouping and aggregates': [
    ['SQL GROUP BY', 'Make an orders table with two paid orders for A, one unpaid order for A, and one paid order for B. Count paid orders per customer.', 'Filter paid rows with WHERE, GROUP BY customer, and use COUNT(*). The counts are A → 2 and B → 1.'],
    ['SQL HAVING', 'Extend the paid-orders query to return only customers with at least two paid orders.', 'Keep the paid status check in WHERE and apply HAVING COUNT(*) >= 2 after grouping. Only A remains.'],
  ],
  'Threads and processes': [
    ['Python threads', 'Run five blocking I/O calls in a bounded thread pool. Compare elapsed time with the serial version.', 'Threads can overlap time spent waiting on I/O. Use a bounded pool and choose deadlines. A speedup depends on the dependency and work involved.'],
    ['Python processes', 'Compare a pure-Python CPU calculation run sequentially and in a process pool. Try both tiny and large jobs.', 'Processes can use separate CPU cores and stay independent of each other’s interpreter lock. Small jobs may get slower due to startup and serialization overhead.'],
  ],
  'Entity providers and processors': [
    ['Backstage entity providers', 'Sync a synthetic source that contains two components. Remove one from the source and describe how the provider reports the new set.', 'A provider supplies original entities to the catalog and can replace its assigned set with a full update or add and remove entities with a delta.'],
    ['Backstage entity processors', 'Read a synthetic descriptor and enrich its metadata with a value from a test fixture. Mark a malformed descriptor as invalid.', 'A processor operates during catalog processing. It can validate, transform, enrich, or emit related entities after ingestion.'],
  ],
  'Tools resources and prompts': [
    ['MCP tools', 'Design a read-only search operation whose input is a query and whose output is matching document metadata.', 'A tool describes a callable operation with input validation. The server scopes access before returning results.'],
    ['MCP resources', 'Represent a single document as a resource URI. Explain how the client can read it.', 'A resource exposes contextual data addressed by URI. Reading it must still respect permission boundaries.'],
    ['MCP prompts', 'Define a named document-review prompt with a document identifier as an argument.', 'A prompt is a reusable message template exposed for client use. Selecting it does not confer access to restricted documents.'],
  ],
  'SBOM and provenance': [
    ['Software bill of materials', 'Given an image with an application library and an operating system package, sketch their entries and what information helps identify versions.', 'An SBOM inventories components, typically including identifiers and versions. It doesn’t prove who built the image or from which revision.'],
    ['Build provenance', 'Sketch an attestation linking an artifact digest to a repository revision and build environment. Explain what a production verifier checks.', 'Provenance describes how an artifact was produced. Verify a trusted attestation and confirm its subject digest matches the artifact being deployed.'],
  ],
};

export function prepareTasks(tasks) {
  return tasks.flatMap((task, index) => {
    const parts = splits[task.title];
    if (!parts) return [{ ...task, key: String(index) }];
    return parts.map(([title, body, answer], part) => ({
      title, body, answer, key: part ? `${index}-${part}` : String(index),
    }));
  });
}

// The first-pass indices refer to the original lesson order. Split parts inherit that priority.
export const topicGuidance = {
  'javascript-fundamentals': [[0, 2, 3, 7, 9, 10, 11], 'What does a closure keep, and why can a shallow copy still mutate the original?', 'A closure retains access to its lexical environment. Each call to a counter factory creates a different environment. Spreading an object copies its own enumerable properties into a new object, so a nested object is still shared unless you copy that level as well.'],
  'javascript-async-browser': [[1, 3, 4, 5, 6, 9], 'A search for “a” finishes after a search for “ab”. How do you keep the results correct?', 'Abort the older fetch or discard a result whose request ID is no longer current. Treat cancellation differently from failure, and check response.ok because fetch can resolve successfully for a 404 response.'],
  'frontend-typescript': [[1, 2, 3, 4, 7], 'How would you model an API response and render its possible states?', 'Validate external JSON at runtime. Model loading, success with data, and failure with an error as different discriminated-union variants. Switch on the discriminant so only the success branch can read data.'],
  'html-css-accessibility': [[0, 1, 3, 5, 7], 'What must happen for a keyboard user when a modal opens and closes?', 'Give the modal an accessible name, focus a meaningful element inside, keep keyboard interaction within a modal, support Escape where appropriate, and restore focus to the trigger or a logical successor.'],
  'react-fundamentals': [[1, 3, 5, 6, 8, 9, 10], 'Why do row inputs move to the wrong item after a reorder?', 'React matches siblings by key and type. An index key follows the position, so local state can stay with the wrong item. A stable item ID follows the item. Store selection once and derive the selected record from the current list.'],
  'react-hooks-state': [[0, 1, 2, 3, 4, 10], 'Where would you put a filter calculation, a submit action, and a WebSocket subscription?', 'Calculate the filtered list during render, submit in the event handler, and synchronize the external subscription in an effect with cleanup and the relevant dependencies.'],
  'react-production': [[0, 1, 3, 6, 7, 10], 'A page loads slowly and reports a hydration mismatch. How do you separate the problems?', 'Measure network and rendering work separately. Compare the server output with the client’s first render and remove nondeterministic values from that initial render. Profile a repeatable slow interaction before adding memoization.'],
  'frontend-architecture': [[0, 1, 2, 5, 6], 'Where should dashboard filters and an unfinished edit live?', 'Put shareable filters in the URL, hold the unsaved edit in local form state, and manage fetched data through a server-data cache. Test business rules directly and verify one critical user path end to end.'],
  'node-runtime': [[1, 3, 6, 7, 9], 'An endpoint uses async functions but all requests slow down during one calculation. Why?', 'CPU-bound JavaScript can block the event-loop thread until it yields. Move the calculation to a worker or separate job, bound concurrency, and compare event-loop delay and endpoint latency before and after.'],
  'node-api': [[1, 2, 3, 4, 6, 7], 'How would you structure a create endpoint so it can be retested and safely retried?', 'Validate at the HTTP boundary, keep domain rules in a service, inject the persistence adapter, and enforce invariants or idempotency in the database. Test the real transaction and repeat the request after a simulated timeout.'],
  'python-fundamentals': [[0, 2, 3, 4, 5, 9], 'Why does def add(item, items=[]) leak earlier calls into later results?', 'Default arguments are evaluated when the function is defined. Use a None default and build a new list for each call that omits it. Verify that two calls produce independent lists.'],
  'python-services': [[0, 2, 3, 5, 6], 'What happens if a FastAPI async route calls a blocking client?', 'A blocking call can occupy the event-loop thread and delay other requests. Use an asynchronous client or offload the blocking work to a bounded worker pool. Apply a deadline and measure under concurrent requests.'],
  'database-queries': [[0, 1, 2, 3, 4, 6], 'How do you return the latest order per customer, including customers with no orders?', 'Rank orders with ROW_NUMBER partitioned by customer and ordered by timestamp and ID descending. LEFT JOIN to customers and put the rank condition in ON so customers without a match still appear.'],
  'database-production': [[0, 2, 3, 4, 5], 'Two requests try to buy the last unit. What database statement protects inventory?', 'Use an atomic conditional update such as UPDATE inventory SET stock = stock - 1 WHERE id = ? AND stock > 0, using the placeholder syntax for your driver. Treat zero affected rows as no stock and record related changes in the same transaction.'],
  'database-selection': [[0, 1, 2, 5], 'Should an order status page read from the cache when the customer just paid?', 'Define the freshness requirement first. Keep the database as the source of truth. If the customer needs immediate confirmation, return committed state or bypass stale cached data for that read. Decide how updates invalidate or refresh the cache.'],
  'ai-llm-basics': [[0, 2, 4, 5, 7], 'How do you make a model-suggested inventory lookup safe and predictable?', 'Constrain the input schema, validate it again on the server, enforce the caller’s permissions, set a deadline, and return a minimal structured result. Handle refusal and malformed output, and measure latency and cost.'],
  'ai-rag-evals': [[1, 3, 4, 5, 6, 7], 'A RAG assistant answers incorrectly. How do you tell whether retrieval or generation is responsible?', 'Inspect the retrieved passages against labeled relevant sources. If the right evidence is missing, measure and improve retrieval. If the evidence was present, check whether the answer used it, cited it accurately, or should have abstained.'],
  mcp: [[0, 1, 2, 3, 4, 6], 'Where do tool discovery, input validation, and authorization happen in an MCP application?', 'The host uses a client to connect and discover server capabilities and tools. The server validates input, enforces access, and bounds results. A host approval step is separate from the server’s permission check.'],
  'agent-skills': [[0, 1, 2, 4, 5], 'What belongs in a skill, and how would you know it improves an agent workflow?', 'Describe when to activate it, keep the main procedure compact, link only the needed references, and state permission boundaries. Compare runs with and without the skill on expected, unrelated, ambiguous, and failure requests.'],
  'backstage-catalog': [[0, 1, 2, 4, 5], 'A repository has a descriptor but its component is missing. What do you inspect?', 'Verify the source is registered or discovered, check provider or processor activity and validation errors, then query the catalog for the expected entity reference and relations. Confirm the signed-in user can see it in the portal.'],
  'backstage-plugins': [[0, 1, 2, 3, 4, 7], 'How would you design a template that only the owning team can run?', 'Resolve user and team identity, enforce action and resource permissions at the backend, validate template input, and test allowed, denied, and failed creation. Verify the resulting repository and catalog entry as the intended user.'],
  'design-building-blocks': [[0, 1, 2, 3, 5, 6], 'Which part of a notification design can wait until after the API responds?', 'Commit the notification intent durably before acknowledging it. Send email asynchronously to isolate provider latency. Define separate targets for API acceptance and end-to-end delivery, and watch queue age.'],
  'design-failure-mocks': [[0, 1, 2, 3, 4, 8], 'What if the provider accepts an email and the worker crashes before recording success?', 'A redelivered job can repeat the provider call. Use a stable idempotency key when the provider supports it, keep durable attempt state, and distinguish unknown outcomes from permanent failures. Explain what duplicate risk remains.'],
  'factory-supply-chain': [[0, 1, 2, 3, 4, 5, 7], 'How do you prove the image tested in staging is the image deployed to production?', 'Build once and use its immutable digest in each environment. Promote that digest, verify the signature and trusted provenance at deployment, and keep the approval and deployment records linked to it.'],
  'factory-operating-model': [[0, 1, 2, 4, 5], 'A breaking pipeline policy affects 20 teams. How do you roll it out?', 'Version the shared pipeline, pilot the change, publish a migration and compatibility window, and identify an owner. Track adoption and failed deployments. Give affected teams a rollback or time-limited exception.'],
  'big-o': [[0, 1, 2, 3, 4], 'Why does the map solution for Two Sum use expected O(n) time and O(n) extra space?', 'Scan once and look up the complement among prior values, then record the current value. Check before inserting so you cannot reuse the current index. With [3, 3] and target 6, the second index finds the first.'],
  'trees-graphs': [[0, 1, 2, 4], 'Which traversal finds a shortest path in an unweighted graph?', 'BFS explores vertices by distance in edges. Mark vertices visited when enqueuing them, store parents to reconstruct the path, and account for O(V + E) time with adjacency lists.'],
  'typescript-node': [[0, 1, 2, 4], 'How would you fetch 100 records with at most five requests in flight?', 'Use a bounded worker pool, pass an abort signal or deadline, report partial failures, and retain input order if callers depend on it. Avoid treating a rejected aggregate promise as cancellation.'],
  apis: [[0, 1, 2, 4], 'How does an API handle the same idempotency key with different content?', 'Scope the key to the caller and operation and store enough information to compare requests. Replay a matching completed result. Reject a mismatched payload and use a durable uniqueness rule to prevent concurrent duplicates.'],
  sql: [[0, 1, 2, 3], 'Why can a right-side filter in WHERE turn a LEFT JOIN into an inner join in practice?', 'When there is no right-side match, the right fields are NULL. A predicate such as status = paid evaluates to unknown and WHERE removes that row. Put the predicate in ON when preserving left-side rows is the goal.'],
  react: [[0, 1, 2, 4], 'A list is slow and sometimes shows old search results. What evidence do you seek?', 'Use the Network panel to check request timing and stale responses, and React Profiler to measure rendering. Fix request cancellation or ordering first if wrong results occur. Compare rendering before and after any optimization.'],
  security: [[0, 1, 2, 3], 'An admin in tenant A requests a record from tenant B. Where do you stop it?', 'Authenticate the token, then authorize the requested action on that specific resource and tenant. Query under the tenant constraint and test cross-tenant rejection. A frontend button check is insufficient.'],
  testing: [[0, 1, 2, 3], 'Which test proves a retry creates exactly one durable record?', 'An integration test against the real database constraint and transaction. Send repeated or concurrent requests, assert the response behavior, and inspect that exactly one record was committed.'],
  cloud: [[0, 1, 2, 4], 'Pods are Ready, but authenticated requests fail. What do you verify next?', 'Replay the exact workflow and correlate failures with route, ingress, app, and dependency telemetry. Check the recent change and decide whether to roll back. Verify recovery with the same authenticated request.'],
  reliability: [[0, 1, 2, 3], 'The average latency looks stable but p99 and queue age climb. What do you do?', 'Check the distribution and affected routes, trace slow requests, and correlate queue age with provider latency and worker saturation. Choose a mitigation, then confirm the user-facing SLI recovers.'],
  'system-design': [[0, 1, 2, 3, 4], 'How do you present a senior-level notification design in 40 minutes?', 'Start with scope and measurable guarantees. Estimate peak traffic, sketch the durable write and async delivery paths, analyze a failure that threatens those guarantees, and close with a trade-off and an operational signal.'],
  'software-factories': [[0, 1, 2, 3, 4], 'What does a golden path own from a new project to a deployed service?', 'The template starts the repo and catalog entry, shared CI builds an identifiable artifact, and the deployment controller promotes the same verified digest. Explain what the platform team owns, and what the service team can change.'],
  'factory-patterns': [[0, 1, 2, 3], 'When is Abstract Factory a better fit than one factory function?', 'Use one factory function to choose a Sender. Use Abstract Factory when you need a coordinated family, such as a provider’s matching Sender and WebhookVerifier. Keep behavior and construction separate enough to test with fakes.'],
  'project-stories': [[0, 1, 2, 3, 4], 'What makes a technical project story credible at senior level?', 'State the constraint, options, your decision, and the evidence for impact. For example, describe the rollout check you added, the specific user failure it revealed, how you corrected it, and what you measured after.'],
  'role-tracks': [[0, 1, 2, 3, 4], 'What should change when applying the same system design to a different business domain?', 'Start from the new invariant and operational constraints. Payments need precise state and reconciliation, SaaS needs tenant isolation, and a public service may need accessible flows and clear auditability. Adapt the data model and tests to that risk.'],
};
