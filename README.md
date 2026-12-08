# SwiftParcel - ITUE301 Practical Exam (Set A)

Run instructions, tables and analysis will be added here.

## Task 2: Bundle size (npm run build)

| Build | Main JS bundle (index-*.js) |
|-------|-----------------------------|
| Before lazy loading (static import of AgentPanel) | 269.68 kB |
| After lazy loading (React.lazy + Suspense) | 271.20 kB |

With lazy loading, AgentPanel is emitted as a separate chunk (0.36 kB) that the browser downloads only when /agent is opened (see Network tab screenshot).

Observation: the main bundle is 1.52 kB larger after lazy loading. Vite adds a small dynamic-import helper to the main bundle, and AgentPanel is currently only a placeholder, so the overhead is bigger than the code moved out. Lazy loading pays off as the Agent Panel grows (status update tools, tables, forms), because agent-only code then stays out of the bundle that every customer downloads.
