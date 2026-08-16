import {PersonProp} from "./Person.types";

const Person = (props: PersonProp) => {
  return (
    <div>
      <h2>
        {props.name.firstName} {props.name.lastName}
      </h2>
    </div>
  );
};

export default Person;
