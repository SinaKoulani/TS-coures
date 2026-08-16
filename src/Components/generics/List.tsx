type ListProp<T> = {
  items: T[];
  Click: (item: T) => void;
  renderItem: (item: T) => React.ReactNode;
};

const List = <T extends { id: number }>({
  items,
  Click,
  renderItem,
}: ListProp<T>) => {
  return (
    <>
      <h3>List items</h3>
      {items.map((item) => {
        return (
          <div key={item.id} onClick={() => Click(item)}>
            <p>{renderItem(item)}</p>
          </div>
        );
      })}
    </>
  );
};

export default List;
