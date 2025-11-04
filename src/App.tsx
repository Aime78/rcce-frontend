import MainLayout from "./layout/MainLayout";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <MainLayout
      title="Dashboard 01"
      breadcrumbs={[
        { label: "Home" },
        { label: "Saas Dashboard", active: true },
      ]}
    >
      <Dashboard />
    </MainLayout>
  );
}

export default App;