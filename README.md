# SwiftParcel - ITUE301 Practical Exam (Set A)

Run instructions, tables and analysis will be added here.

## Task 2: Bundle size (npm run build)

| Build | Main JS bundle (index-*.js) |
|-------|-----------------------------|
| Before lazy loading (static import of AgentPanel) | 269.68 kB |
| After lazy loading (React.lazy + Suspense) | 271.20 kB |

With lazy loading, AgentPanel is emitted as a separate chunk (0.36 kB) that the browser downloads only when /agent is opened (see Network tab screenshot).

Observation: the main bundle is 1.52 kB larger after lazy loading. Vite adds a small dynamic-import helper to the main bundle, and AgentPanel is currently only a placeholder, so the overhead is bigger than the code moved out. Lazy loading pays off as the Agent Panel grows (status update tools, tables, forms), because agent-only code then stays out of the bundle that every customer downloads.

## Run instructions

### Backend
1. cd backend
2. npm install
3. Copy .env.example to .env and fill in MONGO_URI, JWT_SECRET and PORT
4. npm run seed   (creates 4 hubs and one agent account: agent@swiftparcel.com / Agent@123)
5. npm start   (or: node server.js)  -> http://localhost:5000/api/v1

### Frontend
1. cd frontend
2. npm install
3. Create .env with VITE_API_URL=http://localhost:5000/api/v1
4. npm run dev  -> http://localhost:5173

## MongoDB setup
1. Create a free cluster on MongoDB Atlas (or run a local MongoDB).
2. Create a database user and allow your IP in Network Access.
3. Put the connection string, with database name swiftparcel, in backend/.env as MONGO_URI.
4. Run npm run seed. Collections used: Customer, Hub, Parcel.

## Richardson Maturity Model
The API reaches **Level 2**: it exposes resources through separate URIs (/hubs, /parcels, /auth) and uses the correct HTTP verbs (GET, POST, PATCH) with meaningful status codes (200, 201, 400, 401, 403, 404, 409).
It does not reach Level 3 because responses carry no hypermedia links (HATEOAS) telling the client what actions are available next.

## Task 5: Caching, Events and Scaling

### Scaling Analysis

Node-cache stores data in the memory of a single Node.js process. With three server instances, each instance has a separate cache. Updating a hub on one instance will not invalidate the cache on other instances. Redis can solve this by providing a shared cache.

EventEmitter works only inside one Node.js process. If an instance crashes, pending notifications can be lost. A message queue such as RabbitMQ or BullMQ can provide distributed background processing and retries.

JWT authentication is stateless, allowing requests to be handled by any server instance.
