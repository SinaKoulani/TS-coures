export type ProfileProp = {
  name: string;
};

const Profile = ({ name }: ProfileProp) => {
  return (
    <>
      <h2>Private Profile. name is {name}</h2>
    </>
  );
};

export default Profile;
