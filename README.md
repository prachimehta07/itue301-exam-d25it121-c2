# SwiftParcel - ITUE301 Practical Exam (Set A)

Run instructions, tables and analysis will be added here.

## Task 2: Bundle size (npm run build)

| Build | Main JS bundle (index-*.js) |
|-------|-----------------------------|
| Before lazy loading (static import of AgentPanel) | 268.93 kB |
| After lazy loading (React.lazy + Suspense)        | 271.20 kB |

After lazy loading, AgentPanel is emitted as a separate chunk (0.36 kB) that the browser downloads only when /agent is opened. AgentPanel is currently a small placeholder, so the main-bundle difference is small; it grows as the panel gets more features.
