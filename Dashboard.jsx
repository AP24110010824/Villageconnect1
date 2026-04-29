import Card from "../components/Card";

const Dashboard = ({ user }) => {
  return (
    <div>
      <Card title="Dashboard Overview">
        {user ? (
          <>
            <p>Welcome back, {user.name}.</p>
            <p>Your role is: <strong>{user.role}</strong></p>
            <p>Visit Jobs, Schemes, or Complaints to start using VillageConnect.</p>
          </>
        ) : (
          <p>Please log in to view your dashboard.</p>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
