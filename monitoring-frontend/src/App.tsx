import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import Monitor from "./pages/Monitor";
import ServerDashboard from "./pages/ServerDashboard";
import InstanceDashboard from "./pages/InstanceDashboard";
import ServiceDashboard from "./pages/ServiceDashboard";
import NodeExporterDashboard from "./pages/NodeExporterDashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/monitor" element={<Monitor />} />
        <Route path="/monitor/:id" element={<ServerDashboard />} />
        <Route
          path="/monitor/:id/instance/:instanceId"
          element={<InstanceDashboard />}
        />
        <Route
          path="/monitor/:id/node-exporter/dashboard"
          element={<NodeExporterDashboard />}
        />
        <Route
          path="/monitor/:serverId/instance/:instanceId/service/:serviceId/dashboard"
          element={<ServiceDashboard />}
        />
      </Route>
    </Routes>
  );
};

export default App;
