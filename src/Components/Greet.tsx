type GreetProp = {
  firstName: string;
  messageCount?: number;
  isLoggedIn: boolean;
};

const Greet = (props: GreetProp) => {
  return (
    <div>
      <h2>
        {props.isLoggedIn
          ? `Hello ${props.firstName} Korouni. You have ${props.messageCount} unread
        email.`
          : `Welcome Guess`}
      </h2>
    </div>
  );
};

export default Greet;
