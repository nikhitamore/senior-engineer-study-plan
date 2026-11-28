export const topics = [
  {
    "id": "big-o",
    "category": "Coding",
    "title": "Big O, Arrays and Maps",
    "tasks": [
      {
        "title": "Big O",
        "body": "Describe how work grows as the input grows. Count comparisons for a single loop, two independent loops, and two nested loops over the same array. If the latter compares every pair, its time grows roughly with n². Count extra storage separately from the input and output. Compare the extra space used by two counters with a copy of the array."
      },
      {
        "title": "Arrays and strings",
        "body": "An array stores items by position. Practice reading or updating an index, appending, and inserting at the front. Explain why a middle insertion generally shifts elements. Reverse a string by walking inward from both ends. Then solve “longest substring without repeated characters” with a sliding window and test an empty string and repeated characters."
      },
      {
        "title": "Two Sum with a Map",
        "body": "A map stores key–value pairs, while a set tracks membership. Count the frequency of each ID with a Map. Solve Two Sum first by checking every pair, then by storing values you have seen. Explain the expected O(n) time and O(n) extra space of the map version, including what happens with [3, 3] and target 6."
      },
      {
        "title": "Two pointers and sorting",
        "body": "On [1, 2, 4, 7, 11], find two sorted values that add to 9. Explain why you can safely move one pointer at each step. Then merge overlapping intervals such as [1, 3], [2, 5], [8, 10]. Explain why sorting dominates the runtime and decide what touching intervals mean."
      },
      {
        "title": "Binary search",
        "body": "Find the first index whose value is at least 4 in [1, 2, 4, 4, 8]. Write down the range that could still contain the answer after each comparison. Test duplicates, a missing value, and an empty array. Explain why halving the range gives O(log n) time."
      }
    ],
    "priority": "First pass · Coding round",
    "intro": "Start here if the data structures list felt unfamiliar. Use TypeScript, a blank editor, and small inputs you can trace by hand.",
    "ready": "In 25 minutes, solve Two Sum and one variation from a blank editor. Run three tests. Explain which data structure saved work, what extra space it costs, and an input that breaks a naive solution.",
    "reference": {
      "name": "MIT algorithms practice",
      "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/practice-problems/"
    }
  },
  {
    "id": "trees-graphs",
    "category": "Coding",
    "title": "Stacks, Queues, Trees and Graphs",
    "tasks": [
      {
        "title": "Stack",
        "body": "Last in, first out. Push opening brackets and pop to check each closing bracket. Trace ([{}]) and ([)]. Test an extra closing bracket and an unmatched opener. Explain why a single scan takes O(n) time."
      },
      {
        "title": "Queue and linked list",
        "body": "First in, first out. Build an array-backed queue with a head index and use it in a traversal. Explain the cost of repeatedly shifting an array and how to reclaim consumed space in long-lived queues. Reverse a singly linked list by saving the next pointer before changing it. Test an empty list and a one-node list."
      },
      {
        "title": "Tree",
        "body": "Each node branches to children. Traverse a binary tree in depth-first order with recursion and level by level with a queue. Use the depth-first version to find maximum depth. Compare stack usage on a balanced tree and a path-shaped tree."
      },
      {
        "title": "Heap",
        "body": "A priority queue backed by a heap gives quick access to the smallest or largest item. Use a min-heap of size k to keep the top k deploy durations. Compare sorting all n durations with O(n log k) time for k greater than one, and explain why a plain queue cannot pick the smallest retained item efficiently."
      },
      {
        "title": "Graph",
        "body": "Represent a service dependency graph with an adjacency list. Use BFS to find a shortest path in an unweighted graph, DFS to find reachable nodes, and topological sorting to produce a build order. Add a cycle and explain how processing fewer than all nodes signals that an ordering is impossible."
      },
      {
        "title": "If the role emphasizes algorithms",
        "body": "Try one dynamic programming problem, such as minimum coins for a target. Define the subproblem, base case, recurrence, and evaluation order. Check an unreachable target."
      }
    ],
    "priority": "First pass · Coding round",
    "ready": "Given build dependencies, produce a valid build order in 30 minutes. Test independent services and a cycle. Explain O(V + E) time with an adjacency list, where V is services and E is dependencies."
  },
  {
    "id": "typescript-node",
    "category": "Coding",
    "title": "JavaScript, TypeScript and Node.js",
    "tasks": [
      {
        "title": "Closures and references",
        "body": "Write a counter function that retains state between calls. Copy an object containing a nested preferences object with spread syntax, mutate the nested field, and predict what happens to the original. Explain which values are shared and how you would update nested React state safely."
      },
      {
        "title": "Promises and the event loop",
        "body": "Put a synchronous log, Promise.then, and setTimeout in one Node script. Predict the output before running it. Then compare Promise.all and Promise.allSettled with one rejection. Check whether already-started operations continue after Promise.all rejects."
      },
      {
        "title": "TypeScript boundaries",
        "body": "Define a union for queued, sent, and failed notifications. Narrow by status so a failure reason only exists on failed notifications. Parse an untrusted payload received as unknown and reject an incorrectly typed field. Explain what runtime validation adds to static types."
      },
      {
        "title": "Generics",
        "body": "Implement a Page<T> type and a helper that reads an ID from objects constrained to have an ID. Explain what the generic retains about the caller’s type and identify a place where a concrete type is simpler."
      },
      {
        "title": "Node concurrency",
        "body": "Fetch a list using a maximum of five concurrent requests. Pass a timeout or abort signal to the client, decide how failures are reported, and check result ordering. Explain why an async function can still block the event loop when it performs CPU-heavy work. For a backend-heavy role, explain when to use worker threads and how stream backpressure caps memory growth."
      }
    ],
    "priority": "First pass · Language and backend rounds",
    "ready": "In 30 minutes, implement bounded fetching or a typed event decoder. Cover a timeout or bad input. Explain one runtime behavior you verified by running the code.",
    "reference": {
      "name": "TypeScript narrowing",
      "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    }
  },
  {
    "id": "apis",
    "category": "Backend",
    "title": "HTTP, Networking and APIs",
    "tasks": [
      {
        "title": "Trace a request",
        "body": "Draw the route from browser to DNS, TCP and TLS, ingress, API process, and database. For a slow response, identify what you would inspect at each hop. Explain why 502 points to a bad upstream response and 504 to an upstream timeout at a gateway."
      },
      {
        "title": "Methods and responses",
        "body": "Draft GET /orders, POST /orders, and PATCH /orders/{id}. Pick example responses for creation, invalid input, unauthenticated access, forbidden access, a missing order, and a conflicting update. Explain which methods are safe or idempotent by HTTP semantics and what your application guarantees."
      },
      {
        "title": "Validation and evolution",
        "body": "Write a small request and response contract, including a validation error shape. Plan one additive field change and one breaking rename. Explain how old clients continue to work and how you would test the contract."
      },
      {
        "title": "Pagination and delivery",
        "body": "Sketch offset pagination and a cursor based on timestamp plus ID. Insert a row between consecutive reads and reason about skip and duplicate behavior. Compare polling, server-sent events, WebSockets, and webhooks for delivering a status change."
      },
      {
        "title": "Idempotent creation",
        "body": "Walk through a timeout after an order commits, followed by a retry. Use a key scoped to the caller and operation and a database uniqueness constraint. Specify what a retry returns and what happens if the same key comes with a different request body. Explain how you prevent concurrent duplicate creation."
      }
    ],
    "priority": "First pass · Backend and architecture rounds",
    "ready": "Design the create and list endpoints on paper in 20 minutes. Walk through a timeout, a conflicting update, and an authenticated user reading an order they may not access."
  },
  {
    "id": "sql",
    "category": "Backend",
    "title": "SQL and Data Modeling",
    "tasks": [
      {
        "title": "Build a tiny dataset",
        "body": "Create customer, order, and notification tables with primary and foreign keys. Add two customers, one with zero orders. Write INNER JOIN and LEFT JOIN queries and predict the row counts. Explain what happens when a right-table filter moves from ON to WHERE."
      },
      {
        "title": "Summaries and window functions",
        "body": "Write a query for customers with at least two orders using GROUP BY and HAVING. Then use ROW_NUMBER partitioned by customer to find the latest order, with a unique ID to break timestamp ties. Insert a tie to test the result."
      },
      {
        "title": "Constraints and indexes",
        "body": "Express required and unique values in the schema. Use EXPLAIN ANALYZE to compare a query for recent orders before and after an index on customer ID and order time. Check what changes in the plan and explain the storage and write costs of the index."
      },
      {
        "title": "Transactions and concurrency",
        "body": "Use two database sessions to reason through two buyers reserving the last item. Contrast read-then-write with a single conditional UPDATE that checks available stock. Observe the affected row count. Explain atomicity, isolation, lost updates, and when an explicit lock or transaction retry is needed."
      },
      {
        "title": "Changes in production",
        "body": "Plan to add a required field while old and new code overlap. Add it compatibly, backfill in batches, verify, and enforce the constraint after old writers are upgraded. Explain which steps can be rolled back and how a restore fits into recovery."
      }
    ],
    "priority": "First pass · SQL and backend rounds",
    "ready": "In 30 minutes, write the latest-per-customer query and explain how the last-item reservation keeps stock from going negative. Show a query or constraint that enforces correctness.",
    "reference": {
      "name": "PostgreSQL transactions",
      "url": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    }
  },
  {
    "id": "react",
    "category": "Frontend",
    "title": "React, Browser and Accessibility",
    "tasks": [
      {
        "title": "Rendering and state",
        "body": "Make a small notification list with row inputs, reorder it, and observe what changes when keys are indexes versus stable IDs. Keep selected ID in state and derive the selected object from the data. Explain what triggers a render and why stable keys preserve the right state."
      },
      {
        "title": "Effects and async UI",
        "body": "Write a filter that fetches results. Simulate an earlier request finishing late and causing stale data. Add cancellation or ignore the outdated response, then verify cleanup. Explain which logic belongs in render, an event handler, or an effect."
      },
      {
        "title": "Server state and performance",
        "body": "Define a cache key that includes the filter and explain how a mutation invalidates the right entries. Profile the list in React DevTools or the browser. Measure a change such as pagination, memoization, or virtualization against the original implementation."
      },
      {
        "title": "Browser and Next.js",
        "body": "Compare what the browser receives for client-rendered, server-rendered, and statically generated pages. Explain hydration with a mismatch example such as different server and client time values. Review client versus server components and which layer may safely read server credentials."
      },
      {
        "title": "HTML CSS and accessibility",
        "body": "Build a dialog opened by a button. Check accessible name, initial focus, Tab behavior, Escape, and focus restoration when closed. Test a form label and validation message using keyboard only. Use Grid or Flexbox at narrow and wide viewport sizes and explain how you chose the layout."
      }
    ],
    "priority": "First pass for frontend roles",
    "ready": "Debug stale search results aloud. Separate network from rendering evidence, show how you verified the fix, and walk through the keyboard path for the same workflow.",
    "reference": {
      "name": "MDN web development modules",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    }
  },
  {
    "id": "security",
    "category": "Backend",
    "title": "Security and Identity",
    "tasks": [
      {
        "title": "Authentication",
        "body": "Draw a login flow with a browser, identity provider, and application. Distinguish OAuth authorization, OIDC identity, and an app session. Explain what an ID token is for, what an access token is for, and where issuer, audience, and expiry are validated."
      },
      {
        "title": "Authorization",
        "body": "Make a role matrix for reader, operator, and admin. For each role, decide whether it can view, create, or cancel an order it owns. Enforce the decision on the API. Add a cross-tenant test and explain why hiding a button is insufficient."
      },
      {
        "title": "Browser defenses",
        "body": "Explain which boundary CORS, CSRF protections, and output encoding protect. Match cookie attributes or CSRF tokens to cross-site requests, safe rendering to untrusted text, and parameterized queries to SQL inputs. Use a code review exercise on your own sample app to verify each control."
      },
      {
        "title": "Data protection",
        "body": "Draw trust boundaries, identify sensitive fields and credentials, and decide who can read them. Plan secret references and rotation. Write an audit event that records actor, action, target, outcome, and timestamp without including credentials or sensitive payloads."
      }
    ],
    "priority": "First pass · Backend and architecture rounds",
    "ready": "Walk an interviewer through an authenticated cross-tenant request, including the exact point where access is denied and the test that proves it.",
    "reference": {
      "name": "OWASP verification requirements",
      "url": "https://asvs.owasp.org/"
    }
  },
  {
    "id": "testing",
    "category": "Coding",
    "title": "Testing, Debugging and Code Design",
    "tasks": [
      {
        "title": "Choose the test level",
        "body": "For order creation, use a unit test for a pure price calculation, an integration test for database uniqueness, a contract test for API compatibility, and an end-to-end test for the buyer workflow. Explain what each test can catch and what dependencies you would replace with fakes."
      },
      {
        "title": "Write useful cases",
        "body": "Write happy-path, boundary, and failure cases. For a retry feature, verify one persisted order after two requests, including concurrent requests. For roles, verify an allowed and denied case. Assert observable outcomes and use controlled time for timeout tests."
      },
      {
        "title": "Debug systematically",
        "body": "Take a flaky test with shared data or timing assumptions. Make it fail repeatedly, write down one hypothesis, and gather evidence with a log, trace, or small reproduction. Fix the cause and confirm a regression test fails against the original code."
      },
      {
        "title": "Refactor an existing module",
        "body": "Split a notification workflow into domain rules, a delivery interface, and an adapter for an external provider. Keep business rules testable without the provider. Replace repeated code only where the responsibilities genuinely match."
      },
      {
        "title": "Git during a regression",
        "body": "In a small repo, use bisect to locate a breaking commit. Compare reverting it on a shared branch with resetting a private branch, and explain how you preserve unrelated work."
      }
    ],
    "priority": "First pass · Practical coding round",
    "ready": "Show a bug, the evidence that identified its cause, a regression test that catches it, and one design decision that made the fix easier to verify."
  },
  {
    "id": "cloud",
    "category": "Production",
    "title": "Cloud, Containers and Delivery",
    "tasks": [
      {
        "title": "Containers",
        "body": "Write a small Dockerfile, build the image, and run it with configuration supplied at runtime. Explain image versus container, what a multi-stage build does, and what the app should do on SIGTERM. Use dummy configuration in the exercise."
      },
      {
        "title": "Kubernetes and OpenShift",
        "body": "Trace a request through ingress or an OpenShift Route, Service, and Pod. Explain Deployment, replicas, readiness, liveness, requests, and limits. Predict what happens when a readiness check fails versus when a liveness check fails."
      },
      {
        "title": "Diagnose a release",
        "body": "Walk through pod events, rollout history, app logs, and routing checks in a practice environment. For a failed change, say when you would roll back, how you would verify an authenticated user workflow, and which signals tell you the rollout is healthy."
      },
      {
        "title": "CI and cloud basics",
        "body": "Draw build, test, registry, and deployment stages using GitLab CI or GitHub Actions. In one cloud, map IAM, network boundaries, managed SQL, queues, and object storage to the design. Explain where infrastructure as code fits and which costs grow with usage."
      },
      {
        "title": "Safe rollout",
        "body": "Plan the order for an API change with old and new clients plus a database migration. Compare a feature flag, staged rollout, and rollback. Explain how to keep the previous application version usable while schema changes roll out."
      }
    ],
    "priority": "First pass for platform roles",
    "ready": "Explain a rollout that appears healthy in Kubernetes while a user journey fails. Name the first three checks you would make and what each result would rule in or out."
  },
  {
    "id": "reliability",
    "category": "Production",
    "title": "Reliability and Observability",
    "tasks": [
      {
        "title": "Define what users experience",
        "body": "Pick a measure for successful notification delivery within 60 seconds. Define eligible events and the measurement window, pick a target, and calculate how many misses a 99.9% target permits per 100,000 eligible events. Explain what would skew the measure."
      },
      {
        "title": "Use the right signal",
        "body": "Draw a request that crosses an API, queue, and worker. List fields for correlated logs, metrics for error rate and queue age, and trace spans that explain latency. Explain what p95 measures and how a high p99 can reveal a problem hidden by the average."
      },
      {
        "title": "Diagnose a slowdown",
        "body": "In a small app or on paper, compare a slow query, an overloaded worker, and a slow provider. For each, write the evidence that would distinguish it from the other two and the first mitigation you would try."
      },
      {
        "title": "Respond and verify",
        "body": "Rehearse an incident response for intermittent 504s after a deploy. State impact, check recent changes, choose an owner, mitigate, and verify with the original user journey. Write a short incident review that links a contributing cause to a concrete follow-up."
      },
      {
        "title": "Performance experiment",
        "body": "Load-test the same endpoint before and after a change. Keep request mix and load fixed. Report throughput, errors, and latency, then explain the cost of the improvement. For a platform role, add a restore exercise and explain recovery time versus acceptable data loss."
      }
    ],
    "priority": "First pass for platform roles",
    "ready": "Given a rising error rate and normal pod health, describe a plausible investigation, the result that would trigger rollback, and how you would verify recovery.",
    "reference": {
      "name": "Google SRE Workbook",
      "url": "https://sre.google/workbook/table-of-contents/"
    }
  },
  {
    "id": "system-design",
    "category": "Architecture",
    "title": "System Design Mock Interview",
    "tasks": [
      {
        "title": "Minutes 0–5",
        "body": "Clarify users and scope. For notifications, start with in-app and email delivery, user preferences, and history. Ask which channel needs fast delivery, whether duplicates are acceptable, and what happens if a provider is unavailable."
      },
      {
        "title": "Minutes 5–10",
        "body": "Make a sizing assumption. For practice, 1 million events a day is about 12 events per second on average. If peak is 10 times average, design for about 120 events per second. At 1 KB per event, the raw data is roughly 1 GB a day before indexes and replication. Explain which estimates actually affect your design."
      },
      {
        "title": "Minutes 10–20",
        "body": "Sketch public APIs, a notification table, a preference table, and an outbox. Trace a write through transaction commit, publication, worker, provider, and status update. Explain what belongs on the synchronous user path and what can happen later."
      },
      {
        "title": "Minutes 20–35",
        "body": "Walk through the crash after provider acceptance but before the worker records success. Explain at-least-once delivery, deduplication keys, which guarantees depend on the provider, retry caps and jitter, and when a job goes to a dead-letter queue. Add a check for overload using queue age."
      },
      {
        "title": "Minutes 35–40",
        "body": "Defend one trade-off, such as a modular service with a worker versus separately deployed services. Cover a user-facing SLO, what you would alert on, how you would verify a rollout, and the evidence that would justify adding complexity."
      }
    ],
    "priority": "First pass · Architecture round",
    "ready": "Repeat cold with last-item inventory reservation. Name the invariant and enforce it in the data layer. Explain what stale cache reads could show a buyer and where strong consistency is required.",
    "reference": {
      "name": "AWS guidance on retry limits and backoff",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html"
    }
  },
  {
    "id": "software-factories",
    "category": "Architecture",
    "title": "Software Factories and Platform Design",
    "tasks": [
      {
        "title": "Define the pieces",
        "body": "Sketch a repeatable way for teams to create, build, test, release, and operate services. Label the portal for self-service, pipeline for build and test, registry for artifacts, deployment controller for promotion, and catalog for service ownership. Walk one service through the full path."
      },
      {
        "title": "Design a golden path",
        "body": "Take a Node.js service template and list inputs such as service name, owning team, and deployment environment. Trace repo and catalog registration, reusable CI, image publication, and deployment to an OpenShift environment. Decide which defaults teams can override and where an exception needs review."
      },
      {
        "title": "Secure the supply chain",
        "body": "Explain what a software bill of materials lists, what provenance says about how an artifact was built, and what signing lets a deployment system verify. Walk through a pipeline that builds once and promotes the same image digest. Decide where to check permissions, policy, and approvals."
      },
      {
        "title": "Handle failures and upgrades",
        "body": "A template update breaks a team that adopted it six months ago. Explain which files were copied into their repo and which shared pipeline version they still consume. Plan a versioned upgrade, test it with one team, and discuss rollback and audit evidence."
      },
      {
        "title": "Measure adoption and reliability",
        "body": "Choose metrics such as time to first successful deploy, adoption, and failed deployments. Decide how to compare the old and new workflows. For an interview, distinguish systems you owned from the architecture you propose."
      }
    ],
    "priority": "First pass for platform roles · Architecture round",
    "ready": "In 20 minutes, design an OpenShift golden path for 20 teams. Explain who owns each stage and what happens when either the pipeline or the production rollout fails.",
    "reference": {
      "name": "Red Hat Developer Hub golden path walkthrough",
      "url": "https://developers.redhat.com/index.php/articles/2026/09/25/build-golden-path-cicd-workflows-red-hat-developer-hub"
    }
  },
  {
    "id": "factory-patterns",
    "category": "Architecture",
    "title": "Factory Patterns and Low-Level Design",
    "tasks": [
      {
        "title": "Start with responsibilities",
        "body": "Model a notification sender with a TypeScript interface and two implementations such as email and SMS. Inject the sender into the workflow. Write a test with a fake sender to verify what the workflow owns."
      },
      {
        "title": "Factory function",
        "body": "Implement createSender(config). Route valid configuration to the right implementation at startup, and reject unsupported configuration. Explain why selecting a dependency in one place keeps provider details out of business logic."
      },
      {
        "title": "Factory Method",
        "body": "Sketch a base workflow with a creation method that a subclass overrides to choose the concrete sender. Explain the role of inheritance and when a plain factory function plus composition is easier to test."
      },
      {
        "title": "Abstract Factory",
        "body": "Extend the exercise so each provider needs a matching sender and webhook verifier. Design a provider factory that produces the pair. Explain what bug can happen if the components come from different providers."
      },
      {
        "title": "Strategy and Adapter",
        "body": "Add a fallback delivery policy as a Strategy and wrap an external SDK in an Adapter. Point to the code that chooses an object, the code that chooses behavior, and the code that translates between interfaces."
      }
    ],
    "priority": "First pass for object design rounds",
    "ready": "Draw or implement the sender on a blank page. Explain how you would add a third provider without editing the main workflow, and when you would use direct construction instead."
  },
  {
    "id": "project-stories",
    "category": "Interview",
    "title": "Behavioral and Project Deep Dives",
    "tasks": [
      {
        "title": "Prepare your introduction",
        "body": "Explain your scope in 60 seconds using one product example and one platform example. Tie the introduction to the role’s requirements and be ready to distinguish your decisions from team contributions."
      },
      {
        "title": "Migration or authorization decision",
        "body": "Pick one migration or authorization decision from your experience. Describe the original behavior, two options, constraints, and your contribution. Explain which user workflow you verified and what evidence you collected."
      },
      {
        "title": "Performance or reliability",
        "body": "Sketch a system you helped build and explain how you measured performance, scale, or reliability. Define the baseline and measurement window. Describe one failure mode and what you would improve."
      },
      {
        "title": "Cross-team ownership",
        "body": "Tell a story about coordinating across teams. Explain how you established ownership, resolved ambiguity, managed a rollout or integration risk, and verified impact. For metrics, explain exactly what was counted."
      },
      {
        "title": "Mentoring and disagreement",
        "body": "Prepare one example of improving someone’s work and one where you changed your mind. Include what you observed, what you did, and what changed. For AI roles, add a story about evaluation, permissions, or human approval."
      }
    ],
    "priority": "First pass · Senior and hiring manager rounds",
    "ready": "Record three two-minute stories. After each, answer “Why did you choose that?”, “What specifically did you do?”, and “How do you know it worked?” Replace vague claims with details you can support."
  },
  {
    "id": "role-tracks",
    "category": "Interview",
    "title": "Role-Specific Exercises",
    "tasks": [
      {
        "title": "Fintech and enterprise backend",
        "body": "Model a payment as a state machine. Represent amounts in integer minor units or an appropriate decimal type, with an explicit currency. Walk through a retry and reconcile your records against provider data. If Java is required, implement one Spring Boot endpoint and explain its transaction boundary and integration tests."
      },
      {
        "title": "B2B SaaS",
        "body": "Add a tenant ID to the order example. Show how database queries, cache keys, and access checks preserve the boundary. Test that an admin from one tenant cannot view another tenant’s order. Explain how you would add an entitlement without breaking existing customers."
      },
      {
        "title": "Consumer or e-commerce",
        "body": "Design the last-item reservation and its expiry. Handle abandoned checkouts and traffic spikes. Define a user metric and an operational metric you would compare before and after a change."
      },
      {
        "title": "Healthcare or public services",
        "body": "Sketch a workflow with sensitive records. Specify who can access which record, which action is audited, and how the workflow works with a keyboard or accessible form. Read the applicable requirements once the job identifies the market and product."
      },
      {
        "title": "Applied AI",
        "body": "Take ten representative questions for a documentation chatbot. Compare two retrieval setups and score source relevance, answer grounding, latency, and cost. Include a question about a document the user cannot access. For AI workflows, explain tool permissions, human approval, and audit history. If Python is required, implement an evaluation endpoint in FastAPI."
      }
    ],
    "priority": "Review the tracks named in the job description",
    "ready": "Pick the track most relevant to the interview. Complete its exercise and connect one decision to a story from your work."
  }
]
