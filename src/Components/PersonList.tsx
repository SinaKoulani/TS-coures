import { Name } from "./Person.types";

type personListProps = {
  names: Name[];
};

const PersonList = ({names}: personListProps) => {
  return (
    <div>
      {names.map((name) => (
        <h2>
          {name.firstName} {name.lastName}
        </h2>
      ))}
    </div>
  );
};

export default PersonList;
