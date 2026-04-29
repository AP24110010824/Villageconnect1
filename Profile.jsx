import Card from "../components/Card";

const Profile = ({ user }) => {
  return (
    <div>
      <Card title="Your Profile">
        {user ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </>
        ) : (
          <p>Please log in to view your profile.</p>
        )}
      </Card>
    </div>
  );
};

export default Profile;
